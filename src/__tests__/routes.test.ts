import { getLoginPath, isPublicPath, localePath } from "@/lib/routes";

describe("routes", () => {
	it("builds locale-prefixed paths", () => {
		expect(localePath("en", "/auth/login")).toBe("/en/auth/login");
	});

	it("detects public auth paths", () => {
		expect(isPublicPath("/en/auth/sign-up")).toBe(true);
		expect(isPublicPath("/en/dashboard")).toBe(false);
	});

	it("returns login path for locale", () => {
		expect(getLoginPath("am")).toBe("/am/auth/login");
	});
});
