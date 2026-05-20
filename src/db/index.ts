import Database from "better-sqlite3";
import { drizzle } from "drizzle-orm/better-sqlite3";

import * as schema from "./schema";

function getDatabasePath() {
	const url = process.env.DATABASE_URL ?? "file:./dev.db";
	return url.startsWith("file:") ? url.replace("file:", "") : url;
}

const globalForDb = globalThis as unknown as {
	sqlite: Database.Database | undefined;
};

const sqlite =
	globalForDb.sqlite ?? new Database(getDatabasePath());

if (process.env.NODE_ENV !== "production") {
	globalForDb.sqlite = sqlite;
}

export const db = drizzle(sqlite, { schema });

export { schema };
