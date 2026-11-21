import { useState } from "react";
import { Link } from "react-router-dom";
import Logo from "./Logo";
import RulesModal from "./RulesModal";
import ThemeToggle from "./ThemeToggle";
import { SecondaryButton } from "./Button";
import { IconHelp } from "./icons/GameIcons";

export default function TopBar() {
	const [rulesOpen, setRulesOpen] = useState(false);

	return (
		<>
			<header className='relative z-20 flex shrink-0 items-center justify-between gap-3 px-4 py-3 sm:px-8 sm:py-4 lg:px-12'>
				<Link
					to='/'
					className='flex items-center text-inherit no-underline'
					aria-label='Find The Tune — accueil'
				>
					<Logo size='sm' />
				</Link>

				<div className='flex items-center gap-2'>
					<ThemeToggle />

					<SecondaryButton
						type='button'
						onClick={() => setRulesOpen(true)}
						className='px-3.5! py-2.5! text-[0.82rem] sm:px-4! sm:text-[0.85rem]'
					>
						<IconHelp />
						<span className='hidden min-[380px]:inline'>Comment jouer</span>
						<span className='min-[380px]:hidden'>Règles</span>
					</SecondaryButton>
				</div>
			</header>

			<RulesModal open={rulesOpen} onClose={() => setRulesOpen(false)} />
		</>
	);
}
