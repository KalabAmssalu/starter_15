import { type NextRequest, NextResponse } from "next/server";

import { defaultLocale } from "@/i18n/config";
import { getAuthSessionUrl } from "@/lib/auth/api-url";
import {
	getHomePath,
	getLocaleFromPathname,
	getLoginPath,
	resolveAuthRedirect,
} from "@/lib/routes";

export async function isAuthenticated(request: NextRequest): Promise<boolean> {
	try {
		const response = await fetch(getAuthSessionUrl(), {
			headers: {
				cookie: request.headers.get("cookie") ?? "",
			},
		});

		if (!response.ok) return false;

		const session = (await response.json()) as { user?: unknown } | null;
		return !!session?.user;
	} catch {
		return false;
	}
}

export async function handleAuth(
	request: NextRequest
): Promise<NextResponse | null> {
	const { pathname } = request.nextUrl;
	const locale = getLocaleFromPathname(pathname) ?? defaultLocale;
	const loginPath = getLoginPath(locale);
	const homePath = getHomePath(locale);

	const authenticated = await isAuthenticated(request);
	const redirectPath = resolveAuthRedirect({
		pathname,
		authenticated,
		loginPath,
		homePath,
	});

	if (redirectPath) {
		return NextResponse.redirect(new URL(redirectPath, request.url));
	}

	return null;
}

const LOCALE_REDIRECT_STATUSES = new Set([301, 302, 307, 308]);

/** True when next-intl is negotiating locale (redirect), not a rewrite/next. */
export function isLocaleRedirect(
	request: NextRequest,
	response: NextResponse
): boolean {
	if (!LOCALE_REDIRECT_STATUSES.has(response.status)) {
		return false;
	}

	const location = response.headers.get("location");
	if (!location) {
		return true;
	}

	try {
		const target = new URL(location, request.url);
		const hadLocale = !!getLocaleFromPathname(request.nextUrl.pathname);
		const hasLocale = !!getLocaleFromPathname(target.pathname);
		return !hadLocale && hasLocale;
	} catch {
		return true;
	}
}
