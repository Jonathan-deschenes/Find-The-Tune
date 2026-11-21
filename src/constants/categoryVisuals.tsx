import type { ComponentType } from "react";
import {
	IconFilm,
	IconGamepad,
	IconGlobe,
	IconGuitar,
	IconSparkle,
	IconSun,
	IconTree,
} from "../components/icons/CategoryIcons";

export interface categoryVisualProps {
	Icon: ComponentType;
	/** One-line French pitch shown under the type name. */
	description: string;
	/** Tailwind gradient used by selected cards and accent surfaces. */
	gradient: string;
	/** Soft icon container, kept high-contrast. */
	iconClass: string;
}

// Keyed by Spotify playlist id: labels may be reworded, ids don't.
export const CATEGORY_VISUALS: Record<string, categoryVisualProps> = {
	"5uTIjINVLkamPugISdx3Rg": {
		Icon: IconSun,
		description: "Les tubes qui sentent le soleil et les vacances.",
		gradient: "from-sun via-orange to-coral",
		iconClass: "bg-sun/30 text-orange",
	},
	"3tRlJUnhjHmNMTQM5dIV1b": {
		Icon: IconGlobe,
		description: "La chanson francophone d'hier et d'aujourd'hui.",
		gradient: "from-coral via-pink to-orange",
		iconClass: "bg-coral/12 text-coral-deep",
	},
	"4PaAYhJOgMIdWKkAKx3KBU": {
		Icon: IconGuitar,
		description: "Riffs cultes, classiques et gros sons de guitare.",
		gradient: "from-ink via-coral-deep to-orange",
		iconClass: "bg-ink/10 text-ink",
	},
	"4hS4xpg6lzOrKqA3kAbGdW": {
		Icon: IconGamepad,
		description: "Devine de quel jeu vidéo vient cette musique.",
		gradient: "from-pink via-coral to-orange",
		iconClass: "bg-pink/22 text-ink",
	},
	"4OU4FTKX6U5rlPy7qNiaDg": {
		Icon: IconFilm,
		description: "Les bandes originales de films et de séries.",
		gradient: "from-orange via-sun to-pink",
		iconClass: "bg-orange/18 text-coral-deep",
	},
	"30Cg0Hd6oNIO4mTxN1RECG": {
		Icon: IconTree,
		description: "Marrons chauds, guirlandes et chansons de Noël.",
		gradient: "from-coral-deep via-coral to-sun",
		iconClass: "bg-coral/14 text-coral-deep",
	},
};

const FALLBACK_VISUAL: categoryVisualProps = {
	Icon: IconSparkle,
	description: "Une sélection de morceaux à deviner entre amis.",
	gradient: "from-orange via-pink to-sun",
	iconClass: "bg-orange/18 text-coral-deep",
};

export function getCategoryVisual(categoryValue?: string) {
	return (categoryValue && CATEGORY_VISUALS[categoryValue]) || FALLBACK_VISUAL;
}
