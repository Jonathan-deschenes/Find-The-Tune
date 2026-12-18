import Modal from "./Modal";
import { PrimaryButton } from "./Button";
import { useTheme } from "../hooks/useTheme";
import type { Theme } from "../lib/theme";

interface PersonalizationModalProps {
	open: boolean;
	/** Forced choice: the modal cannot be dismissed until this is called. */
	onConfirm: () => void;
}

const THEME_OPTIONS: { id: Theme; label: string }[] = [
	{ id: "light", label: "Mode clair" },
	{ id: "dark", label: "Mode sombre" },
];

const preventClose = () => {};

function ThemePreview({ theme }: { theme: Theme }) {
	const dark = theme === "dark";

	return (
		<div
			className={`overflow-hidden rounded-xl border p-3 ${
				dark
					? "border-white/10 bg-[#141012]"
					: "border-ink/10 bg-[#fff8f2]"
			}`}
		>
			<div
				className={`h-2 w-3/4 rounded-full ${
					dark ? "bg-white/30" : "bg-ink/15"
				}`}
			/>
			<div
				className={`mt-1.5 h-2 w-1/2 rounded-full ${
					dark ? "bg-white/20" : "bg-ink/10"
				}`}
			/>
			<div
				className={`mt-4 h-9 w-full rounded-lg ${
					dark ? "bg-white/20" : "bg-ink/15"
				}`}
			/>
		</div>
	);
}

export default function PersonalizationModal({
	open,
	onConfirm,
}: PersonalizationModalProps) {
	const { theme, setTheme } = useTheme();

	return (
		<Modal
			open={open}
			onClose={preventClose}
			labelledBy='personalization-modal-title'
			size='md'
		>
			<div className='flex min-h-0 flex-1 flex-col p-4 sm:p-8'>
				<h1
					id='personalization-modal-title'
					className='font-display text-lg font-bold text-ink sm:text-xl'
				>
					Personnalisation
				</h1>

				<div
					aria-hidden='true'
					className='mt-3 h-1.5 w-2/3 rounded-full bg-ink/10'
				/>

				<div className='mt-5 grid grid-cols-2 gap-3 sm:mt-6 sm:gap-4'>
					{THEME_OPTIONS.map((option) => {
						const active = theme === option.id;

						return (
							<button
								key={option.id}
								type='button'
								onClick={() => setTheme(option.id)}
								aria-pressed={active}
								className={`group rounded-2xl border p-2.5 text-center transition-all duration-200 sm:p-3 ${
									active
										? "border-coral/60 bg-blush/50 ring-2 ring-coral/30"
										: "border-ink/10 bg-surface/70 hover:border-coral/35 hover:bg-surface"
								}`}
							>
								<ThemePreview theme={option.id} />
								<span className='mt-2 block text-[0.82rem] font-semibold text-ink sm:mt-3 sm:text-[0.9rem]'>
									{option.label}
								</span>
							</button>
						);
					})}
				</div>

				<PrimaryButton
					type='button'
					onClick={onConfirm}
					className='mt-5 w-full sm:mt-6'
				>
					Continuer
				</PrimaryButton>
			</div>
		</Modal>
	);
}
