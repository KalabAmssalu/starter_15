"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import type {
	CreateGroupCommand,
	UpdateGroupCommand,
} from "../../types/group.types";
import {
	createGroupCommand,
	deleteGroupCommand,
	updateGroupCommand,
} from "../commands/group.command";
import { groupQueryKeys } from "../queries/group.query";

export function useCreateGroupMutation() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: (command: CreateGroupCommand) => createGroupCommand(command),
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: groupQueryKeys.all });
		},
	});
}

export function useUpdateGroupMutation() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: (command: UpdateGroupCommand) => updateGroupCommand(command),
		onSuccess: (_data, variables) => {
			queryClient.invalidateQueries({ queryKey: groupQueryKeys.all });
			queryClient.invalidateQueries({
				queryKey: groupQueryKeys.detail(variables.id),
			});
		},
	});
}

export function useDeleteGroupMutation() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: (id: string) => deleteGroupCommand(id),
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: groupQueryKeys.all });
		},
	});
}
