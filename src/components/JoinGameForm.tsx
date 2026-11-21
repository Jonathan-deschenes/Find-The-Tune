import TextField from "./TextField";
import PasswordField from "./PasswordField";
import PublicLobbyTable from "./PublicLobbyTable";
import { PrimaryButton, SecondaryButton } from "./Button";
import { IconArrowRight } from "./icons/FormIcons";
import { usePublicLobbies } from "../hooks/usePublicLobbies";
import { useJoinGameForm } from "../hooks/useJoinGameForm";
import { getCategoryVisual } from "../constants/categoryVisuals";

export default function JoinGameForm() {
	const { publicLobbies, loading: loadingPublicLobbies } = usePublicLobbies();
	const {
		player,
		handlePseudoName,
		code,
		setCode,
		isSearchingCode,
		selectedLobbyRow,
		password,
		setPassword,
		isSubmitting,
		error,
		selectLobby,
		handleCodeSearch,
		handleJoin,
		canSearchCode,
		canJoin,
	} = useJoinGameForm();

	const selectedVisual = selectedLobbyRow
		? getCategoryVisual(selectedLobbyRow.category.value)
		: null;
	const SelectedIcon = selectedVisual?.Icon;

	return (
		<div className='flex flex-col gap-5 sm:gap-6'>
			<section className='flex flex-col gap-3.5'>
				<div>
					<h2 className='font-display text-base font-bold text-ink'>
						Qui joue ?
					</h2>
					<p className='mt-0.5 text-[0.78rem] leading-[1.45] text-ink-soft'>
						Ton pseudo apparaîtra dans le classement.
					</p>
				</div>
				<TextField
					id='player-name'
					label='Pseudo'
					placeholder='Ton pseudo'
					value={player.pseudo}
					onChange={handlePseudoName}
					autoComplete='off'
				/>
			</section>

			<section className='rounded-2xl border border-ink/8 bg-cream-deep/55 p-4'>
				<h2 className='font-display text-base font-bold text-ink'>
					J'ai un code d'invitation
				</h2>
				<p className='mt-0.5 mb-3 text-[0.78rem] leading-[1.45] text-ink-soft'>
					Demande le code à l'hôte pour rejoindre une partie privée.
				</p>
				<div className='flex flex-col gap-3 sm:flex-row sm:items-end'>
					<div className='flex-1'>
						<TextField
							id='lobby-code'
							label='Code de la partie'
							value={code}
							onChange={(e) => setCode(e.target.value)}
							placeholder='XXXX'
							autoComplete='off'
						/>
					</div>
					<SecondaryButton
						type='button'
						disabled={!canSearchCode}
						onClick={handleCodeSearch}
						className='w-full shrink-0 sm:w-auto'
					>
						{isSearchingCode ? "Recherche…" : "Chercher"}
					</SecondaryButton>
				</div>
			</section>

			<section className='flex min-h-0 flex-1 flex-col gap-2.5 sm:gap-3'>
				<div className='flex items-end justify-between gap-2'>
					<div>
						<h2 className='font-display text-base font-bold text-ink'>
							Parties publiques
						</h2>
						<p className='mt-0.5 text-[0.78rem] leading-[1.45] text-ink-soft'>
							Choisis une ambiance et rejoins la table.
						</p>
					</div>
					{!loadingPublicLobbies && publicLobbies.length > 0 && (
						<span className='shrink-0 rounded-full bg-surface px-2.5 py-1 text-[0.7rem] font-semibold text-ink-soft'>
							{publicLobbies.length} disponible
							{publicLobbies.length > 1 ? "s" : ""}
						</span>
					)}
				</div>

				<PublicLobbyTable
					lobbies={publicLobbies}
					selectedCode={selectedLobbyRow?.code ?? null}
					onSelect={selectLobby}
					loading={loadingPublicLobbies}
				/>
			</section>

			{selectedLobbyRow && selectedVisual && SelectedIcon && (
				<form
					onSubmit={handleJoin}
					className='flex flex-col gap-3.5 rounded-2xl border border-coral/25 bg-surface p-4 shadow-[0_16px_34px_-22px_rgba(255,56,51,0.55)] sm:p-5'
				>
					<div className='flex items-center gap-3'>
						<span
							className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${selectedVisual.iconClass}`}
						>
							<SelectedIcon />
						</span>
						<div className='min-w-0'>
							<p className='text-[0.72rem] font-semibold uppercase tracking-[0.08em] text-ink-soft'>
								Prêt à rejoindre
							</p>
							<p className='truncate font-display text-[1.05rem] font-bold text-ink'>
								{selectedLobbyRow.name}
							</p>
							<p className='truncate text-[0.78rem] text-ink-soft'>
								{selectedLobbyRow.category.label} ·{" "}
								{selectedLobbyRow.players.length} joueur
								{selectedLobbyRow.players.length > 1 ? "s" : ""}
							</p>
						</div>
					</div>

					<PasswordField
						id='lobby-password'
						label='Mot de passe'
						value={password}
						onChange={(e) => setPassword(e.target.value)}
					/>

					<PrimaryButton type='submit' disabled={!canJoin} className='w-full'>
						<IconArrowRight />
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
