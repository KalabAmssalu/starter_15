import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";

import { db } from "@/db";
import * as schema from "@/db/schema";
import { getBetterAuthSecret, getBetterAuthUrl } from "@/lib/auth/session";

export const auth = betterAuth({
	database: drizzleAdapter(db, {
		provider: "sqlite",
		schema,
	}),
	secret: getBetterAuthSecret(),
	baseURL: getBetterAuthUrl(),
	emailAndPassword: {
		enabled: true,
	},
	trustedOrigins: [getBetterAuthUrl()],
});

export type Session = typeof auth.$Infer.Session;
