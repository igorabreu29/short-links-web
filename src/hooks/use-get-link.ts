import { useQuery } from "@tanstack/react-query";
import { type GetLinkRequest, getLink } from "../http/get-link";

export function useGetLink({ code }: GetLinkRequest) {
	const query = useQuery({
		queryKey: ["links", code],
		queryFn: () => getLink({ code }),
	});

	return query;
}
