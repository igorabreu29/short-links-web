import { api } from "../lib/ky";

export interface GetLinkRequest {
	code: string;
}

export async function getLink({ code }: GetLinkRequest): Promise<void> {
	await api.get(`links/${code}`);
}
