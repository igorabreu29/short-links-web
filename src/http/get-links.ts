import { api } from "../lib/ky";

type GetLinksResponse = {
	links: {
		id: string;
		code: string;
		original_url: string;
	}[];
};

export async function getLinks(): Promise<GetLinksResponse> {
	const response = await api.get<GetLinksResponse>("links");
	const result = await response.json();

	return {
		links: result.links,
	};
}
