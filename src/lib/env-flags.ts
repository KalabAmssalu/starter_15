/**
 * Dev-only public flags (NEXT_PUBLIC_DEV_*, NEXT_PUBLIC_USE_MOCK_*).
 * Always false in production so bypass/mock branches are dead-code-eliminated
 * from production bundles (Next inlines NODE_ENV at build time).
 */
export function isDevFlagEnabled(value: string | undefined): boolean {
	if (process.env.NODE_ENV === "production") {
		return false;
	}
	return value === "true";
}
