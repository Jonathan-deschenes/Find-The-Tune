import type { gameCategoryProps } from "../../types";
import { getCategoryVisual } from "../../constants/categoryVisuals";

interface LobbyHeaderBadgesProps {
	name: string;
	code: string;
	category: gameCategoryProps;
}

export default function LobbyHeaderBadges({
	name,
	code,
	category,
}: LobbyHeaderBadgesProps) {
	const visual = getCategoryVisual(category.value);
	const Icon = visual.Icon;

	return (
		<div className='relative z-10 flex flex-wrap items-center justify-center gap-2 text-center'>
			<span className='rounded-full border border-ink/8 bg-surface/80 px-3.5 py-1.5 font-display text-sm font-bold text-ink shadow-sm'>
				{name}
			</span>
			<span
				className={`inline-flex items-center gap-1.5 rounded-full border border-ink/8 bg-surface/80 px-3 py-1.5 text-xs font-semibold text-ink shadow-sm`}
			>
				<span
					className={`flex h-6 w-6 items-center justify-center rounded-lg ${visual.iconClass}`}
				>
					<Icon />
				</span>
				{category.label}
			</span>
			<span className='rounded-full border border-coral/20 bg-blush/60 px-3 py-1.5 text-xs font-semibold text-coral-deep'>
				Code {code}
			</span>
		</div>
	);
}
