import type { gameCategoryProps } from "../types";
import { getCategoryVisual } from "../constants/categoryVisuals";
import { IconCheck } from "./icons/PlayerIcons";

interface GameTypePickerProps {
	options: gameCategoryProps[];
	value: string;
	onChange: (category: gameCategoryProps) => void;
}

/**
 * Visual replacement for the playlist dropdown. The visuals are keyed by
 * playlist id, not label, so rewording a category never loses its icon.
 */
export default function GameTypePicker({
	options,
	value,
	onChange,
}: GameTypePickerProps) {
	return (
		<div
			role='group'
			aria-label='Type de partie'
			className='grid grid-cols-2 gap-2.5 sm:gap-3'
		>
			{options.map((option) => {
				const selected = option.value === value;
				const visual = getCategoryVisual(option.value);
				const Icon = visual.Icon;

				return (
					<button
						key={option.value}
						type='button'
						onClick={() => onChange(option)}
						aria-pressed={selected}
						className={`group relative flex min-h-[7.4rem] flex-col items-start gap-2 rounded-2xl border p-3 text-left transition duration-200 sm:p-3.5 ${
							selected
								? "border-coral bg-surface shadow-[0_14px_30px_-16px_rgba(255,56,51,0.65)] ring-1 ring-coral/25"
								: "border-ink/8 bg-surface/70 hover:-translate-y-0.5 hover:border-coral/35 hover:bg-surface"
						}`}
					>
						<span
							className={`flex h-9 w-9 items-center justify-center rounded-xl ${visual.iconClass}`}
						>
							<Icon />
						</span>

						<span className='text-[0.85rem] font-semibold leading-tight text-ink sm:text-[0.9rem]'>
							{option.label}
						</span>
						<span className='line-clamp-2 text-[0.72rem] leading-[1.35] text-ink-soft sm:text-[0.76rem]'>
							{visual.description}
						</span>

						{selected && (
							<span className='absolute top-2.5 right-2.5 flex h-5 w-5 items-center justify-center rounded-full brand-gradient text-white shadow-sm'>
								<IconCheck />
							</span>
						)}
					</button>
				);
			})}
		</div>
	);
}
