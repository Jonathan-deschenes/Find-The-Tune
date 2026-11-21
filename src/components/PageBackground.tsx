import type { ReactNode } from "react";

export default function PageBackground({ children }: { children: ReactNode }) {
	return (
		<div className="relative flex h-dvh flex-col overflow-hidden bg-cream">
			<div
				aria-hidden="true"
				className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(circle_at_12%_-5%,rgba(255,87,87,0.22),transparent_42%),radial-gradient(circle_at_88%_8%,rgba(255,222,89,0.28),transparent_38%),radial-gradient(circle_at_50%_110%,rgba(255,122,179,0.18),transparent_48%)]"
			/>
			<div
				aria-hidden="true"
				className="pointer-events-none absolute -top-32 -left-24 z-0 h-104 w-104 animate-drift-a rounded-full bg-coral/22 blur-[90px] motion-reduce:animate-none"
			/>
			<div
				aria-hidden="true"
				className="pointer-events-none absolute -right-24 -bottom-36 z-0 h-104 w-104 animate-drift-b rounded-full bg-orange/22 blur-[90px] motion-reduce:animate-none"
			/>
			<div
				aria-hidden="true"
				className="pointer-events-none absolute top-[38%] left-[58%] z-0 h-72 w-72 animate-drift-a-rev rounded-full bg-pink/16 blur-[90px] motion-reduce:animate-none"
			/>
			<div
				aria-hidden="true"
				className="pointer-events-none absolute inset-0 z-0 opacity-50 [background-image:radial-gradient(rgba(43,21,24,0.055)_1px,transparent_1px)] [background-size:20px_20px] dark:opacity-30 dark:[background-image:radial-gradient(rgba(255,247,242,0.10)_1px,transparent_1px)]"
			/>
			{children}
		</div>
	);
}
