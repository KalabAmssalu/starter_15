import type { GroupCreateDto, GroupUpdateDto } from "../../dto/group.dto";
import type {
	CreateGroupCommand,
	GroupModel,
	UpdateGroupCommand,
} from "../../types/group.types";
import { groupApi } from "../api/group.api";
import { toCreateDto, toUpdateDto } from "../mappers/group-form.mapper";

/** Application-layer write orchestrators. Dexie + sync queue hooks go here. */

export async function createGroupCommand(
	command: CreateGroupCommand
): Promise<GroupModel> {
	const dto: GroupCreateDto = toCreateDto(command);
	// TODO: optimistic insert into Dexie (syncStatus: pending) + enqueue sync job
	return groupApi.create(dto);
}

export async function updateGroupCommand(
	command: UpdateGroupCommand
): Promise<GroupModel> {
	const dto: GroupUpdateDto = toUpdateDto(command);
	// TODO: optimistic patch in Dexie + enqueue sync job
	return groupApi.update(command.id, dto);
}

export async function deleteGroupCommand(id: string): Promise<void> {
	// TODO: soft-delete in Dexie + enqueue delete sync job
	return groupApi.remove(id);
}
