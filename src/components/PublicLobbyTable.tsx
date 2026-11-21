import { useState } from "react";
import type { lobbyRowProps } from "../types";
import { GameStatus } from "../types";
import { getCategoryVisual } from "../constants/categoryVisuals";
import { IconUsers } from "./icons/GameIcons";

interface PublicLobbyTableProps {
	lobbies: lobbyRowProps[];
	selectedCode: string | null;
	onSelect: (row: lobbyRowProps) => void;
	loading: boolean;
}

const STATUS_LABEL: Record<string, string> = {
	[GameStatus.Waiting]: "En attente",
	[GameStatus.Playing]: "En cours",
	[GameStatus.Paused]: "En pause",
	[GameStatus.Finished]: "Entre deux manches",
	[GameStatus.Ended]: "Terminée",
};

export default function PublicLobbyTable({
	lobbies,
	selectedCode,
	onSelect,
	loading,
}: PublicLobbyTableProps) {
	const [search, setSearch] = useState("");

	const filtered = lobbies.filter((lobby) => {
		const query = search.trim().toLowerCase();
		if (!query) return true;
		return (
			lobby.name.toLowerCase().includes(query) ||
			lobby.category.label.toLowerCase().includes(query)
		);
	});

	return (
		<div className='flex flex-col gap-2.5 sm:gap-3'>
			<input
				type='text'
				value={search}
				onChange={(event) => setSearch(event.target.value)}
				placeholder='Rechercher par nom ou ambiance'
				aria-label='Rechercher une partie publique'
				className='field-input px-3.5 py-3 text-[0.88rem] sm:px-4 sm:text-[0.92rem]'
			/>

			<div className='scrollbar-hidden max-h-[42dvh] overflow-y-auto pr-1 sm:max-h-[340px]'>
				{loading && (
					<p className='rounded-2xl border border-ink/8 bg-cream-deep/55 px-4 py-6 text-center text-[0.85rem] text-ink-soft'>
						Chargement des parties publiques…
					</p>
				)}

				{!loading && filtered.length === 0 && (
					<p className='rounded-2xl border border-ink/8 bg-cream-deep/55 px-4 py-6 text-center text-[0.85rem] text-ink-soft'>
						Aucune partie publique pour le moment.
					</p>
				)}

				{!loading && filtered.length > 0 && (
					<ul className='grid gap-2.5 sm:grid-cols-2 sm:gap-3'>
						{filtered.map((lobby) => {
							const isSelected = lobby.code === selectedCode;
							const visual = getCategoryVisual(lobby.category.value);
							const Icon = visual.Icon;
							const status = STATUS_LABEL[lobby.game_state?.status] ?? "En attente";

							return (
								<li key={lobby.id}>
									<button
										type='button'
										onClick={() => onSelect(lobby)}
										aria-pressed={isSelected}
										className={`flex w-full items-center gap-3 rounded-2xl border p-3 text-left transition duration-200 ${
											isSelected
												? "border-coral bg-surface shadow-[0_12px_28px_-16px_rgba(255,56,51,0.65)] ring-1 ring-coral/25"
												: "border-ink/8 bg-surface/70 hover:border-coral/35 hover:bg-surface"
										}`}
									>
										<span
											className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${visual.iconClass}`}
										>
											<Icon />
										</span>

										<span className='min-w-0 flex-1'>
											<span className='block truncate text-[0.88rem] font-semibold text-ink'>
												{lobby.name}
											</span>
											<span className='mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[0.72rem] text-ink-soft'>
												<span className='truncate'>{lobby.category.label}</span>
												<span aria-hidden='true'>·</span>
												<span className='inline-flex items-center gap-1'>
													<IconUsers />
													{lobby.players.length}
												</span>
												<span aria-hidden='true'>·</span>
												<span>{status}</span>
											</span>
										</span>

										{isSelected && (
											<span className='shrink-0 rounded-full brand-gradient px-2 py-0.5 text-[0.66rem] font-bold text-white'>
												Choisi
											</span>
										)}
									</button>
								</li>
							);
						})}
					</ul>
				)}
			</div>
		</div>
	);
}
