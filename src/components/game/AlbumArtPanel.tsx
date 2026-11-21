import { IconMusic } from "../icons/GameIcons";
import { GameMode, GameStatus } from "../../types";
import type { gameStateProps, musicItemsProps } from "../../types";
import { parseReleaseYear } from "../../lib/scoring";

interface AlbumArtPanelProps {
	currentTrack?: musicItemsProps;
	gameState?: gameStateProps;
}

export default function AlbumArtPanel({
	currentTrack,
	gameState,
}: AlbumArtPanelProps) {
	const coverImage = currentTrack?.cover;
	const revealed = gameState?.status === GameStatus.Finished;
	const year = parseReleaseYear(currentTrack?.releaseDate);
	// The round's resolved target, so an "Aléatoire" game reveals whatever it
	// actually asked about rather than always falling through to the title.
	const revealMode = gameState?.questionMode ?? gameState?.mode;
	const isPlaying = gameState?.status === GameStatus.Playing;
	const isRoundInFlight =
		gameState?.status === GameStatus.Playing ||
		gameState?.status === GameStatus.Paused;
	const isFinished =
		gameState?.status === GameStatus.Finished ||
		gameState?.status === GameStatus.Ended;

	return (
		<div className='relative w-[min(340px,76vw,48dvh)] shrink-0'>
			<div className="absolute top-[12%] right-[-10%] hidden aspect-square w-[60%] rounded-full bg-[repeating-radial-gradient(circle_at_50%_50%,#f3dfd6_0,#f3dfd6_3px,#fff5ee_4px,#fff5ee_8px)] shadow-[0_20px_45px_-12px_rgba(43,21,24,0.35)] after:absolute after:inset-[38%] after:rounded-full after:bg-linear-to-br after:from-pink after:to-coral after:content-[''] dark:bg-[repeating-radial-gradient(circle_at_50%_50%,#2a1b20_0,#2a1b20_3px,#3a252b_4px,#3a252b_8px)] sm:block" />

			<div
				className={`relative z-10 block aspect-square w-full overflow-hidden rounded-[2rem] border transition ${
					isPlaying
						? "border-coral/45 bg-stage shadow-[0_30px_60px_-22px_rgba(255,56,51,0.55)] motion-safe:animate-pulse-glow"
						: "border-ink/10 bg-stage shadow-[0_30px_60px_-24px_rgba(43,21,24,0.45)]"
				}`}
			>
				{revealed && coverImage ? (
					<img
						src={coverImage.url}
						alt={currentTrack?.name ?? "Pochette du morceau"}
						width={coverImage.width ?? undefined}
						height={coverImage.height ?? undefined}
						className='h-full w-full object-cover'
					/>
				) : (
					<div className='relative flex h-full w-full flex-col items-center justify-center gap-3 overflow-hidden bg-[radial-gradient(circle_at_50%_50%,#3b2428_0,#2b1518_58%,#1f0f12_100%)] text-white'>
						<div
							aria-hidden='true'
							className='absolute inset-0 bg-[repeating-radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.08)_0,rgba(255,255,255,0.08)_2px,transparent_2px,transparent_9px)] opacity-60'
						/>
						<div
							aria-hidden='true'
							className='absolute h-[46%] w-[46%] rounded-full brand-gradient opacity-90 blur-[2px]'
						/>
						{/* While a round is running the countdown owns the centre of
						    the card — no placeholder copy underneath it. */}
						{!isRoundInFlight && (
							<>
								<span className='relative z-10 flex h-16 w-16 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur-sm'>
									<IconMusic />
								</span>
								<div className='relative z-10 text-center'>
									<p className='font-display text-lg font-bold'>
										{isFinished ? "Pochette indisponible" : "En attente du morceau"}
									</p>
									<p className='mt-0.5 text-[0.78rem] text-white/65'>
										{isFinished
											? "La réponse et le classement restent affichés."
											: "L'hôte va bientôt lancer la partie."}
									</p>
								</div>
							</>
						)}
					</div>
				)}

				{/* Bottom scrim so the title stays legible over any cover */}
				<div className='pointer-events-none absolute inset-0 bg-[linear-gradient(0deg,rgba(31,15,18,0.94)_0%,rgba(31,15,18,0.18)_55%,transparent_78%)]' />

				<div className='absolute inset-x-0 bottom-0 z-10 px-4 pb-4 text-left sm:px-5'>
					{year && (
						<span className='mb-1.5 inline-block rounded-full border border-white/20 bg-black/55 px-2.5 py-0.5 text-[0.7rem] font-semibold tracking-[0.03em] text-white/85 backdrop-blur-[6px]'>
							{revealed ? year : "????"}
						</span>
					)}
					<h2 className='truncate font-display text-xl font-bold text-white'>
						{revealed
							? revealMode === GameMode.Titre
								? (currentTrack?.album ?? "Album indisponible")
								: (currentTrack?.name ?? "Titre indisponible")
							: "Titre caché"}
					</h2>
					<p className='truncate text-sm text-white/68'>
						{revealed && revealMode !== GameMode.Titre
							? (currentTrack?.artist.join(", ") ?? "")
							: "Devine avant de révéler !"}
					</p>
				</div>
			</div>
		</div>
	);
}
