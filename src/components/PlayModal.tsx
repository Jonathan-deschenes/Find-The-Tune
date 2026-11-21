import Modal, { ModalCloseButton } from "./Modal";
import CreateGameForm from "./CreateGameForm";
import JoinGameForm from "./JoinGameForm";

export type PlayModalTab = "create" | "join";

interface PlayModalProps {
	open: boolean;
	tab: PlayModalTab;
	onTabChange: (tab: PlayModalTab) => void;
	onClose: () => void;
	/** Category preselected from a type card on the home page. */
	initialCategoryValue?: string | null;
}

const TABS: { id: PlayModalTab; label: string }[] = [
	{ id: "create", label: "Créer" },
	{ id: "join", label: "Rejoindre" },
];

export default function PlayModal({
	open,
	tab,
	onTabChange,
	onClose,
	initialCategoryValue = null,
}: PlayModalProps) {
	return (
		<Modal open={open} onClose={onClose} labelledBy='play-modal-title' size='lg'>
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
						{tab === "create" ? "Créer une partie" : "Rejoindre une partie"}
					</h1>
					<p className='mt-1 text-[0.82rem] leading-[1.45] text-ink-soft sm:text-[0.86rem]'>
						{tab === "create"
							? "Choisis ton ambiance, invite tes amis et lance la première manche."
							: "Entre un code d'invitation ou choisis une partie publique."}
					</p>
				</div>

				<ModalCloseButton onClose={onClose} />
			</div>

			<div className='shrink-0 px-4 pt-4 sm:px-8 sm:pt-5'>
				<div className='inline-flex w-full gap-1.5 rounded-2xl border border-ink/8 bg-cream-deep/70 p-1.5'>
					{TABS.map(({ id, label }) => (
						<button
							key={id}
							type='button'
							onClick={() => onTabChange(id)}
							aria-pressed={tab === id}
							className={`flex-1 rounded-xl px-3 py-2.5 text-[0.84rem] font-semibold transition-all duration-200 sm:px-4 sm:text-[0.9rem] ${
								tab === id
									? "brand-gradient text-white shadow-[0_10px_24px_-10px_rgba(255,56,51,0.75)]"
									: "text-ink-soft hover:bg-surface/70 hover:text-ink"
							}`}
						>
							{label}
						</button>
					))}
				</div>
			</div>

			<div className='min-h-0 flex-1 overflow-y-auto p-4 pt-4 sm:p-8 sm:pt-5'>
				{tab === "create" ? (
					<CreateGameForm
						key={`${open ? "open" : "closed"}-${initialCategoryValue ?? "default"}`}
						initialCategoryValue={initialCategoryValue}
					/>
				) : (
					<JoinGameForm />
				)}
			</div>
		</Modal>
	);
}
