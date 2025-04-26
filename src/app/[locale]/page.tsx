import Link from "next/link";
import type React from "react";

import { ArrowRight, Briefcase, Building, UserCog, Users } from "lucide-react";
import { useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";
import {
	Card,
	CardContent,
	CardDescription,
	CardFooter,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";

export default function Home() {
	const t = useTranslations("HomePage");
	return (
		<div className="min-h-screen bg-gradient-to-b from-muted to-background">
			<div className="container mx-auto px-4 py-16">
				<div className="mb-12 text-center">
					<h1 className="mb-4 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
						Welcome to the Registration Portal
					</h1>
					<p className="mx-auto max-w-2xl text-lg text-slate-600">
						Select your user type below to access the appropriate portal for
						your needs.
					</p>
				</div>

				<div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
					<RoleCard
						title="Member"
						description="Access member-specific features and resources"
						icon={<Users className="h-10 w-10 text-slate-700" />}
						href="/member/login"
					/>

					<RoleCard
						title="Broker"
						description="Manage client accounts and transactions"
						icon={<Briefcase className="h-10 w-10 text-slate-700" />}
						href="/broker/login"
					/>

					<RoleCard
						title="Provider"
						description="Provide services and manage offerings"
						icon={<UserCog className="h-10 w-10 text-slate-700" />}
						href="/provider/login"
					/>

					<RoleCard
						title="Employer"
						description="Manage employee benefits and services"
						icon={<Building className="h-10 w-10 text-slate-700" />}
						href="/employer/login"
					/>
				</div>
			</div>
		</div>
	);
}

function RoleCard({
	title,
	description,
	icon,
	href,
}: {
	title: string;
	description: string;
	icon: React.ReactNode;
	href: string;
}) {
	return (
		<Card className="transition-all hover:shadow-md">
			<CardHeader className="pb-2">
				<div className="mb-2">{icon}</div>
				<CardTitle className="text-xl">{title}</CardTitle>
				<CardDescription>{description}</CardDescription>
			</CardHeader>
			<CardContent className="pb-2">
				<p className="text-sm text-slate-500">
					Login, register, or access your {title.toLowerCase()} dashboard.
				</p>
			</CardContent>
			<CardFooter>
				<Button asChild className="w-full">
					<Link href={href}>
						Go to {title} Portal <ArrowRight className="ml-2 h-4 w-4" />
					</Link>
				</Button>
			</CardFooter>
		</Card>
	);
}
