import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { playerProps } from "../../types";
import { IconCrown, IconKick, IconMore } from "../icons/PlayerIcons";
import { RANK_STYLES } from "./rankStyles";
import { playerDisplayName, rankPlayers } from "../../util";

interface ScoreboardProps {
	players: playerProps[];
	currentPlayerId?: string | null;
	canManagePlayers?: boolean;
	kickAction: (playerId: string) => void;
	promotionAction: (playerId: string) => void;
}

export default function Scoreboard({
	players,
	currentPlayerId,
	canManagePlayers = false,
	kickAction,
	promotionAction,
}: ScoreboardProps) {
	const [menuPlayerId, setMenuPlayerId] = useState<string | null>(null);
	const [menuPosition, setMenuPosition] = useState<{
		top: number;
		left: number;
	} | null>(null);
	const menuButtonRef = useRef<HTMLButtonElement | null>(null);
	const menuRef = useRef<HTMLDivElement | null>(null);

	useEffect(() => {
		if (!menuPlayerId) return;

		function updateMenuPosition() {
			const button = menuButtonRef.current;
			if (!button) return;

			const rect = button.getBoundingClientRect();
			const menuWidth = 160;
			const menuHeight = menuRef.current?.offsetHeight ?? 88;
			const gap = 4;
			const viewportPadding = 8;
			const fitsBelow =
				rect.bottom + gap + menuHeight <= window.innerHeight - viewportPadding;

			setMenuPosition({
				top: fitsBelow
					? rect.bottom + gap
					: Math.max(viewportPadding, rect.top - menuHeight - gap),
				left: Math.max(
					viewportPadding,
					Math.min(
						rect.right - menuWidth,
						window.innerWidth - menuWidth - viewportPadding,
					),
				),
			});
		}

		function handleClickOutside(event: PointerEvent) {
			const target = event.target as Node;
			if (
				!menuButtonRef.current?.contains(target) &&
				!menuRef.current?.contains(target)
			) {
				setMenuPlayerId(null);
			}
		}

		updateMenuPosition();
		document.addEventListener("pointerdown", handleClickOutside);
		window.addEventListener("resize", updateMenuPosition);
		window.addEventListener("scroll", updateMenuPosition, true);

		return () => {
			document.removeEventListener("pointerdown", handleClickOutside);
			window.removeEventListener("resize", updateMenuPosition);
			window.removeEventListener("scroll", updateMenuPosition, true);
			setMenuPosition(null);
		};
	}, [menuPlayerId]);

	const modalRoot = document.getElementById("modal-root");

	return (
		<ol className='scrollbar-hidden flex h-full flex-col gap-2 overflow-y-auto pr-1'>
			{rankPlayers(players).map(({ player, rank }) => {
				const isYou = player.id === currentPlayerId;
				const isManageable = canManagePlayers && !isYou;
				const isMenuOpen = menuPlayerId === player.id;

				return (
					<li
						key={player.id}
						className={`relative flex items-center gap-3.5 rounded-2xl border px-3.5 py-3 ${
							isYou
								? "border-coral/35 bg-blush/55"
								: "border-ink/8 bg-cream-deep/45"
						}`}
					>
						<span
							className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
								RANK_STYLES[rank] ?? "bg-ink/8 text-ink-soft"
							}`}
						>
							{rank}
						</span>

						<span className='flex min-w-0 flex-1 items-center gap-1.5 truncate text-[0.95rem] font-medium text-ink'>
							<span className='truncate'>
								{playerDisplayName(player.pseudo, isYou)}
							</span>
							{player.host && (
								<span className='shrink-0 text-coral-deep'>
									<IconCrown />
								</span>
							)}
						</span>

						<span className='shrink-0 text-[1.05rem] font-bold text-coral-deep'>
							{player.score ?? 0} pts
						</span>

						{isManageable && (
							<button
								ref={isMenuOpen ? menuButtonRef : null}
								type='button'
								aria-label={`Gérer ${player.pseudo || "ce joueur"}`}
								aria-haspopup='menu'
								aria-expanded={isMenuOpen}
								onClick={() =>
									setMenuPlayerId((current) =>
										current === player.id ? null : player.id,
									)
								}
								className='flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-ink-soft transition-colors hover:bg-ink/6 hover:text-ink'
							>
								<IconMore />
							</button>
						)}

						{isMenuOpen &&
							menuPosition &&
							modalRoot &&
							createPortal(
								<div
									ref={menuRef}
									role='menu'
									className='fixed z-[70] flex w-44 flex-col overflow-hidden rounded-xl border border-ink/10 bg-surface shadow-[0_18px_40px_-16px_rgba(43,21,24,0.45)]'
									style={menuPosition}
								>
								<button
									type='button'
									role='menuitem'
									onClick={() => {
										promotionAction(player.id);
										setMenuPlayerId(null);
									}}
									className='flex items-center gap-2 px-3 py-2.5 text-left text-[0.82rem] text-ink transition-colors hover:bg-cream-deep'
								>
									<IconCrown />
									Promouvoir hôte
								</button>
								<button
									type='button'
									role='menuitem'
									onClick={() => {
										kickAction(player.id);
										setMenuPlayerId(null);
									}}
									className='flex items-center gap-2 px-3 py-2.5 text-left text-[0.82rem] text-danger transition-colors hover:bg-danger/10'
								>
									<IconKick />
									Exclure
								</button>
								</div>,
								modalRoot,
							)}
					</li>
				);
			})}
		</ol>
	);
}
