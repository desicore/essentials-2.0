import { recording, utterances } from '../data'
import { mmss } from '../mapping'
import type { Mapping } from '../types'
import { SpeakerChip, PauseIcon, PlayIcon } from './ui'

export function Player({
  time,
  playing,
  activeId,
  mapping,
  reveal,
  onToggle,
  onScrub,
}: {
  time: number
  playing: boolean
  activeId: string | null
  mapping: Mapping
  reveal: boolean
  onToggle: () => void
  onScrub: (seconds: number) => void
}) {
  const total = recording.durationSeconds
  const current = utterances.find((u) => u.id === activeId) ?? null
  return (
    <div className="player-row">
      <div className="player-box" aria-label="Player placeholder">
        <button
          type="button"
          className="player-toggle"
          aria-label={playing ? 'Pause' : 'Play'}
          onClick={onToggle}
        >
          {playing ? <PauseIcon size={26} /> : <PlayIcon size={26} />}
        </button>
        <div className="player-controls">
          <input
            type="range"
            min={0}
            max={total}
            step={1}
            value={Math.floor(time)}
            aria-label="Scrubber"
            onChange={(e) => onScrub(Number(e.target.value))}
            style={{ ['--pct' as string]: `${(time / total) * 100}%` }}
          />
          <span className="player-time">
            {mmss(time)} / {mmss(total)}
          </span>
        </div>
      </div>

      <div className="now-card" aria-live="off">
        <div className="now-title">Current line</div>
        {current ? (
          <>
            <SpeakerChip
              label={current.speakerLabel}
              assignment={mapping[current.speakerLabel]}
              reveal={reveal}
            />
            <p className="now-text">{current.text}</p>
          </>
        ) : (
          <p className="now-text muted">Press play or click a timestamp in the transcript.</p>
        )}
      </div>
    </div>
  )
}
