export const env = {
	NODE_ENV: "test" as const,
	BETTER_AUTH_SECRET: "test-secret-must-be-at-least-32-chars!!",
	DATABASE_URL: "file:./test.db",
	NEXT_PUBLIC_URL: "http://localhost:3000",
	NEXT_PUBLIC_API_URL: "http://localhost:3001",
	NEXT_PUBLIC_APP_URL: "http://localhost:3000",
};
