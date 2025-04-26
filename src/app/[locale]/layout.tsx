import { Geist, Geist_Mono } from "next/font/google";
import { notFound } from "next/navigation";

import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getMessages } from "next-intl/server";
import { Toaster } from "sonner";

import { routing } from "@/i18n/routing";
import StoreProvider from "@/providers/Store-provider";
import QueryProviders from "@/providers/query-provider";
import { ThemeProvider } from "@/providers/theme-provider";

const geistSans = Geist({
	variable: "--font-geist-sans",
	subsets: ["latin"],
});

const geistMono = Geist_Mono({
	variable: "--font-geist-mono",
	subsets: ["latin"],
});

export default async function LocaleLayout({
	children,
	params,
}: {
	children: React.ReactNode;
	params: Promise<{ locale: string }>;
}) {
	// Ensure that the incoming `locale` is valid
	const { locale } = await params;
	if (!hasLocale(routing.locales, locale)) {
		notFound();
	}
	const messages = await getMessages();
	return (
		<html lang={locale} suppressHydrationWarning>
			<head>
				<link
					rel="icon"
					href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>⚙️</text></svg>"
				></link>
			</head>
			{/* ${geistSans.className} */}
			<body className={` ${geistMono.className}`} suppressHydrationWarning>
				<QueryProviders>
					<StoreProvider>
						<ThemeProvider
							attribute="class"
							defaultTheme="system"
							enableSystem
							disableTransitionOnChange
						>
							<NextIntlClientProvider messages={messages}>
								{children}
								<Toaster position="bottom-right" />
							</NextIntlClientProvider>
						</ThemeProvider>
					</StoreProvider>
				</QueryProviders>
			</body>
		</html>
	);
}
