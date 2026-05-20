"use client";

import { Button } from "@/components/ui/button";
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table";
import { Link } from "@/i18n/navigation";

import type { GroupModel } from "../types/group.types";
import { GroupSyncBadge } from "./GroupSyncBadge";

type GroupsTableProps = {
	groups: GroupModel[];
	onDelete: (id: string) => void;
	isDeleting?: boolean;
};

export function GroupsTable({
	groups,
	onDelete,
	isDeleting,
}: GroupsTableProps) {
	if (groups.length === 0) {
		return (
			<p className="py-8 text-center text-sm text-muted-foreground">
				No groups match your filters.
			</p>
		);
	}

	return (
		<Table>
			<TableHeader>
				<TableRow>
					<TableHead>Name</TableHead>
					<TableHead>Mode</TableHead>
					<TableHead>Members</TableHead>
					<TableHead>Sync</TableHead>
					<TableHead className="text-right">Actions</TableHead>
				</TableRow>
			</TableHeader>
			<TableBody>
				{groups.map((group) => (
					<TableRow key={group.id}>
						<TableCell className="font-medium">
							<Link
								href={`/admin/groups/${group.id}`}
								className="hover:underline"
							>
								{group.name}
							</Link>
						</TableCell>
						<TableCell className="capitalize">{group.membershipMode}</TableCell>
						<TableCell>{group.members.length}</TableCell>
						<TableCell>
							<GroupSyncBadge status={group.syncStatus} />
						</TableCell>
						<TableCell className="text-right space-x-2">
							<Button variant="outline" size="sm" asChild>
								<Link href={`/admin/groups/${group.id}`}>View</Link>
							</Button>
							<Button
								variant="destructive"
								size="sm"
								disabled={isDeleting}
								onClick={() => onDelete(group.id)}
							>
								Delete
							</Button>
						</TableCell>
					</TableRow>
				))}
			</TableBody>
		</Table>
	);
}
