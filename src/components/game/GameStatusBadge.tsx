import type { ReactNode } from "react";
import { GameStatus } from "../../types";
import type { gameStateProps, GameStateEnum } from "../../types";
import { IconClock, IconPause, IconTrophy } from "../icons/GameIcons";

// Player-facing status badge: icon + label + visual tone shown to every player.
const STATUS_META: Record<
	GameStateEnum,
	{ label: string; icon: ReactNode; badgeClass: string }
> = {
	[GameStatus.Waiting]: {
		label: "En attente de l'hôte",
		icon: <IconClock />,
		badgeClass: "border-ink/10 bg-surface/80 text-ink-soft",
	},
	[GameStatus.Playing]: {
		label: "Écoutez attentivement",
		icon: (
			<span className='h-2 w-2 shrink-0 animate-pulse rounded-full bg-coral shadow-[0_0_8px_2px_rgba(255,87,87,0.5)]' />
		),
		badgeClass: "border-coral/30 bg-coral/10 text-coral-deep",
	},
	[GameStatus.Paused]: {
		label: "Partie en pause",
		icon: <IconPause />,
		badgeClass: "border-orange/45 bg-orange/15 text-coral-deep",
	},
	[GameStatus.Finished]: {
		label: "Manche terminée",
		icon: <IconTrophy />,
		badgeClass: "border-sun/60 bg-sun/20 text-ink",
	},
	[GameStatus.Ended]: {
		label: "Partie terminée",
		icon: <IconTrophy />,
		badgeClass: "border-sun/60 bg-sun/20 text-ink",
	},
};

interface GameStatusBadgeProps {
	gameState: gameStateProps;
}

export default function GameStatusBadge({ gameState }: GameStatusBadgeProps) {
	const statusMeta = STATUS_META[gameState.status];

	return (
		<div className='flex flex-col items-center gap-1.5'>
			<span
				className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[0.82rem] font-semibold shadow-sm ${statusMeta.badgeClass}`}
			>
				{statusMeta.icon}
				{statusMeta.label}
			</span>
			<span className='text-[0.75rem] font-medium text-ink-soft'>
				Manche {gameState.round + 1} / {gameState.totalRounds}
			</span>
		</div>
	);
}
