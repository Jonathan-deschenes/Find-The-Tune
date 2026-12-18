import { createContext, useContext } from "react";
import type { ModalKey } from "../constants/modals";

export interface ModalContextValue {
	activeModal: ModalKey | null;
	openModal: (key: ModalKey) => void;
	closeModal: () => void;
}

export const ModalContext = createContext<ModalContextValue | null>(null);

export function useModal(): ModalContextValue {
	const context = useContext(ModalContext);
	if (!context) {
		throw new Error("useModal must be used within a ModalProvider");
	}
	return context;
}
