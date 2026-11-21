import type { ReactNode } from "react";
import { IconPlus } from "./icons/FormIcons";
import { IconMusic, IconSend, IconTrophy } from "./icons/GameIcons";

interface stepProps {
	title: string;
	description: string;
	icon: ReactNode;
}

const HOW_TO_PLAY_STEPS: stepProps[] = [
	{
		title: "Crée ou rejoins un lobby",
		description:
			"Choisis un type de musique, partage le code et invite tes amis.",
		icon: <IconPlus />,
	},
	{
		title: "Écoute l'extrait",
		description:
			"À chaque manche, un morceau démarre. Le chrono se lance automatiquement.",
		icon: <IconMusic />,
	},
	{
		title: "Envoie ta réponse",
		description:
			"Tape ta réponse avant la fin du chrono. Plus tu es rapide, plus tu marques de points.",
		icon: <IconSend />,
	},
	{
		title: "Découvre le classement",
		description:
			"La réponse et les points s'affichent, puis la manche suivante enchaîne.",
		icon: <IconTrophy />,
	},
];

interface HowToPlayProps {
	className?: string;
	/** Tighter rows for the in-game waiting room. */
	compact?: boolean;
	/** The rules modal keeps a calmer 2×2 grid instead of four narrow columns. */
	columns?: 2 | 4;
}

export default function HowToPlay({
	className = "",
	compact = false,
	columns = 4,
}: HowToPlayProps) {
	if (compact) {
		return (
			<ol className={`flex flex-col gap-2.5 ${className}`}>
				{HOW_TO_PLAY_STEPS.map((step, index) => (
					<li
						key={step.title}
						className='flex items-start gap-3 rounded-2xl border border-ink/8 bg-cream-deep/55 px-3.5 py-3'
					>
						<span className='mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full brand-gradient text-[0.75rem] font-bold text-white'>
							{index + 1}
						</span>
						<div className='min-w-0'>
							<p className='text-[0.85rem] font-semibold text-ink'>
								{step.title}
							</p>
							<p className='text-[0.78rem] leading-[1.45] text-ink-soft'>
								{step.description}
							</p>
						</div>
					</li>
				))}
			</ol>
		);
	}

	return (
		<ol
			className={`grid w-full gap-3 sm:grid-cols-2 ${
				columns === 2 ? "" : "lg:grid-cols-4"
			} ${className}`}
		>
			{HOW_TO_PLAY_STEPS.map((step, index) => (
				<li
					key={step.title}
					className='glass-panel flex flex-col gap-3 p-4 sm:p-5'
				>
					<div className='flex items-center justify-between gap-2'>
						<span className='flex h-10 w-10 items-center justify-center rounded-2xl bg-blush text-coral-deep [&_svg]:h-5 [&_svg]:w-5'>
							{step.icon}
						</span>
						<span className='font-display text-2xl font-extrabold text-coral/30'>
							0{index + 1}
						</span>
					</div>
					<div>
						<h3 className='font-display text-[0.98rem] font-bold text-ink'>
							{step.title}
						</h3>
						<p className='mt-1 text-[0.82rem] leading-[1.5] text-ink-soft'>
							{step.description}
						</p>
					</div>
				</li>
			))}
		</ol>
	);
}
