import { StorageKeys, StorageUtility } from "../hooks/useStorage";

export type Theme = "light" | "dark";

const LEGACY_THEME_STORAGE_KEY = "find-the-tune-theme";

export const THEME_COLORS: Record<Theme, string> = {
	light: "#fff8f2",
	dark: "#141012",
};

export function isTheme(value: unknown): value is Theme {
	return value === "light" || value === "dark";
}

export function getStoredTheme(): Theme | null {
	const stored = StorageUtility.getItem<Theme>(StorageKeys.THEME);
	if (isTheme(stored)) return stored;

	// One-time migration from the raw key used before StorageUtility.
	try {
		const legacy = localStorage.getItem(LEGACY_THEME_STORAGE_KEY);
		if (isTheme(legacy)) {
			persistTheme(legacy);
			localStorage.removeItem(LEGACY_THEME_STORAGE_KEY);
			return legacy;
		}
	} catch {
		/* localStorage unavailable */
	}

	return null;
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
	StorageUtility.setItem(StorageKeys.THEME, theme);
}

export function hasCompletedPersonalization(): boolean {
	return (
		StorageUtility.getItem<boolean>(
			StorageKeys.HAS_COMPLETED_PERSONALIZATION,
		) === true
	);
}

export function markPersonalizationComplete(): void {
	StorageUtility.setItem(StorageKeys.HAS_COMPLETED_PERSONALIZATION, true);
}
