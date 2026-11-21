import { IconButton, SecondaryButton } from "../Button";
import HostActionButton from "./HostActionButton";
import YoutubeVolumeControl from "./YoutubeVolumeControl";
import {
	IconRefresh,
	IconSettings,
	IconSkip,
	IconUsers,
	IconVolume,
} from "../icons/GameIcons";
import {
	GameStatus,
	type GameStateEnum,
	type gameStateProps,
} from "../../types";

interface GameFooterProps {
	gameState?: gameStateProps;
	/** Host flag — gates every playback and management control alike. */
	isHostPlayer: boolean;
	hostActionByStatus: Record<GameStateEnum, () => void>;
	/** Last round of the game — relabels the host action, see `HostActionButton`. */
	isFinalRound: boolean;
	/** Browsers block audio until a user gesture — the volume slider's slot doubles as that gesture. */
	isUnlocked: boolean;
	/** Whether there's an actual track to unlock with yet — see `Game.tsx`. */
	canUnlock: boolean;
	onUnlock: () => void;
	volume: number;
	onVolumeChange: (volume: number) => void;
	onLeave: () => void;
	onSkipTrack: () => void;
	onRestartGame: () => void;
	onOpenPlayers: () => void;
	onOpenSettings: () => void;
	canOpenPlayers: boolean;
}

export default function GameFooter({
	gameState,
	isHostPlayer,
	hostActionByStatus,
	isFinalRound,
	isUnlocked,
	canUnlock,
	onUnlock,
	volume,
	onVolumeChange,
	onLeave,
	onSkipTrack,
	onRestartGame,
	onOpenPlayers,
	onOpenSettings,
	canOpenPlayers,
}: GameFooterProps) {
	const status = gameState?.status;
	const roundInFlight =
		status === GameStatus.Playing || status === GameStatus.Paused;
	// The podium owns the "nouvelle partie" call to action once the game is over,
	// so the footer stays out of its way.
	const gameOver = status === GameStatus.Ended;

	return (
		<footer className='sticky bottom-0 z-30 flex flex-col gap-2 border-t border-ink/8 bg-cream/92 px-3 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-xl sm:px-6 lg:static lg:grid lg:grid-cols-[1fr_auto_1fr] lg:items-center lg:gap-3 lg:border-t-0 lg:bg-transparent lg:px-10 lg:pt-2 lg:pb-4 lg:backdrop-blur-none'>
			<div className='w-full lg:col-start-2 lg:row-start-1 lg:w-auto lg:justify-self-center'>
				{gameState && isHostPlayer && !gameOver && (
					<HostActionButton
						status={gameState.status}
						isFinalRound={isFinalRound}
						onClick={hostActionByStatus[gameState.status]}
						className='w-full lg:w-auto'
					/>
				)}
			</div>

			<div className='flex w-full items-center gap-2 lg:contents'>
				<SecondaryButton
					type='button'
					onClick={onLeave}
					className='shrink-0 px-2.5! py-2.5! text-[0.78rem]! text-danger! hover:border-danger/30! hover:bg-danger/8! sm:px-4! lg:col-start-1 lg:row-start-1 lg:justify-self-start'
				>
					Quitter
				</SecondaryButton>

				<div className='ml-auto flex min-w-0 items-center justify-end gap-1 lg:col-start-3 lg:row-start-1 lg:ml-0 lg:gap-3 lg:justify-self-end'>
					{roundInFlight && isHostPlayer && (
						<IconButton
							label='Passer la musique'
							icon={<IconSkip />}
							onClick={onSkipTrack}
						/>
					)}

					{/* Mobile reaches the same action through the settings sheet, so
					    the footer keeps a single tidy row. */}
					{gameState && isHostPlayer && !gameOver && (
						<div className='hidden lg:block'>
							<IconButton
								label='Relancer la partie'
								icon={<IconRefresh />}
								onClick={onRestartGame}
							/>
						</div>
					)}

					{!gameOver && isUnlocked && (
						<YoutubeVolumeControl volume={volume} onChange={onVolumeChange} />
					)}
					{!gameOver && !isUnlocked && canUnlock && (
						<SecondaryButton
							type='button'
							onClick={onUnlock}
							className='px-2.5! py-2.5! text-[0.76rem]! sm:px-3.5! sm:text-[0.8rem]!'
						>
							<IconVolume />
							<span className='hidden min-[360px]:inline'>Activer le son</span>
						</SecondaryButton>
					)}
					{canOpenPlayers && (
						<IconButton
							label='Gérer les joueurs'
							icon={<IconUsers />}
							className='lg:hidden'
							onClick={onOpenPlayers}
						/>
					)}
					{isHostPlayer && (
						<IconButton
							label='Paramètres'
							icon={<IconSettings />}
							className='lg:hidden'
							onClick={onOpenSettings}
						/>
					)}
				</div>
			</div>
		</footer>
	);
}
