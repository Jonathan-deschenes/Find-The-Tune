import type { ButtonHTMLAttributes, ReactNode } from "react";

const base =
	"inline-flex items-center justify-center gap-2.5 rounded-2xl border border-transparent px-6 py-3.5 text-[0.95rem] font-semibold whitespace-nowrap transition duration-200 ease-out active:translate-y-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-coral disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0";

const primary =
	"brand-gradient text-white shadow-[0_12px_30px_-10px_rgba(255,56,51,0.65)] hover:-translate-y-0.5 hover:shadow-[0_16px_34px_-9px_rgba(255,56,51,0.72)]";

const secondary =
	"border-ink/10 bg-surface/85 text-ink shadow-[0_8px_22px_-16px_rgba(43,21,24,0.35)] hover:-translate-y-0.5 hover:border-coral/45 hover:bg-surface";

export function PrimaryButton({
	className = "",
	...props
}: ButtonHTMLAttributes<HTMLButtonElement>) {
	return <button className={`${base} ${primary} ${className}`} {...props} />;
}

export function SecondaryButton({
	className = "",
	...props
}: ButtonHTMLAttributes<HTMLButtonElement>) {
	return <button className={`${base} ${secondary} ${className}`} {...props} />;
}

interface IconButtonProps extends Omit<
	ButtonHTMLAttributes<HTMLButtonElement>,
	"children"
> {
	/** Serves as both the accessible name and the tooltip. */
	label: string;
	icon: ReactNode;
}

/** Square, icon-only secondary button — the footer's control cluster. */
export function IconButton({
	label,
	icon,
	className = "",
	...props
}: IconButtonProps) {
	return (
		<button
			type='button'
			aria-label={label}
			title={label}
			className={`${base} ${secondary} p-2.5! ${className}`}
			{...props}
		>
			{icon}
		</button>
	);
}
