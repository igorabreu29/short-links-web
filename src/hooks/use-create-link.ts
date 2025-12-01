import { useMutation, useQueryClient } from "@tanstack/react-query";
import { isHTTPError } from "ky";
import { toast } from "sonner";
import { createLink } from "../http/create-link";
import type { CodeError } from "../utils/code-error";

export function useCreateLink() {
	const queryClient = useQueryClient();

	const mutation = useMutation({
		mutationFn: createLink,
		onError: async err => {
			if (isHTTPError(err)) {
				const errorJson = await err.response.json<{
					code: CodeError;
					message: string;
					statusCode: number;
				}>();

				const codeError: Record<string, string> = {
					CONFLICT_ERROR: "Code already exists!",
				};

				toast.error(codeError[errorJson.code], {
					duration: 2000,
				});
			}
		},
		onSuccess: async () => {
			await queryClient.invalidateQueries({ queryKey: ["links"] });

			toast.success("Code created with success!", {
				duration: 2000,
			});
		},
	});

	return mutation;
}
