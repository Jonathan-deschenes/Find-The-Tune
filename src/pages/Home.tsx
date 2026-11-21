import { useState } from "react";
import { useNavigate } from "react-router-dom";
import PageBackground from "../components/PageBackground";
import TopBar from "../components/TopBar";
import Logo from "../components/Logo";
import HowToPlay from "../components/HowToPlay";
import { PrimaryButton, SecondaryButton } from "../components/Button";
import { IconArrowRight, IconPlus } from "../components/icons/FormIcons";
import { IconMusic } from "../components/icons/GameIcons";
import PlayModal, { type PlayModalTab } from "../components/PlayModal";
import { musicStyle } from "../constants/createGameOptions";
import { getCategoryVisual } from "../constants/categoryVisuals";

interface HomeProps {
	initialTab?: PlayModalTab;
}

export default function Home({ initialTab }: HomeProps) {
	const navigate = useNavigate();
	const [tab, setTab] = useState<PlayModalTab>(initialTab ?? "create");
	const [open, setOpen] = useState(!!initialTab);
	const [initialCategoryValue, setInitialCategoryValue] = useState<
		string | null
	>(null);

	const openModal = (nextTab: PlayModalTab, categoryValue?: string) => {
		setTab(nextTab);
		setInitialCategoryValue(categoryValue ?? null);
		setOpen(true);
	};

	const closeModal = () => {
		setOpen(false);
		if (initialTab) navigate("/", { replace: true });
	};

	return (
		<PageBackground>
			<TopBar />

			<div className='relative z-10 min-h-0 flex-1 overflow-y-auto scrollbar-hidden'>
				<main className='mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 py-5 sm:gap-14 sm:px-8 sm:py-8 lg:px-10 lg:py-10'>
					<section className='grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12'>
						<div className='flex flex-col items-center text-center lg:items-start lg:text-left'>
							<span className='mb-4 inline-flex items-center gap-2 rounded-full border border-coral/20 bg-surface/75 px-3.5 py-1.5 text-[0.72rem] font-semibold uppercase tracking-[0.12em] text-coral-deep shadow-sm sm:text-[0.76rem]'>
								<span className='h-1.5 w-1.5 rounded-full brand-gradient' />
								Blind test musical
							</span>

							<h1 className='font-display text-[clamp(2.35rem,8vw,4.2rem)] font-extrabold leading-[0.98] tracking-[-0.035em] text-ink'>
								Devine la chanson.
								<br />
								<span className='brand-text'>Vole la vedette.</span>
							</h1>

							<p className='mt-4 max-w-xl text-[0.98rem] leading-[1.65] text-ink-soft sm:mt-5 sm:text-[1.08rem]'>
								Find The Tune est le blind test entre amis où chacun écoute le
								même extrait, tape sa réponse et grimpe au classement. Pas
								d'installation, pas de compte : un code suffit.
							</p>

							<div className='mt-6 flex w-full flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:justify-center lg:justify-start'>
								<PrimaryButton
									className='w-full sm:w-auto'
									onClick={() => openModal("create")}
								>
									<IconPlus />
									Créer une partie
								</PrimaryButton>
								<SecondaryButton
									className='w-full sm:w-auto'
									onClick={() => openModal("join")}
								>
									<IconArrowRight />
									Rejoindre une partie
								</SecondaryButton>
							</div>

							<p className='mt-4 flex items-center justify-center gap-2 text-[0.78rem] text-ink-soft lg:justify-start'>
								<span className='flex h-6 w-6 items-center justify-center rounded-full bg-blush text-coral-deep [&_svg]:h-4 [&_svg]:w-4'>
									<IconMusic />
								</span>
								Un code à partager · aucun compte requis
							</p>
						</div>

						<div className='relative flex items-center justify-center py-3 sm:py-5'>
							<div
								aria-hidden='true'
								className='absolute h-[82%] w-[82%] rounded-full bg-[repeating-radial-gradient(circle_at_50%_50%,rgba(43,21,24,0.09)_0,rgba(43,21,24,0.09)_2px,transparent_2px,transparent_7px)] opacity-60 dark:bg-[repeating-radial-gradient(circle_at_50%_50%,rgba(255,247,242,0.10)_0,rgba(255,247,242,0.10)_2px,transparent_2px,transparent_7px)] dark:opacity-50'
							/>
							<div
								aria-hidden='true'
								className='absolute -top-2 right-[8%] h-14 w-14 rounded-2xl bg-sun/80 shadow-[0_14px_30px_-16px_rgba(255,145,77,0.8)] sm:h-16 sm:w-16'
							/>
							<div
								aria-hidden='true'
								className='absolute bottom-2 left-[6%] h-12 w-12 rounded-full bg-pink/70 sm:h-14 sm:w-14'
							/>

							<div className='relative z-10 animate-float motion-reduce:animate-none'>
								<Logo
									variant='dark'
									size='xl'
									className='rotate-[-2deg] rounded-[2rem]'
								/>
							</div>

							<div className='absolute right-0 bottom-[6%] z-20 rounded-2xl border border-ink/8 bg-surface/90 px-3 py-2 text-left shadow-[0_14px_30px_-16px_rgba(43,21,24,0.45)] backdrop-blur sm:right-[2%]'>
								<p className='text-[0.65rem] font-semibold uppercase tracking-[0.08em] text-ink-soft'>
									Manche 3 / 10
								</p>
								<p className='font-display text-sm font-bold text-ink'>
									30 secondes pour deviner
								</p>
							</div>
						</div>
					</section>

					<section>
						<div className='mb-4 flex flex-col gap-1 sm:mb-5 sm:flex-row sm:items-end sm:justify-between'>
							<div>
								<p className='text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-coral-deep'>
									Types de partie
								</p>
								<h2 className='mt-1 font-display text-2xl font-bold tracking-[-0.02em] text-ink sm:text-3xl'>
									Choisis ton ambiance
								</h2>
							</div>
							<p className='max-w-md text-[0.85rem] leading-[1.5] text-ink-soft sm:text-right'>
								Noël, jeux vidéo, rock ou tubes de l'été : chaque playlist
								change les morceaux et l'ambiance.
							</p>
						</div>

						<div className='grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3 lg:grid-cols-6'>
							{musicStyle.map((category) => {
								const visual = getCategoryVisual(category.value);
								const Icon = visual.Icon;

								return (
									<button
										key={category.value}
										type='button'
										onClick={() => openModal("create", category.value)}
										aria-label={`Créer une partie ${category.label}`}
										className='group flex min-h-[6.5rem] flex-col items-start gap-2 rounded-2xl border border-ink/8 bg-surface/70 p-3 text-left shadow-[0_10px_26px_-20px_rgba(43,21,24,0.4)] transition duration-200 hover:-translate-y-1 hover:border-coral/35 hover:bg-surface hover:shadow-[0_16px_32px_-18px_rgba(255,56,51,0.45)]'
									>
										<span
											className={`flex h-9 w-9 items-center justify-center rounded-xl ${visual.iconClass}`}
										>
											<Icon />
										</span>
										<span className='text-[0.82rem] font-semibold leading-tight text-ink sm:text-[0.86rem]'>
											{category.label}
										</span>
										<span className='mt-auto text-[0.68rem] font-semibold text-coral-deep transition-opacity sm:opacity-0 sm:group-hover:opacity-100'>
											Créer une partie →
										</span>
									</button>
								);
							})}
						</div>
					</section>

					<section>
						<div className='mb-4 text-center sm:mb-6'>
							<p className='text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-coral-deep'>
								Règles express
							</p>
							<h2 className='mt-1 font-display text-2xl font-bold tracking-[-0.02em] text-ink sm:text-3xl'>
								Comment ça marche ?
							</h2>
							<p className='mx-auto mt-1 max-w-xl text-[0.88rem] leading-[1.55] text-ink-soft'>
								Une manche, un extrait, une réponse. On t'explique tout en
								quatre étapes.
							</p>
						</div>
						<HowToPlay />
					</section>
				</main>

				<footer className='mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-3 border-t border-ink/8 px-4 py-5 text-[0.78rem] text-ink-soft sm:flex-row sm:px-8 lg:px-10'>
					<div className='flex items-center gap-2'>
						<Logo size='sm' className='w-20 rounded-xl' />
						<span>Find The Tune · v0.1</span>
					</div>
					<span>Fait pour les soirées entre amis.</span>
				</footer>
			</div>

			<PlayModal
				open={open}
				tab={tab}
				onTabChange={setTab}
				onClose={closeModal}
				initialCategoryValue={initialCategoryValue}
			/>
		</PageBackground>
	);
}
