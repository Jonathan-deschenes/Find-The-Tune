import { useEffect, useState } from "react";
import {
	applyTheme,
	getInitialTheme,
	getStoredTheme,
	getSystemTheme,
	persistTheme,
	type Theme,
} from "../lib/theme";
import { StorageKeys } from "./useStorage";

export function useTheme() {
	const [theme, setTheme] = useState<Theme>(getInitialTheme);

	useEffect(() => {
		applyTheme(theme);
	}, [theme]);

	// Keep tabs in sync when the theme changes elsewhere.
	useEffect(() => {
		function handleStorage(event: StorageEvent) {
			if (event.key !== StorageKeys.THEME) return;

			const next = getStoredTheme() ?? getSystemTheme();
			applyTheme(next);
			setTheme(next);
		}

		window.addEventListener("storage", handleStorage);
		return () => window.removeEventListener("storage", handleStorage);
	}, []);

	function toggleTheme() {
		const next: Theme = theme === "dark" ? "light" : "dark";
		applyTheme(next);
		persistTheme(next);
		setTheme(next);
	}

	return { theme, toggleTheme };
}
