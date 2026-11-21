export type Theme = "light" | "dark";

export const THEME_STORAGE_KEY = "find-the-tune-theme";

export const THEME_COLORS: Record<Theme, string> = {
	light: "#fff8f2",
	dark: "#141012",
};

export function isTheme(value: unknown): value is Theme {
	return value === "light" || value === "dark";
}

export function getStoredTheme(): Theme | null {
	try {
		const stored = localStorage.getItem(THEME_STORAGE_KEY);
		return isTheme(stored) ? stored : null;
	} catch {
		return null;
	}
}

export function getSystemTheme(): Theme {
	if (typeof window === "undefined" || !window.matchMedia) return "light";
	return window.matchMedia("(prefers-color-scheme: dark)").matches
		? "dark"
		: "light";
}

export function getInitialTheme(): Theme {
	const stored = getStoredTheme();
	if (stored) return stored;

	if (
		typeof document !== "undefined" &&
		document.documentElement.classList.contains("dark")
	) {
		return "dark";
	}

	return getSystemTheme();
}

export function applyTheme(theme: Theme): void {
	if (typeof document === "undefined") return;

	const root = document.documentElement;
	root.classList.toggle("dark", theme === "dark");
	root.style.colorScheme = theme;
	root.dataset.theme = theme;
	document
		.querySelector('meta[name="theme-color"]')
		?.setAttribute("content", THEME_COLORS[theme]);
}

export function persistTheme(theme: Theme): void {
	try {
		localStorage.setItem(THEME_STORAGE_KEY, theme);
	} catch {
		/* localStorage unavailable */
	}
}
