import { IconVolume } from "../icons/GameIcons";

interface YoutubeVolumeControlProps {
	volume: number;
	onChange: (volume: number) => void;
}

export default function YoutubeVolumeControl({
	volume,
	onChange,
}: YoutubeVolumeControlProps) {
	return (
		<label className='flex items-center gap-2 text-ink-soft'>
			<IconVolume />
			<input
				type='range'
				min={0}
				max={100}
				value={Math.round(volume * 100)}
				onChange={(e) => onChange(Number(e.target.value) / 100)}
				className='w-14 accent-coral sm:w-24 lg:w-28'
				aria-label='Volume'
			/>
		</label>
	);
}
