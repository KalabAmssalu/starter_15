import { apiClient } from "@/lib/api/client";

export interface SubscriptionResponse {
	features: string[];
	limits: Record<string, number>;
	tier: string;
	isActive: boolean;
}

export const subscriptionApi = {
	async getUserFeatures(): Promise<SubscriptionResponse> {
		return apiClient<SubscriptionResponse>("/api/subscription/features");
	},

	async checkFeature(featureKey: string): Promise<boolean> {
		const result = await apiClient<{ hasAccess: boolean }>(
			`/api/subscription/check-feature/${featureKey}`
		);
		return result.hasAccess;
	},
};
