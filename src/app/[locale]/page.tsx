import { Suspense } from "react";

import { useTranslations } from "next-intl";

import { ErrorBoundaryWrapper } from "@/components/shared/Error/error-boundary";
import Loader from "@/components/shared/loader/Loader";

export default function Home() {
	const t = useTranslations("HomePage");

	return (
		<ErrorBoundaryWrapper>
			<Suspense fallback={<Loader />}>
				<div className="min-h-screen bg-gradient-to-b from-muted to-background">
					<div className="container mx-auto px-4 py-16">
						<div className="mb-12 text-center">
							<h1 className="mb-4 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
								{t("title")}
							</h1>
							<p className="mx-auto max-w-2xl text-lg text-slate-600">
								{t("description")}
							</p>
						</div>
						Hello world
					</div>
				</div>
			</Suspense>
		</ErrorBoundaryWrapper>
	);
}
