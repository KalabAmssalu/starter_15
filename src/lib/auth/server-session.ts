import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import { getAuthSessionUrl } from "@/lib/auth/api-url";
import { getHomePath, getLoginPath } from "@/lib/routes";

export type ServerSessionUser = {
	id: string;
	email?: string | null;
	name?: string | null;
	image?: string | null;
	role?: string | null;
	roles?: string[];
	[key: string]: unknown;
};

export type ServerSession = {
	user: ServerSessionUser;
	session?: Record<string, unknown>;
};

const E2E_SESSION_COOKIE = "e2e-session";

function collectUserRoles(user: ServerSessionUser): string[] {
	const roles: string[] = [];
	if (Array.isArray(user.roles)) {
		roles.push(...user.roles.map(String));
	}
	if (typeof user.role === "string" && user.role) {
		roles.push(user.role);
	}
	return [...new Set(roles)];
}

export async function getServerSession(): Promise<ServerSession | null> {
	const cookieStore = await cookies();

	if (
		process.env.NODE_ENV === "development" &&
		cookieStore.get(E2E_SESSION_COOKIE)?.value === "1"
	) {
		return {
			user: {
				id: "e2e-user",
				email: "e2e@test.com",
				name: "E2E User",
				role: "admin",
			},
		};
	}

	const cookieHeader = cookieStore
		.getAll()
		.map((c) => `${c.name}=${c.value}`)
		.join("; ");

	if (!cookieHeader) {
		return null;
	}

	try {
		const response = await fetch(getAuthSessionUrl(), {
			headers: { cookie: cookieHeader },
			cache: "no-store",
			signal: AbortSignal.timeout(5_000),
		});

		if (!response.ok) {
			return null;
		}

		const data = (await response.json()) as {
			user?: ServerSessionUser | null;
			session?: Record<string, unknown>;
		} | null;

		if (!data?.user) {
			return null;
		}

		return {
			user: data.user,
			session: data.session,
		};
	} catch {
		return null;
	}
}

/**
 * Requires an authenticated session whose user holds at least one of `roles`.
 * Fails closed: missing session → login; missing role → home.
 * In development, NEXT_PUBLIC_DEV_ADMIN / DEV_MANAGER elevate for local UX,
 * but production builds never honor those flags.
 */
export async function requireRole(
	roles: string[],
	locale: string
): Promise<ServerSession> {
	const session = await getServerSession();

	if (!session) {
		redirect(getLoginPath(locale));
	}

	const allowed = new Set(roles.map(String));
	let userRoles = collectUserRoles(session.user);

	if (process.env.NODE_ENV !== "production") {
		if (process.env.NEXT_PUBLIC_DEV_ADMIN === "true") {
			userRoles = [...new Set([...userRoles, "admin"])];
		}
		if (process.env.NEXT_PUBLIC_DEV_MANAGER === "true") {
			userRoles = [...new Set([...userRoles, "manager"])];
		}
	}

	if (!userRoles.some((role) => allowed.has(role))) {
		redirect(getHomePath(locale));
	}

	return session;
}
