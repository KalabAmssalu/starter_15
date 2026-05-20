"use client";

import type { ReactNode } from "react";

import type { AbstractIntlMessages } from "next-intl";
import { NextIntlClientProvider } from "next-intl";
import { Toaster } from "sonner";

import { AnalyticsProvider } from "@/providers/analytics-provider";
import { LoadingProvider } from "@/providers/loading-provider";
import { NetworkProvider } from "@/providers/network-provider";
import QueryProviders from "@/providers/query-provider";
import { SettingsProvider } from "@/providers/settings-provider";

type ProvidersProps = {
	children: ReactNode;
	messages: AbstractIntlMessages;
};

export function Providers({ children, messages }: ProvidersProps) {
	return (
		<NetworkProvider>
			<QueryProviders>
				<SettingsProvider>
					<AnalyticsProvider>
						<NextIntlClientProvider messages={messages}>
							<LoadingProvider>
								{children}
								<Toaster position="bottom-right" />
							</LoadingProvider>
						</NextIntlClientProvider>
					</AnalyticsProvider>
				</SettingsProvider>
			</QueryProviders>
		</NetworkProvider>
	);
}
