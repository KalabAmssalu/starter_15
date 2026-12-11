import type { MetadataRoute } from "next";

import { locales } from "@/i18n/config";

export default function robots(): MetadataRoute.Robots {
	const baseUrl = (
		process.env.NEXT_PUBLIC_URL ?? "http://localhost:3000"
	).replace(/\/$/, "");

	return {
		rules: {
			userAgent: "*",
			allow: "/",
			disallow: locales.flatMap((locale) => [
				`/${locale}/admin`,
				`/${locale}/admin/`,
			]),
		},
		sitemap: `${baseUrl}/sitemap.xml`,
	};
}
