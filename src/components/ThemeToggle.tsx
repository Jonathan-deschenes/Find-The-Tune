import { useTheme } from "../hooks/useTheme";
import { IconButton } from "./Button";
import { IconMoon, IconSun } from "./icons/ThemeIcons";

export default function ThemeToggle() {
	const { theme, toggleTheme } = useTheme();
	const isDark = theme === "dark";

	return (
		<IconButton
			label={isDark ? "Passer au thème clair" : "Passer au thème sombre"}
			icon={isDark ? <IconSun /> : <IconMoon />}
			aria-pressed={isDark}
			onClick={toggleTheme}
		/>
	);
}
