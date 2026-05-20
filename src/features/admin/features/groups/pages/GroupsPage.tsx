"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "@/i18n/navigation";

import { GroupStatsCards } from "../components/GroupStatsCards";
import { GroupsTable } from "../components/GroupsTable";
import { useGroupSearch } from "../hooks/useGroupSearch";
import { useDeleteGroupMutation } from "../service/mutations/group.mutation";
import { useGroupsList } from "../service/queries/group.query";
import { useGroupUiStore } from "../store/group.ui-store";

export function GroupsPage() {
	const { groups, isInitialLoading, isRefreshing } = useGroupsList();
	const { filtered } = useGroupSearch(groups);
	const setSearch = useGroupUiStore((s) => s.setSearch);
	const setMembershipMode = useGroupUiStore((s) => s.setMembershipMode);
	const deleteMutation = useDeleteGroupMutation();

	if (isInitialLoading) {
		return (
			<div className="container space-y-6 py-8">
				<Skeleton className="h-10 w-48" />
				<Skeleton className="h-32 w-full" />
				<Skeleton className="h-64 w-full" />
			</div>
		);
	}

	return (
		<div className="container space-y-6 py-8">
			<div className="flex flex-wrap items-center justify-between gap-4">
				<div>
					<h1 className="text-2xl font-bold tracking-tight">Groups</h1>
					<p className="text-sm text-muted-foreground">
						Identity groups {isRefreshing ? "(refreshing…)" : ""}
					</p>
				</div>
				<Button asChild>
					<Link href="/admin/groups/create">Create group</Link>
				</Button>
			</div>

			<GroupStatsCards groups={groups} />

			<div className="flex flex-wrap gap-4">
				<Input
					placeholder="Search groups…"
					className="max-w-sm"
					onChange={(e) => setSearch(e.target.value)}
				/>
				<Select
					defaultValue="all"
					onValueChange={(v) =>
						setMembershipMode(v as "all" | "enumerated" | "definitional")
					}
				>
					<SelectTrigger className="w-[180px]">
						<SelectValue placeholder="Membership mode" />
					</SelectTrigger>
					<SelectContent>
						<SelectItem value="all">All modes</SelectItem>
						<SelectItem value="enumerated">Enumerated</SelectItem>
						<SelectItem value="definitional">Definitional</SelectItem>
					</SelectContent>
				</Select>
			</div>

			<GroupsTable
				groups={filtered}
				onDelete={(id) => {
					if (confirm("Delete this group?")) {
						deleteMutation.mutate(id);
					}
				}}
				isDeleting={deleteMutation.isPending}
			/>
		</div>
	);
}
