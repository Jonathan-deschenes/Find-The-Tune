import { useEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { IconClose } from "./icons/GameIcons";

type ModalPhase = "closed" | "opening" | "open" | "closing";

/** The round "×" every modal puts in its top-right corner. */
export function ModalCloseButton({ onClose }: { onClose: () => void }) {
	return (
		<button
			type='button'
			onClick={onClose}
			aria-label='Fermer'
			className='inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-ink/10 bg-cream/70 text-ink-soft transition-colors hover:border-coral/40 hover:bg-blush hover:text-ink'
		>
			<IconClose />
		</button>
	);
}

interface ModalHeaderProps {
	/** Must match the `labelledBy` given to the surrounding `Modal`. */
	id: string;
	title: ReactNode;
	onClose: () => void;
}

/** Title row + close button. Pair with `ModalBody` for the scrolling content. */
export function ModalHeader({ id, title, onClose }: ModalHeaderProps) {
	return (
		<div className='flex shrink-0 items-center justify-between gap-4 p-5 pb-3 sm:p-6 sm:pb-4'>
			<h2 id={id} className='font-display text-lg font-bold text-ink sm:text-xl'>
				{title}
			</h2>
			<ModalCloseButton onClose={onClose} />
		</div>
	);
}

export function ModalBody({ children }: { children: ReactNode }) {
	return (
		<div className='min-h-0 flex-1 overflow-y-auto px-5 pb-6 sm:px-6'>
			{children}
		</div>
	);
}

interface ModalProps {
	open: boolean;
	onClose: () => void;
	labelledBy: string;
	size?: "md" | "lg";
	children: ReactNode;
}

const sizeClasses: Record<NonNullable<ModalProps["size"]>, string> = {
	md: "sm:max-w-[580px]",
	lg: "sm:max-w-[760px]",
};

const CLOSE_ANIMATION_MS = 180;

export default function Modal({
	open,
	onClose,
	labelledBy,
	size = "md",
	children,
}: ModalProps) {
	const [phase, setPhase] = useState<ModalPhase>(() =>
		open ? "opening" : "closed",
	);
	const [prevOpen, setPrevOpen] = useState(open);
	const panelRef = useRef<HTMLDivElement>(null);
	const previouslyFocused = useRef<HTMLElement | null>(null);

	// Adjust phase synchronously during render when `open` changes, rather
	// than in an effect, so there's no extra intermediate commit.
	if (open !== prevOpen) {
		setPrevOpen(open);
		setPhase(open ? "opening" : "closing");
	}

	// advance "opening" -> "open" a frame after mount, to let the enter transition play
	useEffect(() => {
		if (phase !== "opening") return;
		const frame = requestAnimationFrame(() => setPhase("open"));
		return () => cancelAnimationFrame(frame);
	}, [phase]);

	// advance "closing" -> "closed" (unmount) once the exit transition finishes
	useEffect(() => {
		if (phase !== "closing") return;
		const timeout = setTimeout(() => setPhase("closed"), CLOSE_ANIMATION_MS);
		return () => clearTimeout(timeout);
	}, [phase]);

	// focus management + escape-to-close + scroll lock, only while mounted
	useEffect(() => {
		if (phase === "closed") return;

		previouslyFocused.current = document.activeElement as HTMLElement | null;

		const focusable = panelRef.current?.querySelector<HTMLElement>(
			"input, button, select, textarea, [href], [tabindex]",
		);
		focusable?.focus();

		const previousOverflow = document.body.style.overflow;
		document.body.style.overflow = "hidden";

		const handleKeyDown = (event: KeyboardEvent) => {
			if (event.key === "Escape") onClose();
		};
		document.addEventListener("keydown", handleKeyDown);

		return () => {
			document.body.style.overflow = previousOverflow;
			document.removeEventListener("keydown", handleKeyDown);
			previouslyFocused.current?.focus?.();
		};
	}, [phase, onClose]);

	if (phase === "closed") return null;

	const modalRoot = document.getElementById("modal-root");
	if (!modalRoot) return null;

	const visible = phase === "open";

	return createPortal(
		<div
			className='fixed inset-0 z-50 flex items-end justify-center bg-black/55 p-0 backdrop-blur-sm transition-opacity duration-180 ease-out sm:items-center sm:p-4'
			style={{ opacity: visible ? 1 : 0 }}
			onClick={(event) => {
				if (event.target === event.currentTarget) onClose();
			}}
		>
			<div
				ref={panelRef}
				role='dialog'
				aria-modal='true'
				aria-labelledby={labelledBy}
				tabIndex={-1}
				className={`flex max-h-[92dvh] w-full ${sizeClasses[size]} flex-col overflow-hidden rounded-t-[2rem] border border-ink/10 bg-linear-to-b from-surface to-cream shadow-[0_30px_70px_-24px_rgba(43,21,24,0.5)] backdrop-blur-[18px] transition-all duration-180 ease-out sm:max-h-[min(740px,90dvh)] sm:rounded-[2rem]`}
				style={{
					opacity: visible ? 1 : 0,
					transform: visible ? "translateY(0) scale(1)" : "translateY(18px) scale(0.98)",
				}}
			>
				<div
					aria-hidden='true'
					className='mx-auto mt-2 h-1.5 w-12 shrink-0 rounded-full bg-ink/15 sm:hidden'
				/>
				{children}
			</div>
		</div>,
		modalRoot,
	);
}
