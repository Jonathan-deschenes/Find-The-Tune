import {
	useRef,
	useState,
	type ClipboardEvent,
	type KeyboardEvent,
} from "react";
import TextField from "./TextField";
import PasswordField from "./PasswordField";
import { PrimaryButton } from "./Button";
import { useJoinGameForm } from "../hooks/useJoinGameForm";
import { CODE_LENGTH } from "../lib/lobbies/codeGenerator";
import type { ModalContentProps } from "../constants/modals";

const EMPTY_DIGITS = Array.from({ length: CODE_LENGTH }, () => "");

export default function OTPCodeContent({ onSubmit }: ModalContentProps) {
	const {
		player,
		handlePseudoName,
		isSearchingCode,
		selectedLobbyRow,
		password,
		setPassword,
		isSubmitting,
		error,
		selectLobby,
		handleCodeSearch,
		joinSelectedLobby,
		canJoin,
		hasPseudo,
	} = useJoinGameForm();

	const [digits, setDigits] = useState<string[]>(() => [...EMPTY_DIGITS]);
	const inputsRef = useRef<Array<HTMLInputElement | null>>([]);

	const code = digits.join("");
	const isComplete = digits.every(Boolean);

	function searchIfComplete(nextDigits: string[]) {
		if (!nextDigits.every(Boolean)) return;
		const nextCode = nextDigits.join("");
		if (selectedLobbyRow?.code !== nextCode) {
			void handleCodeSearch(nextCode);
		}
	}

	function updateDigit(index: number, value: string) {
		const digit = value.replace(/\D/g, "").slice(-1);
		const nextDigits = [...digits];
		nextDigits[index] = digit;

		setDigits(nextDigits);
		selectLobby(null);

		if (digit && index < CODE_LENGTH - 1) {
			inputsRef.current[index + 1]?.focus();
		}

		searchIfComplete(nextDigits);
	}

	function handleKeyDown(event: KeyboardEvent<HTMLInputElement>, index: number) {
		if (event.key !== "Backspace" || digits[index]) return;

		event.preventDefault();
		const nextDigits = [...digits];
		nextDigits[index - 1] = "";
		setDigits(nextDigits);
		selectLobby(null);
		inputsRef.current[index - 1]?.focus();
	}

	function handlePaste(event: ClipboardEvent<HTMLInputElement>, index: number) {
		const pasted = event.clipboardData
			.getData("text")
			.replace(/\D/g, "")
			.slice(0, CODE_LENGTH - index);

		if (!pasted) return;
		event.preventDefault();

		const nextDigits = [...digits];
		for (let i = 0; i < pasted.length; i++) {
			nextDigits[index + i] = pasted[i];
		}

		setDigits(nextDigits);
		selectLobby(null);

		const focusIndex = Math.min(index + pasted.length, CODE_LENGTH - 1);
		inputsRef.current[focusIndex]?.focus();
		searchIfComplete(nextDigits);
	}

	async function handleSubmit() {
		if (selectedLobbyRow) {
			const joined = await joinSelectedLobby();
			if (joined) onSubmit?.();
			return;
		}

		if (isComplete) {
			void handleCodeSearch(code);
		}
	}

	return (
		<div className='flex flex-1 flex-col gap-4'>
			<TextField
				id='otp-player-name'
				label='Pseudo'
				placeholder='Ton pseudo'
				value={player.pseudo}
				onChange={handlePseudoName}
				autoComplete='off'
			/>

			<div className='flex justify-center gap-2'>
				{digits.map((digit, index) => (
					<input
						key={index}
						ref={(element) => {
							inputsRef.current[index] = element;
						}}
						type='text'
						inputMode='numeric'
						autoComplete='one-time-code'
						maxLength={1}
						value={digit}
						onChange={(event) => updateDigit(index, event.target.value)}
						onKeyDown={(event) => handleKeyDown(event, index)}
						onPaste={(event) => handlePaste(event, index)}
						aria-label={`Chiffre ${index + 1} du code`}
						className='h-12 w-10 rounded-xl border border-ink/15 bg-surface text-center font-display text-lg font-bold text-ink transition outline-none focus:border-coral focus:ring-2 focus:ring-coral/25 sm:h-14 sm:w-12 sm:text-xl'
					/>
				))}
			</div>

			{selectedLobbyRow && (
				<div className='flex flex-col gap-3.5 rounded-2xl border border-coral/25 bg-surface p-4 shadow-[0_16px_34px_-22px_rgba(255,56,51,0.55)]'>
					<div>
						<p className='text-[0.72rem] font-semibold tracking-[0.08em] text-ink-soft uppercase'>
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

					<PasswordField
						id='otp-lobby-password'
						label='Mot de passe'
						value={password}
						onChange={(event) => setPassword(event.target.value)}
					/>
				</div>
			)}

			{error && (
				<p className='text-center text-[0.85rem] font-medium text-danger'>
					{error}
				</p>
			)}

			<PrimaryButton
				type='button'
				onClick={handleSubmit}
				disabled={
					selectedLobbyRow
						? !canJoin
						: !isComplete ||
							!hasPseudo ||
							isSearchingCode ||
							isSubmitting
				}
				className='mt-1 w-full'
			>
				{isSearchingCode
					? "Recherche…"
					: isSubmitting
						? "Connexion…"
						: "Rejoindre"}
			</PrimaryButton>
		</div>
	);
}
