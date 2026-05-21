import { settingApi } from "../service/api/setting.api";
import { MOCK_SETTINGS } from "../service/api/setting.mock";

describe("settingApi.list", () => {
	const originalEnv = process.env.NEXT_PUBLIC_USE_MOCK_SETTINGS;

	afterEach(() => {
		process.env.NEXT_PUBLIC_USE_MOCK_SETTINGS = originalEnv;
	});

	it("returns mock settings when mock flag is set", async () => {
		process.env.NEXT_PUBLIC_USE_MOCK_SETTINGS = "true";
		const settings = await settingApi.list();
		expect(settings.length).toBe(MOCK_SETTINGS.length);
	});
});
