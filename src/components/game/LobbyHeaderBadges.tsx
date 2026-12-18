import type { gameCategoryProps } from "../../types";
import { getCategoryVisual } from "../../constants/categoryVisuals";
import { copyToClipboard } from "../../util";
import { showToast } from "../../lib/toast";

export function CopyIcon() {
	return (
		<svg
			xmlns='http://www.w3.org/2000/svg'
			fill='none'
			viewBox='0 0 24 24'
			stroke-width='1.5'
			stroke='currentColor'
			className='size-4'
		>
			<path
				stroke-linecap='round'
				stroke-linejoin='round'
				d='M15.75 17.25v3.375c0 .621-.504 1.125-1.125 1.125h-9.75a1.125 1.125 0 0 1-1.125-1.125V7.875c0-.621.504-1.125 1.125-1.125H6.75a9.06 9.06 0 0 1 1.5.124m7.5 10.376h3.375c.621 0 1.125-.504 1.125-1.125V11.25c0-4.46-3.243-8.161-7.5-8.876a9.06 9.06 0 0 0-1.5-.124H9.375c-.621 0-1.125.504-1.125 1.125v3.5m7.5 10.375H9.375a1.125 1.125 0 0 1-1.125-1.125v-9.25m12 6.625v-1.875a3.375 3.375 0 0 0-3.375-3.375h-1.5a1.125 1.125 0 0 1-1.125-1.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H9.75'
			/>
		</svg>
	);
}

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
		<div className='flex flex-col items-center justify-center text-center space-y-2'>
			<div
				className='w-full rounded-full border border-coral/20 bg-blush/60 px-3 py-1.5 font-semibold text-coral-deep flex justify-center items-center gap-2 hover:cursor-pointer'
				onClick={() => {
					void copyToClipboard(code);
					showToast("Le code est copié!");
				}}
			>
				<span className='text-2xl'>{code}</span>
				<CopyIcon />
			</div>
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
			</div>
		</div>
	);
}
