import { useEffect, useState } from "react";
import {
	THEME_STORAGE_KEY,
	applyTheme,
	getInitialTheme,
	getSystemTheme,
	isTheme,
	persistTheme,
	type Theme,
} from "../lib/theme";

export function useTheme() {
	const [theme, setTheme] = useState<Theme>(getInitialTheme);

	useEffect(() => {
		applyTheme(theme);
	}, [theme]);

	// Keep tabs in sync when the theme changes elsewhere.
	useEffect(() => {
		function handleStorage(event: StorageEvent) {
			if (event.key !== THEME_STORAGE_KEY) return;

			const next = isTheme(event.newValue)
				? event.newValue
				: getSystemTheme();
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
