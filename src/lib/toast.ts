import Toastify from "toastify-js";
import "toastify-js/src/toastify.css";

type ToastVariant = "join" | "leave" | "closed" | "error";

const VARIANT_BACKGROUND: Record<ToastVariant, string> = {
	join: "linear-gradient(135deg, #ff914d, #ff5757)",
	leave: "linear-gradient(135deg, #ff7ab3, #ff5757)",
	closed: "linear-gradient(135deg, #ff3833, #ff914d)",
	error: "linear-gradient(135deg, #d93030, #ff7a4d)",
};

export function showToast(text: string, variant: ToastVariant = "leave") {
	Toastify({
		text,
		duration: 3500,
		close: true,
		gravity: "top",
		position: "right",
		stopOnFocus: true,
		style: {
			background: VARIANT_BACKGROUND[variant],
			borderRadius: "12px",
			fontFamily: "Inter, system-ui, sans-serif",
			fontSize: "0.9rem",
			boxShadow: "0 10px 28px -8px rgba(0, 0, 0, 0.45)",
		},
	}).showToast();
}
