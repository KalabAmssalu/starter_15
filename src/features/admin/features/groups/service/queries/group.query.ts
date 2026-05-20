"use client";

import { useQuery } from "@tanstack/react-query";

import type { GroupModel } from "../../types/group.types";
import { groupApi } from "../api/group.api";

export const groupQueryKeys = {
	all: ["groups"] as const,
	list: () => [...groupQueryKeys.all, "list"] as const,
	detail: (id: string) => [...groupQueryKeys.all, "detail", id] as const,
};

export function useGroupsList() {
	const query = useQuery({
		queryKey: groupQueryKeys.list(),
		queryFn: () => groupApi.list(),
		staleTime: 60_000,
		enabled: typeof window !== "undefined",
	});

	return {
		groups: query.data ?? [],
		isInitialLoading: query.isLoading && !query.data,
		isRefreshing: query.isFetching && !query.isLoading,
		isEmpty: (query.data?.length ?? 0) === 0 && query.isSuccess,
		hasSyncErrors: (query.data ?? []).some((g) => g.syncStatus === "failed"),
		error: query.error,
		refetch: query.refetch,
	};
}

export function useGroup(groupId: string | undefined) {
	const query = useQuery({
		queryKey: groupQueryKeys.detail(groupId ?? ""),
		queryFn: () => {
			if (!groupId) return Promise.resolve(null);
			return groupApi.getById(groupId);
		},
		enabled: typeof window !== "undefined" && !!groupId,
	});

	return {
		group: query.data as GroupModel | null | undefined,
		isLoading: query.isLoading,
		isNotFound: query.isSuccess && query.data === null,
		isStale: query.data?.syncStatus === "pending",
		hasSyncError: query.data?.syncStatus === "failed",
		error: query.error,
		refetch: query.refetch,
	};
}
