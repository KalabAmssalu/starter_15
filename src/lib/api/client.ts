import { getApiBaseUrl } from "@/lib/auth/api-url";

type RequestOptions = RequestInit & {
	params?: Record<string, string>;
};

function buildUrl(path: string, params?: Record<string, string>) {
	const base = getApiBaseUrl();
	const url = new URL(path.startsWith("/") ? path : `/${path}`, base);
	if (params) {
		Object.entries(params).forEach(([key, value]) => {
			url.searchParams.set(key, value);
		});
	}
	return url.toString();
}

export async function apiClient<T>(
	path: string,
	options: RequestOptions = {}
): Promise<T> {
	const { params, ...init } = options;
	const response = await fetch(buildUrl(path, params), {
		...init,
		headers: {
			"Content-Type": "application/json",
			...init.headers,
		},
		credentials: "include",
	});

	if (!response.ok) {
		throw new Error(`API error: ${response.status} ${response.statusText}`);
	}

	return response.json() as Promise<T>;
}
