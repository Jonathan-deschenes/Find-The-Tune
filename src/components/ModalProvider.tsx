import { useCallback, useMemo, useState, type ReactNode } from "react";
import ModalBase from "./ModalBase";
import { MODALS, type ModalKey } from "../constants/modals";
import { ModalContext } from "../hooks/modalContext";

const preventClose = () => {};

export default function ModalProvider({ children }: { children: ReactNode }) {
	const [activeModal, setActiveModal] = useState<ModalKey | null>(null);
	const [renderedModal, setRenderedModal] = useState<ModalKey | null>(null);

	const openModal = useCallback((key: ModalKey) => {
		setRenderedModal(key);
		setActiveModal(key);
	}, []);

	const closeModal = useCallback(() => {
		setActiveModal(null);
	}, []);

	const config = renderedModal ? MODALS[renderedModal] : null;
	const Content = config?.content;
	const dismissible = config?.dismissible !== false;
	const back = config?.back;

	const contextValue = useMemo(
		() => ({ activeModal, openModal, closeModal }),
		[activeModal, openModal, closeModal],
	);

	return (
		<ModalContext.Provider value={contextValue}>
			{children}
			<ModalBase
				open={activeModal !== null}
				onClose={dismissible ? closeModal : preventClose}
				onBack={back ? () => openModal(back) : undefined}
				title={config?.title ?? ""}
				description={config?.desc}
				eyebrow={config?.eyebrow}
				size={config?.size}
				dismissible={dismissible}
			>
				{Content ? <Content key={renderedModal} onSubmit={closeModal} /> : null}
			</ModalBase>
		</ModalContext.Provider>
	);
}
