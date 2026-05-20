/** Admin routes require auth and client data — skip static prerender at build. */
export const dynamic = "force-dynamic";

export default function AdminLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return children;
}
