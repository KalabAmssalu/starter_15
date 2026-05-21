import { userApi } from "../service/api/user.api";
import { MOCK_USERS } from "../service/api/user.mock";

describe("userApi.list", () => {
	const originalEnv = process.env.NEXT_PUBLIC_USE_MOCK_USERS;

	afterEach(() => {
		process.env.NEXT_PUBLIC_USE_MOCK_USERS = originalEnv;
	});

	it("returns mock users when mock flag is set", async () => {
		process.env.NEXT_PUBLIC_USE_MOCK_USERS = "true";
		const users = await userApi.list();
		expect(users.length).toBe(MOCK_USERS.length);
		expect(users[0]?.email).toBe(MOCK_USERS[0]?.email);
	});
});
