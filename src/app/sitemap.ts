import type { MetadataRoute } from "next";

import { siteConfig } from "@/constants/siteconfig";
import { locales } from "@/i18n/config";
import { AUTH_PATHS } from "@/lib/auth/paths";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
	const baseUrl = siteConfig.url.replace(/\/$/, "");
	const entries: MetadataRoute.Sitemap = [];

	for (const locale of locales) {
		entries.push({
			url: `${baseUrl}/${locale}`,
			lastModified: new Date(),
			changeFrequency: "daily",
			priority: 1,
		});

		for (const path of Object.values(AUTH_PATHS)) {
			entries.push({
				url: `${baseUrl}/${locale}${path}`,
				lastModified: new Date(),
				changeFrequency: "monthly",
				priority: 0.5,
			});
		}
	}

	return entries;
}
