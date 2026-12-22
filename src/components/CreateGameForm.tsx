import TextField from "./TextField";
import PasswordField from "./PasswordField";
import SelectField from "./SelectField";
import ToggleField from "./ToggleField";
import DurationSlider from "./DurationSlider";
import GameTypePicker from "./GameTypePicker";
import { PrimaryButton } from "./Button";
import { IconPlus } from "./icons/FormIcons";
import {
	gameModeOptions,
	musicStyle,
	roundsOptions,
} from "../constants/createGameOptions";
import { useCreateGameForm } from "../hooks/useCreateGameForm";
import { filterGameModesForCategory } from "../util";
import { useEffect, useMemo, type FormEvent } from "react";
import type { ModalContentProps } from "../constants/modals";

interface CreateGameFormProps extends ModalContentProps {
	initialCategoryValue?: string | null;
}

function SectionTitle({
	title,
	subtitle,
}: {
	title: string;
	subtitle: string;
}) {
	return (
		<div>
			<h2 className='font-display text-base font-bold text-ink'>{title}</h2>
			<p className='mt-0.5 text-[0.78rem] leading-[1.45] text-ink-soft'>
				{subtitle}
			</p>
		</div>
	);
}

export default function CreateGameForm({
	initialCategoryValue = null,
	onSubmit,
}: CreateGameFormProps) {
	const {
		gameFormSettings,
		setGameFormSettings,
		player,
		handlePseudoName,
		isSubmitting,
		error,
		buttonDisabled,
		handleSubmit,
	} = useCreateGameForm(initialCategoryValue);

	async function handleFormSubmit(event: FormEvent<HTMLFormElement>) {
		const created = await handleSubmit(event);
		if (created) onSubmit?.();
	}

	// Memoized so the effect below doesn't re-run on every render.
	const filteredGameMode = useMemo(
		() => filterGameModesForCategory(gameFormSettings.category.value),
		[gameFormSettings.category.value],
	);

	const titleOnly = filteredGameMode.length === 1;

	// Switching playlist can invalidate the selected mode — fall back to the
	// first one the new playlist actually offers.
	useEffect(() => {
		const stillValid = filteredGameMode.some(
			(option) => option.value === gameFormSettings.mode.value,
		);
		if (!stillValid) {
			setGameFormSettings((prev) => ({ ...prev, mode: filteredGameMode[0] }));
		}
	}, [filteredGameMode, gameFormSettings.mode.value, setGameFormSettings]);

	return (
		<form
			className='flex flex-col gap-5 sm:gap-6'
			onSubmit={handleFormSubmit}
		>
			<section className='flex flex-col gap-3.5'>
				<SectionTitle
					title='Qui joue ?'
					subtitle='Ton pseudo apparaîtra dans le classement.'
				/>
				<TextField
					id='player-name'
					label='Nom du joueur'
					placeholder='Ton pseudo'
					value={player.pseudo}
					onChange={handlePseudoName}
					autoComplete='off'
				/>
			</section>

			<section className='flex flex-col gap-3.5'>
				<SectionTitle
					title='La partie'
					subtitle='Donne un nom à ton lobby et protège-le si besoin.'
				/>
				<TextField
					id='lobby-name'
					label='Nom du lobby'
					placeholder='La soirée de samedi'
					onChange={(e) =>
						setGameFormSettings((prev) => ({ ...prev, name: e.target.value }))
					}
					autoComplete='off'
				/>
				<PasswordField
					id='lobby-password'
					label='Mot de passe'
					value={gameFormSettings.password}
					onChange={(e) =>
						setGameFormSettings((prev) => ({
							...prev,
							password: e.target.value,
						}))
					}
					hint="Partage-le avec tes amis pour les laisser entrer."
				/>
			</section>

			<section className='flex flex-col gap-3.5'>
				<SectionTitle
					title='Type de partie'
					subtitle='Chaque ambiance a sa playlist et ses morceaux.'
				/>
				<GameTypePicker
					options={musicStyle}
					value={gameFormSettings.category.value}
					onChange={(category) =>
						setGameFormSettings((prev) => ({ ...prev, category }))
					}
				/>
			</section>

			<section className='flex flex-col gap-3.5'>
				<SectionTitle
					title='Réglages'
					subtitle='Ajuste ce que les joueurs doivent deviner et le rythme.'
				/>
				<SelectField
					id='create-game-mode'
					label='Mode de jeu'
					value={gameFormSettings.mode.value}
					onChange={(e) => {
						const mode = gameModeOptions.find(
							(option) => option.value === e.target.value,
						);
						if (mode) {
							setGameFormSettings((prev) => ({ ...prev, mode }));
						}
					}}
					hint={
						titleOnly
							? "Cette playlist propose uniquement le mode Titre : devine d'où vient la musique."
							: "Détermine ce que les joueurs doivent deviner."
					}
					options={filteredGameMode}
				/>

				<div className='grid gap-3.5 sm:grid-cols-2'>
					<SelectField
						id='lobby-rounds'
						label='Nombre de manches'
						value={String(gameFormSettings.rounds)}
						onChange={(e) =>
							setGameFormSettings((prev) => ({
								...prev,
								rounds: Number(e.target.value),
							}))
						}
						hint='Morceaux à deviner avant la fin.'
						options={roundsOptions}
					/>

					<DurationSlider
						id='create-game-duration'
						value={gameFormSettings.duration}
						onChange={(duration) =>
							setGameFormSettings((prev) => ({ ...prev, duration }))
						}
					/>
				</div>

				<ToggleField
					id='lobby-public'
					label='Partie publique'
					checked={gameFormSettings.public}
					onChange={(checked) =>
						setGameFormSettings((prev) => ({ ...prev, public: checked }))
					}
					hint={
						gameFormSettings.public
							? "Visible dans la liste des parties publiques."
							: "Accessible uniquement via un code d'invitation."
					}
				/>
			</section>

			<div className='rounded-2xl border border-coral/20 bg-blush/35 px-4 py-3 text-[0.8rem] leading-[1.5] text-ink-soft'>
				<span className='font-semibold text-ink'>Résumé :</span>{" "}
				{gameFormSettings.category.label} · {gameFormSettings.rounds} manches
				· extraits de {gameFormSettings.duration} s ·{" "}
				{gameFormSettings.public ? "partie publique" : "partie privée"}.
				<br />
				<span className='text-ink-soft/85'>
					Tu pourras modifier ces réglages depuis le lobby.
				</span>
			</div>

			{error && (
				<p className='text-center text-[0.85rem] text-danger'>{error}</p>
			)}

			<PrimaryButton
				type='submit'
				disabled={buttonDisabled}
				className='w-full'
			>
				<IconPlus />
				{isSubmitting ? "Création…" : "Créer la partie"}
			</PrimaryButton>
		</form>
	);
}
