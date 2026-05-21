import { roleApi } from "../service/api/role.api";
import { MOCK_ROLES } from "../service/api/role.mock";

describe("roleApi.list", () => {
	const originalEnv = process.env.NEXT_PUBLIC_USE_MOCK_ROLES;

	afterEach(() => {
		process.env.NEXT_PUBLIC_USE_MOCK_ROLES = originalEnv;
	});

	it("returns mock roles when mock flag is set", async () => {
		process.env.NEXT_PUBLIC_USE_MOCK_ROLES = "true";
		const roles = await roleApi.list();
		expect(roles.length).toBe(MOCK_ROLES.length);
	});
});
