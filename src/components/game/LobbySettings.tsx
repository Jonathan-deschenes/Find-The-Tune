import SelectField from "../SelectField";
import ToggleField from "../ToggleField";
import DurationSlider from "../DurationSlider";
import GameTypePicker from "../GameTypePicker";
import { PrimaryButton } from "../Button";
import { IconNextRound } from "../icons/GameIcons";
import { musicStyle, roundsOptions } from "../../constants/createGameOptions";
import { useLobbySettingsForm } from "../../hooks/useLobbySettingsForm";
import { filterGameModesForCategory } from "../../util";
import type { lobbyProps } from "../../types";
import { useEffect, useMemo, type SetStateAction } from "react";

interface LobbySettingsProps {
	lobby: lobbyProps;
	mobileMenuClose: React.Dispatch<SetStateAction<boolean>>;
	desktopMenuClose: React.Dispatch<SetStateAction<boolean>>;
}

function SectionTitle({ title, subtitle }: { title: string; subtitle: string }) {
	return (
		<div>
			<h3 className='font-display text-[0.95rem] font-bold text-ink'>{title}</h3>
			<p className='mt-0.5 text-[0.76rem] leading-[1.45] text-ink-soft'>
				{subtitle}
			</p>
		</div>
	);
}

export default function LobbySettings({
	lobby,
	mobileMenuClose,
	desktopMenuClose,
}: LobbySettingsProps) {
	const { settings, setSettings, handleSubmit } = useLobbySettingsForm(
		lobby,
		mobileMenuClose,
		desktopMenuClose,
	);

	// Memoized so the effect below doesn't re-run on every render.
	const filteredGameMode = useMemo(
		() => filterGameModesForCategory(settings.category.value),
		[settings.category.value],
	);

	const titleOnly = filteredGameMode.length === 1;

	// Switching playlist can invalidate the selected mode — fall back to the
	// first one the new playlist actually offers.
	useEffect(() => {
		const stillValid = filteredGameMode.some(
			(option) => option.value === settings.mode,
		);
		if (!stillValid) {
			setSettings((prev) => ({ ...prev, mode: filteredGameMode[0].value }));
		}
	}, [filteredGameMode, setSettings, settings.mode]);

	return (
		<form className='flex flex-col gap-5' onSubmit={handleSubmit}>
			<div className='flex flex-col gap-3.5'>
				<SectionTitle
					title='Type de partie'
					subtitle="Change la playlist et l'ambiance de la partie."
				/>
				<GameTypePicker
					options={musicStyle}
					value={settings.category.value}
					onChange={(category) =>
						setSettings((prev) => ({ ...prev, category }))
					}
				/>
			</div>

			<div className='flex flex-col gap-3.5'>
				<SectionTitle
					title='Déroulement'
					subtitle='Le nombre de manches et la question posée.'
				/>
				<SelectField
					id='lobby-settings-rounds'
					label='Nombre de manches'
					value={String(settings.rounds)}
					onChange={(e) =>
						setSettings((prev) => ({
							...prev,
							rounds: Number(e.target.value),
						}))
					}
					hint='Nombre de morceaux à deviner avant la fin de la partie.'
					options={roundsOptions}
				/>

				<SelectField
					id='lobby-settings-mode'
					label='Mode de jeu'
					value={settings.mode}
					onChange={(e) =>
						setSettings((prev) => ({ ...prev, mode: e.target.value }))
					}
					hint={
						titleOnly
							? "Cette playlist propose uniquement le mode Titre."
							: 'Détermine ce que les joueurs doivent deviner.'
					}
					options={filteredGameMode}
				/>

				<DurationSlider
					id='lobby-settings-duration'
					value={settings.duration}
					onChange={(duration) => setSettings((prev) => ({ ...prev, duration }))}
				/>
			</div>

			<div className='flex flex-col gap-3.5'>
				<SectionTitle
					title='Accès'
					subtitle='Choisis qui peut trouver et rejoindre la partie.'
				/>
				<ToggleField
					id='lobby-settings-public'
					label='Partie publique'
					checked={settings.public}
					onChange={(checked) =>
						setSettings((prev) => ({ ...prev, public: checked }))
					}
					hint={
						settings.public
							? 'Visible dans la liste des parties publiques.'
							: "Accessible uniquement via un code d'invitation."
					}
				/>
			</div>

			<PrimaryButton type='submit' className='mt-1 w-full'>
				<IconNextRound />
				Enregistrer et relancer
			</PrimaryButton>
		</form>
	);
}
