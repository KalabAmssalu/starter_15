import { env } from "@/env";

const DEV_SECRET = "development-only-secret-must-be-32-chars-minimum!!";

export function getBetterAuthSecret(): string {
	if (env.BETTER_AUTH_SECRET) {
		return env.BETTER_AUTH_SECRET;
	}
	if (env.NODE_ENV === "production") {
		throw new Error("BETTER_AUTH_SECRET is required in production");
	}
	return DEV_SECRET;
}

export function getBetterAuthUrl(): string {
	return env.BETTER_AUTH_URL ?? env.NEXT_PUBLIC_URL ?? "http://localhost:3000";
}
