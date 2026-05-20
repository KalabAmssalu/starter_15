import { cookies } from "next/headers";

import { getAuthSessionUrl } from "@/lib/auth/api-url";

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

export async function getServerSession(): Promise<ServerSession | null> {
	const cookieStore = await cookies();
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
