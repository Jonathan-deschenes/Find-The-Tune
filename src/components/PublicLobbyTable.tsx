import { useState } from "react";
import type { lobbyRowProps } from "../types";
import { GameStatus } from "../types";
import { getCategoryVisual } from "../constants/categoryVisuals";
import { IconSearch } from "./icons/FormIcons";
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

const FILTERS = [
	{ id: "all", label: "Toutes" },
	{ id: GameStatus.Waiting, label: "En attente" },
	{ id: GameStatus.Playing, label: "En cours" },
];

export default function PublicLobbyTable({
	lobbies,
	selectedCode,
	onSelect,
	loading,
}: PublicLobbyTableProps) {
	const [search, setSearch] = useState("");
	const [statusFilter, setStatusFilter] = useState("all");

	const filtered = lobbies.filter((lobby) => {
		const query = search.trim().toLowerCase();
		const matchesQuery =
			!query ||
			lobby.name.toLowerCase().includes(query) ||
			lobby.category.label.toLowerCase().includes(query);
		const matchesStatus =
			statusFilter === "all" || lobby.game_state?.status === statusFilter;

		return matchesQuery && matchesStatus;
	});

	return (
		<div className='flex flex-col gap-3'>
			<div className='relative'>
				<span className='pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-ink-soft/70'>
					<IconSearch />
				</span>
				<input
					type='text'
					value={search}
					onChange={(event) => setSearch(event.target.value)}
					placeholder='Rechercher un lobby'
					aria-label='Rechercher une partie publique'
					className='field-input py-3 pr-3.5 pl-11 text-[0.88rem] sm:py-3.5 sm:text-[0.92rem]'
				/>
			</div>

			<div className='flex flex-wrap gap-2'>
				{FILTERS.map((filter) => (
					<button
						key={filter.id}
						type='button'
						onClick={() => setStatusFilter(filter.id)}
						aria-pressed={statusFilter === filter.id}
						className={`rounded-full border px-3 py-1.5 text-[0.76rem] font-semibold transition-colors ${
							statusFilter === filter.id
								? "border-coral/45 bg-blush/70 text-coral-deep"
								: "border-ink/10 bg-surface/70 text-ink-soft hover:border-coral/30 hover:text-ink"
						}`}
					>
						{filter.label}
					</button>
				))}
			</div>

			{loading && (
				<p className='rounded-2xl border border-ink/8 bg-cream-deep/55 px-4 py-6 text-center text-[0.85rem] text-ink-soft'>
					Chargement des parties publiques…
				</p>
			)}

			{!loading && filtered.length === 0 && (
				<p className='rounded-2xl border border-ink/8 bg-cream-deep/55 px-4 py-6 text-center text-[0.85rem] text-ink-soft'>
					Aucune partie publique ne correspond à ta recherche.
				</p>
			)}

			{!loading && filtered.length > 0 && (
				<ul className='flex flex-col gap-2.5'>
					{filtered.map((lobby) => {
						const isSelected = lobby.code === selectedCode;
						const visual = getCategoryVisual(lobby.category.value);
						const Icon = visual.Icon;
						const status =
							STATUS_LABEL[lobby.game_state?.status] ?? "En attente";

						return (
							<li
								key={lobby.id}
								className={`flex items-center gap-3 rounded-2xl border p-3 transition duration-200 ${
									isSelected
										? "border-coral bg-surface shadow-[0_12px_28px_-16px_rgba(255,56,51,0.65)] ring-1 ring-coral/25"
										: "border-ink/8 bg-surface/70 hover:border-coral/35"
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

								<button
									type='button'
									onClick={() => onSelect(lobby)}
									aria-pressed={isSelected}
									className={`shrink-0 rounded-xl border px-3 py-2 text-[0.78rem] font-semibold transition-colors ${
										isSelected
											? "border-coral/50 bg-blush/70 text-coral-deep"
											: "border-ink/10 bg-surface text-ink hover:border-coral/45 hover:text-coral-deep"
									}`}
								>
									{isSelected ? "Choisi" : "Rejoindre"}
								</button>
							</li>
						);
					})}
				</ul>
			)}
		</div>
	);
}
