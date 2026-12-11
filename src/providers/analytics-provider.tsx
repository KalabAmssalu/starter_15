"use client";

import { usePathname } from "next/navigation";
import Script from "next/script";
import { useEffect } from "react";

import { Analytics } from "@vercel/analytics/react";

import { env } from "@/env";

export function AnalyticsProvider({ children }: { children: React.ReactNode }) {
	const pathname = usePathname();
	const gaId = env.NEXT_PUBLIC_GA_ID;
	const clarityId = env.NEXT_PUBLIC_CLARITY_ID;

	useEffect(() => {
		// Hook point for custom page-view tracking keyed on pathname.
		void pathname;
	}, [pathname]);

	return (
		<>
			{children}
			<Analytics />
			{gaId ? (
				<>
					<Script
						src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
						strategy="afterInteractive"
					/>
					<Script id="google-analytics" strategy="afterInteractive">
						{`
							window.dataLayer = window.dataLayer || [];
							function gtag(){dataLayer.push(arguments);}
							gtag('js', new Date());
							gtag('config', '${gaId}');
						`}
					</Script>
				</>
			) : null}
			{clarityId ? (
				<Script id="microsoft-clarity" strategy="afterInteractive">
					{`
						(function(c,l,a,r,i,t,y){
							c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
							t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
							y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
						})(window, document, "clarity", "script", "${clarityId}");
					`}
				</Script>
			) : null}
		</>
	);
}
