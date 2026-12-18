import type { ComponentType } from "react";
import PlayOptions from "../components/PlayOptions";
import JoinOptions from "../components/JoinOptions";
import CreateGameForm from "../components/CreateGameForm";
import SearchLobbyContent from "../components/SearchLobbyContent";
import OTPCodeContent from "../components/OTPCodeContent";
import PersonalizationContent from "../components/PersonalizationContent";
import RulesContent from "../components/RulesContent";

export type ModalContentProps = {
	onSubmit?: () => void;
};

export type ModalKey =
	| "play"
	| "create"
	| "join"
	| "OTP"
	| "search"
	| "personnalization"
	| "rules";

export const MODALS: Record<
	ModalKey,
	{
		title: string;
		desc: string;
		eyebrow?: string;
		size?: "md" | "lg";
		dismissible?: boolean;
		back?: ModalKey;
		content: ComponentType<ModalContentProps>;
	}
> = {
	play: {
		title: "Commencer",
		eyebrow: "Jouer",
		desc: "Créer une partie avec votre ambiance et vos règles. Invitez vos amis pour rejoindre, ou simplement rejoignez une partie!",
		content: PlayOptions,
	},
	create: {
		title: "Créer une partie",
		eyebrow: "Jouer",
		desc: "Choisis ton ambiance, invite tes amis et lance la première manche.",
		back: "play",
		content: CreateGameForm,
	},
	join: {
		title: "Rejoindre une partie",
		eyebrow: "Jouer",
		desc: "Choisis comment tu veux rejoindre une partie.",
		back: "play",
		content: JoinOptions,
	},
	OTP: {
		title: "Rejoindre avec un code",
		eyebrow: "Jouer",
		desc: "Entre le code d'invitation fourni par l'hôte.",
		back: "join",
		content: OTPCodeContent,
	},
	search: {
		title: "Rechercher un lobby",
		eyebrow: "Jouer",
		desc: "",
		back: "join",
		content: SearchLobbyContent,
	},
	personnalization: {
		title: "Personnalisation de votre expérience",
		desc: "Personnaliser votre application selon vos préférences, choisissez entre un mode sombre ou clair.",
		size: "md",
		dismissible: false,
		content: PersonalizationContent,
	},
	rules: {
		title: "Comment jouer",
		eyebrow: "Tutoriel",
		desc: "Find The Tune est un blind test musical. Écoute l'extrait, devine ce que l'hôte te demande et marque un maximum de points avant la fin du chrono.",
		size: "lg",
		content: RulesContent,
	},
};
