"use client";

import { toast } from "sonner";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useRouter } from "@/i18n/navigation";

import { GroupForm } from "../components/GroupForm";
import { formValuesToCreateCommand } from "../service/mappers/group-form.mapper";
import { useCreateGroupMutation } from "../service/mutations/group.mutation";
import type { GroupBusinessValues } from "../validation/group-business.schema";

export function GroupCreatePage() {
	const router = useRouter();
	const createMutation = useCreateGroupMutation();

	async function handleSubmit(values: GroupBusinessValues) {
		try {
			const command = formValuesToCreateCommand(values);
			const created = await createMutation.mutateAsync(command);
			toast.success("Group created");
			router.push(`/admin/groups/${created.id}`);
		} catch {
			toast.error("Failed to create group");
		}
	}

	return (
		<div className="container max-w-2xl py-8">
			<Card>
				<CardHeader>
					<CardTitle>Create group</CardTitle>
				</CardHeader>
				<CardContent>
					<GroupForm
						onSubmit={handleSubmit}
						isSubmitting={createMutation.isPending}
						submitLabel="Create group"
					/>
				</CardContent>
			</Card>
		</div>
	);
}
