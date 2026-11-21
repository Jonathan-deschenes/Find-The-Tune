import Modal, { ModalBody, ModalHeader } from "./Modal";
import HowToPlay from "./HowToPlay";

interface RulesModalProps {
	open: boolean;
	onClose: () => void;
}

const SCORING_ROWS = [
	{ mode: "Année", exact: "15 pts", bonus: "7 pts pour l'année la plus proche" },
	{ mode: "Musique", exact: "10 pts", bonus: "Titre exact" },
	{ mode: "Titre", exact: "10 pts", bonus: "Pour les playlists films et jeux vidéo" },
	{ mode: "Artiste", exact: "8 pts", bonus: "Artiste exact" },
	{ mode: "Décennie", exact: "5 pts", bonus: "3 pts pour la décennie la plus proche" },
	{ mode: "Album", exact: "—", bonus: "Mode de révélation, sans points" },
];

/** French rules reference, reachable from the top bar on every screen. */
export default function RulesModal({ open, onClose }: RulesModalProps) {
	return (
		<Modal open={open} onClose={onClose} labelledBy='rules-title' size='lg'>
			<ModalHeader id='rules-title' title='Comment jouer' onClose={onClose} />
			<ModalBody>
				<div className='flex flex-col gap-5 pb-2'>
					<p className='text-[0.9rem] leading-[1.6] text-ink-soft'>
						Find The Tune est un blind test musical. Écoute l'extrait, devine
						ce que l'hôte te demande et marque un maximum de points avant la
						fin du chrono.
					</p>

					<HowToPlay columns={2} />

					<section>
						<h3 className='font-display text-base font-bold text-ink'>
							Les points par mode
						</h3>
						<p className='mt-1 text-[0.82rem] text-ink-soft'>
							Certains modes offrent aussi un bonus de rapidité.
						</p>
						<div className='mt-3 overflow-hidden rounded-2xl border border-ink/8'>
							<table className='w-full border-collapse text-left text-[0.82rem]'>
								<thead className='bg-cream-deep/70 text-[0.72rem] uppercase tracking-[0.04em] text-ink-soft'>
									<tr>
										<th className='px-4 py-2.5 font-semibold'>Mode</th>
										<th className='px-4 py-2.5 font-semibold'>Exact</th>
										<th className='px-4 py-2.5 font-semibold'>Détail</th>
									</tr>
								</thead>
								<tbody>
									{SCORING_ROWS.map((row) => (
										<tr
											key={row.mode}
											className='border-t border-ink/8 even:bg-cream/60'
										>
											<td className='px-4 py-2.5 font-semibold text-ink'>
												{row.mode}
											</td>
											<td className='px-4 py-2.5 font-semibold text-coral-deep'>
												{row.exact}
											</td>
											<td className='px-4 py-2.5 text-ink-soft'>{row.bonus}</td>
										</tr>
									))}
								</tbody>
							</table>
						</div>
					</section>

					<div className='rounded-2xl border border-sun/50 bg-sun/15 px-4 py-3 text-[0.84rem] leading-[1.5] text-ink'>
						Astuce : le mode <span className='font-semibold'>Aléatoire</span>{" "}
						change de question à chaque manche. Les modes{" "}
						<span className='font-semibold'>Titre</span> sont réservés aux
						playlists films et jeux vidéo.
					</div>
				</div>
			</ModalBody>
		</Modal>
	);
}
