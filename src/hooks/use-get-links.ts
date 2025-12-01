import { useQuery } from "@tanstack/react-query";
import { getLinks } from "../http/get-links";

export function useGetLinks() {
	const expiresIn = 1000 * 60 * 10; // 10 minutes

	const query = useQuery({
		queryKey: ["links"],
		queryFn: getLinks,
		staleTime: expiresIn,
	});

	return {
		...query,
		links: query.data?.links,
	};
}
