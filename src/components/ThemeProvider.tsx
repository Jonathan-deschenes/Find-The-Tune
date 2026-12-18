import { useEffect, useState, type ReactNode } from "react";
import {
	applyTheme,
	getInitialTheme,
	getStoredTheme,
	getSystemTheme,
	persistTheme,
	type Theme,
} from "../lib/theme";
import { ThemeContext } from "../hooks/themeContext";
import { StorageKeys } from "../hooks/useStorage";

export default function ThemeProvider({ children }: { children: ReactNode }) {
	const [theme, setThemeState] = useState<Theme>(getInitialTheme);

	useEffect(() => {
		applyTheme(theme);
	}, [theme]);

	// Keep tabs in sync when the theme changes elsewhere.
	useEffect(() => {
		function handleStorage(event: StorageEvent) {
			if (event.key !== StorageKeys.THEME) return;

			const next = getStoredTheme() ?? getSystemTheme();
			applyTheme(next);
			setThemeState(next);
		}

		window.addEventListener("storage", handleStorage);
		return () => window.removeEventListener("storage", handleStorage);
	}, []);

	function setTheme(next: Theme) {
		applyTheme(next);
		persistTheme(next);
		setThemeState(next);
	}

	function toggleTheme() {
		setTheme(theme === "dark" ? "light" : "dark");
	}

	return (
		<ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
			{children}
		</ThemeContext.Provider>
	);
}
