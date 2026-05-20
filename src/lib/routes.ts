import { AUTH_PATHS } from "@/lib/auth/paths";
import { defaultLocale, locales } from "@/i18n/config";

export { AUTH_PATHS };

export function localePath(locale: string, path: string) {
	const normalized = path.startsWith("/") ? path : `/${path}`;
	return `/${locale}${normalized}`;
}

export function getLoginPath(locale: string = defaultLocale) {
	return localePath(locale, AUTH_PATHS.login);
}

export function getHomePath(locale: string = defaultLocale) {
	return `/${locale}`;
}

export function isPublicPath(pathname: string): boolean {
	const locale = getLocaleFromPathname(pathname);
	if (locale && (pathname === `/${locale}` || pathname === `/${locale}/`)) {
		return true;
	}

	const publicSegments = Object.values(AUTH_PATHS);
	return publicSegments.some((segment) => pathname.includes(segment));
}

export function stripLocalePrefix(pathname: string): string {
	const localePattern = new RegExp(`^/(${locales.join("|")})(/|$)`);
	return pathname.replace(localePattern, "/") || "/";
}

export function getLocaleFromPathname(pathname: string): string | null {
	const match = pathname.match(new RegExp(`^/(${locales.join("|")})(/|$)`));
	return match?.[1] ?? null;
}
