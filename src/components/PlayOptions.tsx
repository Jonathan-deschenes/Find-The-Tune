import type { ReactNode } from "react";
import { IconPlus } from "./icons/FormIcons";
import { IconUsers } from "./icons/GameIcons";
import { useModal } from "../hooks/modalContext";
import type { ModalKey } from "../constants/modals";

const OPTIONS: {
	modal: ModalKey;
	label: string;
	description: string;
	icon: ReactNode;
}[] = [
	{
		modal: "create",
		label: "Créer une partie",
		description: "Lancer une nouvelle partie",
		icon: <IconPlus />,
	},
	{
		modal: "join",
		label: "Rejoindre une partie",
		description: "Entrer dans une partie existante",
		icon: <IconUsers />,
	},
];

export default function PlayOptions() {
	const { openModal } = useModal();

	return (
		<div className='flex flex-1 flex-col justify-center gap-3 sm:gap-4'>
			{OPTIONS.map(({ modal, label, description, icon }) => (
				<button
					key={modal}
					type='button'
					onClick={() => openModal(modal)}
					className='group flex w-full items-center gap-4 rounded-2xl border border-ink/10 bg-surface/70 px-4 py-5 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-coral/40 hover:bg-surface hover:shadow-[0_20px_40px_-26px_rgba(43,21,24,0.45)] sm:px-5 sm:py-6'
				>
					<span className='flex h-12 w-12 shrink-0 items-center justify-center rounded-xl brand-gradient text-xl text-white sm:h-14 sm:w-14 sm:text-2xl'>
						{icon}
					</span>
					<span className='min-w-0'>
						<span className='block font-display text-lg font-bold text-ink sm:text-xl'>
							{label}
						</span>
						<span className='mt-0.5 block text-[0.8rem] leading-[1.4] text-ink-soft sm:text-[0.86rem]'>
							{description}
						</span>
					</span>
				</button>
			))}
		</div>
	);
}
