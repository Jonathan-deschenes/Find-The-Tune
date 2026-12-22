import type { FormEvent } from "react";
import TextField from "./TextField";
import PasswordField from "./PasswordField";
import PublicLobbyTable from "./PublicLobbyTable";
import { PrimaryButton } from "./Button";
import { usePublicLobbies } from "../hooks/usePublicLobbies";
import { useJoinGameForm } from "../hooks/useJoinGameForm";
import { getCategoryVisual } from "../constants/categoryVisuals";
import type { ModalContentProps } from "../constants/modals";

export default function SearchLobbyContent({ onSubmit }: ModalContentProps) {
	const { publicLobbies, loading: loadingPublicLobbies } = usePublicLobbies();
	const {
		player,
		handlePseudoName,
		selectedLobbyRow,
		password,
		setPassword,
		isSubmitting,
		error,
		selectLobby,
		joinSelectedLobby,
		canJoin,
	} = useJoinGameForm();

	const selectedVisual = selectedLobbyRow
		? getCategoryVisual(selectedLobbyRow.category.value)
		: null;
	const SelectedIcon = selectedVisual?.Icon;

	async function handleFormSubmit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		const joined = await joinSelectedLobby();
		if (joined) onSubmit?.();
	}

	return (
		<div className='flex flex-1 flex-col gap-4'>
			{player.pseudo === "" && (
				<TextField
					id='search-player-name'
					label='Pseudo'
					placeholder='Ton pseudo'
					value={player.pseudo}
					onChange={handlePseudoName}
					autoComplete='off'
				/>
			)}

			<PublicLobbyTable
				lobbies={publicLobbies}
				selectedCode={selectedLobbyRow?.code ?? null}
				onSelect={selectLobby}
				loading={loadingPublicLobbies}
			/>

			{selectedLobbyRow && selectedVisual && SelectedIcon && (
				<form
					onSubmit={handleFormSubmit}
					className='flex flex-col gap-3.5 rounded-2xl border border-coral/25 bg-surface p-4 shadow-[0_16px_34px_-22px_rgba(255,56,51,0.55)]'
				>
					<PasswordField
						id='search-lobby-password'
						label='Mot de passe'
						value={password}
						onChange={(event) => setPassword(event.target.value)}
					/>

					<PrimaryButton type='submit' disabled={!canJoin} className='w-full'>
						{isSubmitting ? "Connexion…" : "Rejoindre la partie"}
					</PrimaryButton>
				</form>
			)}

			{error && (
				<p className='text-center text-[0.85rem] font-medium text-danger'>
					{error}
				</p>
			)}
		</div>
	);
}
