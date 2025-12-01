import { api } from "../lib/ky";

interface CreateLinkRequest {
	code: string;
	url: string;
}

type CreateLinkResponse = {
	linkId: string;
};

export async function createLink({ code, url }: CreateLinkRequest): Promise<CreateLinkResponse> {
	const response = await api.post<CreateLinkResponse>("links", {
		json: { code, url },
	});

	const result = await response.json();

	return {
		linkId: result.linkId,
	};
}
