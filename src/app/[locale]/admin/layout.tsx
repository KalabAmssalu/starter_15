import { AdminShell } from "@/components/admin/AdminShell";
import { requireRole } from "@/lib/auth/server-session";

/** Admin routes require auth and client data — skip static prerender at build. */
export const dynamic = "force-dynamic";

export default async function AdminLayout({
	children,
	params,
}: {
	children: React.ReactNode;
	params: Promise<{ locale: string }>;
}) {
	const { locale } = await params;
	await requireRole(["admin"], locale);

	return <AdminShell>{children}</AdminShell>;
}
