import type { ReactNode } from "react";
import Modal, { ModalCloseButton } from "./Modal";
import { IconPlus } from "./icons/FormIcons";
import { IconUsers } from "./icons/GameIcons";

interface PlayModalProps {
	open: boolean;
	onClose: () => void;
}

const OPTIONS: { label: string; description: string; icon: ReactNode }[] = [
	{
		label: "Créer une partie",
		description: "Lancer une nouvelle partie",
		icon: <IconPlus />,
	},
	{
		label: "Rejoindre une partie",
		description: "Entrer dans une partie existante",
		icon: <IconUsers />,
	},
];

export default function PlayModal({ open, onClose }: PlayModalProps) {
	return (
		<Modal
			open={open}
			onClose={onClose}
			labelledBy='play-modal-title'
			size='lg'
		>
			<div className='flex shrink-0 items-start justify-between gap-3 p-4 pb-0 sm:gap-4 sm:p-8 sm:pb-0'>
				<div>
					<span className='mb-2 inline-flex w-fit items-center gap-2 rounded-full border border-coral/20 bg-blush/70 px-3 py-1 text-[0.7rem] font-semibold tracking-[0.08em] text-coral-deep uppercase sm:mb-3 sm:px-3.5 sm:py-1.5 sm:text-[0.74rem]'>
						<span className='h-1.5 w-1.5 rounded-full brand-gradient' />
						Jouer
					</span>
					<h1
						id='play-modal-title'
						className='font-display text-[clamp(1.3rem,4vw,1.9rem)] font-bold tracking-[-0.02em] text-ink'
					>
						Commencer
					</h1>
					<p className='mt-1 text-[0.82rem] leading-[1.45] text-ink-soft sm:text-[0.86rem]'>
						Créer une partie avec votre ambiance et vos règles. Invitez vos amis
						pour rejoindre, ou simplement rejoignez une partie!
					</p>
				</div>

				<ModalCloseButton onClose={onClose} />
			</div>

			<div className='flex min-h-0 flex-1 flex-col p-4 pt-4 sm:p-8 sm:pt-6'>
				<div className='flex flex-1 flex-col justify-center gap-3 sm:gap-4'>
					{OPTIONS.map(({ label, description, icon }) => (
						<button
							key={label}
							type='button'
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
			</div>
		</Modal>
	);
}
