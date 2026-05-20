export const queryKeys = {
	user: {
		all: ["user"] as const,
		me: () => [...queryKeys.user.all, "me"] as const,
	},
	subscription: {
		all: ["subscription"] as const,
		status: () => [...queryKeys.subscription.all, "status"] as const,
	},
} as const;
