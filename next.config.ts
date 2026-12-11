import { type NextConfig } from "next";

import createNextIntlPlugin from "next-intl/plugin";
import path from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = path.dirname(fileURLToPath(import.meta.url));
const isDockerBuild = process.env.DOCKER_BUILD === "1";
const withBundleAnalyzer =
	process.env.ANALYZE === "true"
		? // eslint-disable-next-line @typescript-eslint/no-require-imports
			require("@next/bundle-analyzer")({ enabled: true })
		: (config: NextConfig) => config;

/** Report-Only until inline styles (Next/shadcn chart) are fully CSP-compatible. */
const contentSecurityPolicyReportOnly = [
	"default-src 'self'",
	"base-uri 'self'",
	"frame-ancestors 'none'",
	"object-src 'none'",
	"form-action 'self'",
	"img-src 'self' data: blob: https:",
	"font-src 'self' data:",
	"style-src 'self' 'unsafe-inline'",
	"script-src 'self' 'unsafe-inline' 'unsafe-eval'",
	"connect-src 'self' https: http://localhost:* ws://localhost:* wss://localhost:*",
	"worker-src 'self' blob:",
].join("; ");

const nextConfig: NextConfig = {
	output: "standalone",
	// Keep standalone output at .next/standalone/server.js even if a parent lockfile exists.
	outputFileTracingRoot: projectRoot,
	poweredByHeader: false,
	reactStrictMode: true,
	productionBrowserSourceMaps: false,
	compress: true,
	images: {
		formats: ["image/avif", "image/webp"],
	},
	compiler: {
		removeConsole:
			process.env.NODE_ENV === "production"
				? { exclude: ["error", "warn"] }
				: false,
	},
	experimental: {
		optimizePackageImports: [
			"lucide-react",
			"@radix-ui/react-icons",
			"better-auth",
			"date-fns",
			"recharts",
			"@radix-ui/react-dialog",
			"@radix-ui/react-dropdown-menu",
			"@radix-ui/react-select",
		],
	},
	eslint: {
		ignoreDuringBuilds: isDockerBuild,
	},
	typescript: {
		ignoreBuildErrors: false,
	},
	async headers() {
		return [
			{
				source: "/(.*)",
				headers: [
					{ key: "X-Frame-Options", value: "DENY" },
					{ key: "X-Content-Type-Options", value: "nosniff" },
					{
						key: "Referrer-Policy",
						value: "strict-origin-when-cross-origin",
					},
					{ key: "X-DNS-Prefetch-Control", value: "off" },
					{
						key: "Permissions-Policy",
						value:
							"camera=(), microphone=(), geolocation=(), payment=(), usb=()",
					},
					{
						key: "Strict-Transport-Security",
						value: "max-age=63072000; includeSubDomains; preload",
					},
					{
						key: "Content-Security-Policy-Report-Only",
						value: contentSecurityPolicyReportOnly,
					},
				],
			},
		];
	},
};

const withNextIntl = createNextIntlPlugin();
export default withBundleAnalyzer(withNextIntl(nextConfig));
