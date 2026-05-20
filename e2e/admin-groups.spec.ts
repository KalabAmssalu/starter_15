import { expect, test } from "@playwright/test";

const sessionUrl = /\/api\/auth\/get-session/;

test.describe("admin groups access", () => {
	test("redirects unauthenticated users to login", async ({ page }) => {
		await page.route(sessionUrl, async (route) => {
			await route.fulfill({
				status: 200,
				contentType: "application/json",
				body: JSON.stringify({ user: null }),
			});
		});

		await page.goto("/en/admin/groups");
		await expect(page).toHaveURL(/\/en\/auth\/login/);
	});

	test("shows groups page when session exists", async ({ page }) => {
		await page.route(sessionUrl, async (route) => {
			await route.fulfill({
				status: 200,
				contentType: "application/json",
				body: JSON.stringify({
					user: {
						id: "test-user",
						email: "admin@test.com",
						name: "Test Admin",
						role: "admin",
					},
				}),
			});
		});

		await page.goto("/en/admin/groups");
		await expect(page.getByRole("heading", { name: /groups/i })).toBeVisible();
	});
});
