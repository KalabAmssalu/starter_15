import { createEnv } from "@t3-oss/env-nextjs";
import { z } from "zod";

const isProduction = process.env.NODE_ENV === "production";

export const env = createEnv({
	server: {
		NODE_ENV: z
			.enum(["development", "test", "production"])
			.default("development"),
		BETTER_AUTH_SECRET: isProduction
			? z.string().min(32)
			: z.string().min(32).optional(),
		DATABASE_URL: isProduction
			? z.string().min(1)
			: z.string().min(1).optional(),
	},
	client: {
		NEXT_PUBLIC_URL: z.string().url().optional(),
		NEXT_PUBLIC_API_URL: z.string().url().optional(),
		NEXT_PUBLIC_APP_URL: z.string().url().optional(),
		NEXT_PUBLIC_GA_ID: z.string().optional(),
		NEXT_PUBLIC_GOOGLE_VERIFICATION: z.string().optional(),
		NEXT_PUBLIC_YANDEX_VERIFICATION: z.string().optional(),
	},
	runtimeEnv: {
		NODE_ENV: process.env.NODE_ENV,
		BETTER_AUTH_SECRET: process.env.BETTER_AUTH_SECRET,
		DATABASE_URL: process.env.DATABASE_URL,
		NEXT_PUBLIC_URL: process.env.NEXT_PUBLIC_URL,
		NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
		NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
		NEXT_PUBLIC_GA_ID: process.env.NEXT_PUBLIC_GA_ID,
		NEXT_PUBLIC_GOOGLE_VERIFICATION:
			process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION,
		NEXT_PUBLIC_YANDEX_VERIFICATION:
			process.env.NEXT_PUBLIC_YANDEX_VERIFICATION,
	},
	skipValidation: !!process.env.SKIP_ENV_VALIDATION,
	emptyStringAsUndefined: true,
});
