interface LogoProps {
	/** `light` is the vivid logo on white; `dark` is the pale logo on coral. */
	variant?: "light" | "dark";
	size?: "sm" | "md" | "lg" | "xl";
	className?: string;
}

// The source PNGs are square with generous padding. A 1.46:1 frame plus
// object-cover trims that whitespace so the wordmark stays legible at small
// sizes. The baked-in background becomes an intentional rounded brand tile.
const LOGO_SRC = {
	light: "/logos/dark-logo.png",
	dark: "/logos/light-logo.png",
} as const;

const TILE_CLASS = {
	light: "bg-white shadow-[0_14px_34px_-18px_rgba(43,21,24,0.45)] ring-1 ring-ink/10",
	dark: "bg-coral shadow-[0_18px_38px_-18px_rgba(255,56,51,0.65)] ring-1 ring-coral-deep/30",
} as const;

const SIZE_CLASS = {
	sm: "w-28",
	md: "w-40",
	lg: "w-56",
	xl: "w-[min(19rem,74vw)]",
} as const;

export default function Logo({
	variant = "light",
	size = "md",
	className = "",
}: LogoProps) {
	return (
		<span
			className={`inline-flex aspect-[1.46/1] shrink-0 items-center justify-center overflow-hidden rounded-2xl ${TILE_CLASS[variant]} ${SIZE_CLASS[size]} ${className}`}
		>
			<img
				src={LOGO_SRC[variant]}
				alt="Find The Tune"
				className="h-full w-full object-cover"
				loading={size === "sm" ? "eager" : "lazy"}
			/>
		</span>
	);
}
