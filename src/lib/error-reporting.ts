/**
 * Env-gated error reporting. Wire @sentry/nextjs here when NEXT_PUBLIC_SENTRY_DSN is set.
 */
export function captureException(
	error: unknown,
	context?: Record<string, unknown>
) {
	if (process.env.NODE_ENV === "development") {
		console.error("[error-reporting]", error, context);
		return;
	}

	const dsn = process.env.NEXT_PUBLIC_SENTRY_DSN;
	if (!dsn) {
		return;
	}

	// Placeholder: install @sentry/nextjs and call Sentry.captureException(error)
	console.error("[error-reporting]", { dsn: "configured", error, context });
}
