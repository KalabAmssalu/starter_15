import type { ServerSessionUser } from "@/lib/auth/server-session";
import { isDevFlagEnabled } from "@/lib/env-flags";

export type AbacUser = {
	id: string;
	roles: string[];
	attributes: Record<string, unknown>;
};

export function resolveAbacUser(
	user: ServerSessionUser | null | undefined
): AbacUser | null {
	if (!user) {
		return null;
	}

	if (isDevFlagEnabled(process.env.NEXT_PUBLIC_DEV_ADMIN)) {
		return {
			id: user.id,
			roles: ["admin"],
			attributes: {},
		};
	}

	if (isDevFlagEnabled(process.env.NEXT_PUBLIC_DEV_MANAGER)) {
		return {
			id: user.id,
			roles: ["manager"],
			attributes: {},
		};
	}

	const roles: string[] = [];
	if (Array.isArray(user.roles)) {
		roles.push(...user.roles.map(String));
	}
	if (typeof user.role === "string" && user.role) {
		roles.push(user.role);
	}

	return {
		id: user.id,
		roles: [...new Set(roles)],
		attributes: {},
	};
}
