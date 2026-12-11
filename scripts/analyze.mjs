import { execSync } from "node:child_process";

execSync("pnpm build", {
	stdio: "inherit",
	env: {
		...process.env,
		ANALYZE: "true",
	},
});
