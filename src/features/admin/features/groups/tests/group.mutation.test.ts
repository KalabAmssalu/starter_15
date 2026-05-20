import { groupApi } from "../service/api/group.api";
import {
	createGroupCommand,
	deleteGroupCommand,
} from "../service/commands/group.command";
import { toCreateDto } from "../service/mappers/group-form.mapper";
import type { CreateGroupCommand } from "../types/group.types";

jest.mock("../service/api/group.api", () => ({
	groupApi: {
		create: jest.fn(),
		remove: jest.fn(),
	},
}));

const createCommand: CreateGroupCommand = {
	name: "Ops Team",
	description: null,
	membershipMode: "enumerated",
	members: [{ externalId: null, displayName: "Alice", role: null }],
	characteristics: [],
	periodStart: null,
	periodEnd: null,
};

describe("group commands", () => {
	beforeEach(() => {
		jest.clearAllMocks();
	});

	it("createGroupCommand maps command to DTO and calls API", async () => {
		const expectedDto = toCreateDto(createCommand);
		const model = {
			id: "grp-1",
			name: createCommand.name,
			description: null,
			membershipMode: "enumerated" as const,
			members: [],
			characteristics: [],
			periodStart: null,
			periodEnd: null,
			isActive: true,
			syncStatus: "pending" as const,
			updatedAt: new Date().toISOString(),
		};

		jest.mocked(groupApi.create).mockResolvedValue(model);

		const result = await createGroupCommand(createCommand);

		expect(groupApi.create).toHaveBeenCalledWith(expectedDto);
		expect(result.id).toBe("grp-1");
		expect(result.syncStatus).toBe("pending");
	});

	it("deleteGroupCommand calls API remove", async () => {
		jest.mocked(groupApi.remove).mockResolvedValue(undefined);

		await deleteGroupCommand("grp-1");

		expect(groupApi.remove).toHaveBeenCalledWith("grp-1");
	});
});
