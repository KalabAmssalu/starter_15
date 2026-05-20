import {
	type NextFetchEvent,
	type NextRequest,
	NextResponse,
} from "next/server";

import { defaultLocale } from "@/i18n/config";
import { getAuthSessionUrl } from "@/lib/auth/api-url";
import {
	getLocaleFromPathname,
	getLoginPath,
	isPublicPath,
} from "@/lib/routes";

import { type MiddlewareFactory } from "./types";

async function isAuthenticated(request: NextRequest): Promise<boolean> {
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

export const withAuthentication: MiddlewareFactory = (next) => {
	return async (request: NextRequest, event: NextFetchEvent) => {
		const { pathname } = request.nextUrl;
		const locale = getLocaleFromPathname(pathname) ?? defaultLocale;
		const loginPath = getLoginPath(locale);

		const authenticated = await isAuthenticated(request);
		const isPublic = isPublicPath(pathname);

		if (!authenticated && !isPublic) {
			if (pathname !== loginPath) {
				return NextResponse.redirect(new URL(loginPath, request.url));
			}
		}

		if (authenticated && pathname === loginPath) {
			return NextResponse.redirect(new URL(`/${locale}`, request.url));
		}

		return next(request, event);
	};
};
