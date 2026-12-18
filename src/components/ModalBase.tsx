import { useId, type ReactNode } from "react";
import Modal, { ModalCloseButton } from "./Modal";
import { IconArrowLeft } from "./icons/FormIcons";

interface ModalBaseProps {
	open: boolean;
	onClose: () => void;
	onBack?: () => void;
	title: string;
	description?: string;
	eyebrow?: string;
	size?: "md" | "lg";
	dismissible?: boolean;
	children: ReactNode;
}

const preventClose = () => {};

function ModalBackButton({ onBack }: { onBack: () => void }) {
	return (
		<button
			type='button'
			onClick={onBack}
			aria-label='Retour'
			className='inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-ink/10 bg-cream/70 text-ink-soft transition-colors hover:border-coral/40 hover:bg-blush hover:text-ink'
		>
			<IconArrowLeft />
		</button>
	);
}

const ModalBase = ({
	open,
	onClose,
	onBack,
	title,
	description,
	eyebrow,
	size = "lg",
	dismissible = true,
	children,
}: ModalBaseProps) => {
	const titleId = useId();

	return (
		<Modal
			open={open}
			onClose={dismissible ? onClose : preventClose}
			labelledBy={titleId}
			size={size}
		>
			<div className='flex shrink-0 items-start justify-between gap-3 p-4 pb-0 sm:gap-4 sm:p-8 sm:pb-0'>
				<div className='min-w-0'>
					{(onBack || eyebrow) && (
						<div className='mb-2 flex items-center gap-2 sm:mb-3'>
							{onBack && <ModalBackButton onBack={onBack} />}
							{eyebrow && (
								<span className='inline-flex w-fit items-center gap-2 rounded-full border border-coral/20 bg-blush/70 px-3 py-1 text-[0.7rem] font-semibold tracking-[0.08em] text-coral-deep uppercase sm:px-3.5 sm:py-1.5 sm:text-[0.74rem]'>
									<span className='h-1.5 w-1.5 rounded-full brand-gradient' />
									{eyebrow}
								</span>
							)}
						</div>
					)}
					<h1
						id={titleId}
						className='font-display text-[clamp(1.3rem,4vw,1.9rem)] font-bold tracking-[-0.02em] text-ink'
					>
						{title}
					</h1>
					{description && (
						<p className='mt-1 text-[0.82rem] leading-[1.45] text-ink-soft sm:text-[0.86rem]'>
							{description}
						</p>
					)}
				</div>

				{dismissible && <ModalCloseButton onClose={onClose} />}
			</div>

			<div className='flex min-h-0 flex-1 flex-col overflow-y-auto p-4 pt-4 sm:p-8 sm:pt-5'>
				{children}
			</div>
		</Modal>
	);
};

export default ModalBase;
