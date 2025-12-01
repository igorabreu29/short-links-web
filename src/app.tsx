import { zodResolver } from "@hookform/resolvers/zod";
import { Trash } from "lucide-react";
import { useForm } from "react-hook-form";

import z from "zod";
import { useCreateLink } from "./hooks/use-create-link";
import { useGetLinks } from "./hooks/use-get-links";

const linkSchema = z.object({
	code: z
		.string()
		.min(3, { error: "Code cannot be less than 3 characters." })
		.transform(code => {
			return code[0].toUpperCase().concat(code.substring(1));
		}),
	url: z.url("Invalid url!"),
});

type LinkType = z.infer<typeof linkSchema>;

export function App() {
	const {
		register,
		handleSubmit,
		formState: { errors },
	} = useForm<LinkType>({
		resolver: zodResolver(linkSchema),
	});

	const { mutateAsync: createLink } = useCreateLink();

	const { links, isLoading } = useGetLinks();

	async function handleCreateLink({ code, url }: LinkType) {
		await createLink({
			code,
			url,
		});
	}

	return (
		<main className="antialiased font-sans bg-zinc-950 h-dvh text-white">
			<header className="flex items-center px-8 bg-zinc-900 py-4">
				<h1 className="text-2xl font-bold">Short Links</h1>
			</header>

			<div className="flex flex-col gap-6 items-center justify-center max-w-4xl mx-auto py-4">
				<form className="w-full flex gap-2" onSubmit={handleSubmit(handleCreateLink)}>
					<div className="w-full">
						<input
							type="url"
							placeholder="Enter your url"
							className="py-3 px-4 text-sm bg-zinc-900 w-full border border-zinc-800 rounded outline-none"
							{...register("url")}
						/>
						{errors.url && (
							<span className="text-red-500 text-sm font-bold">{errors.url.message}</span>
						)}
					</div>
					<div className="w-full">
						<input
							type="text"
							placeholder="Enter your code"
							className="py-3 px-4 text-sm bg-zinc-900 w-full border border-zinc-800 rounded outline-none"
							{...register("code")}
						/>
						{errors.code && (
							<span className="text-red-500 text-sm font-bold">{errors.code.message}</span>
						)}
					</div>
					<button className="bg-white text-black px-4 h-12 rounded font-semibold cursor-pointer">
						Add
					</button>
				</form>

				<div className="w-full px-8 space-y-3">
					{isLoading && <p>Loading....</p>}
					{!isLoading &&
						links &&
						links.map(link => {
							return (
								<div className="bg-zinc-800 pl-2 pr-0 rounded flex cursor-pointer" key={link.id}>
									<a
										href={link.original_url}
										className="flex-1 py-2"
										target="_blank"
										rel="noopener noreferrer"
									>
										{link.code}
									</a>
								</div>
							);
						})}
				</div>
			</div>
		</main>
	);
}
