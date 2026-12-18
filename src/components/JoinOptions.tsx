import type { ReactNode } from "react";
import { IconKey, IconSearch } from "./icons/FormIcons";
import { useModal } from "../hooks/modalContext";
import type { ModalKey } from "../constants/modals";

const OPTIONS: {
	modal: ModalKey;
	title: string;
	description: string;
	icon: ReactNode;
}[] = [
	{
		modal: "OTP",
		title: "Rejoindre avec un code",
		description: "Utilise le code d'invitation fourni par l'hôte.",
		icon: <IconKey />,
	},
	{
		modal: "search",
		title: "Rechercher la partie",
		description: "Parcours les parties publiques disponibles.",
		icon: <IconSearch />,
	},
];

export default function JoinOptions() {
	const { openModal } = useModal();

	return (
		<div className='grid sm:grid-cols-2 gap-3 sm:gap-4'>
			{OPTIONS.map(({ modal, title, description, icon }) => (
				<button
					key={modal}
					type='button'
					onClick={() => openModal(modal)}
					className='group flex flex-col gap-3 rounded-2xl border border-ink/10 bg-surface/70 p-4 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-coral/40 hover:bg-surface hover:shadow-[0_20px_40px_-26px_rgba(43,21,24,0.45)]'
				>
					<span className='flex items-start gap-3'>
						<span className='flex h-11 w-11 shrink-0 items-center justify-center rounded-xl brand-gradient text-white'>
							{icon}
						</span>
						<span className='font-display text-base font-bold text-ink sm:text-lg'>
							{title}
						</span>
					</span>
					<span className='text-[0.78rem] leading-[1.45] text-ink-soft'>
						{description}
					</span>
				</button>
			))}
		</div>
	);
}
