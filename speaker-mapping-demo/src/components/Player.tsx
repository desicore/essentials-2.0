import { recording, speakerColors, utterances } from '../data'
import { displayName, mmss } from '../mapping'
import type { Mapping } from '../types'
import { Dot, PauseIcon, PlayIcon } from './ui'

export function Player({
  time,
  playing,
  activeId,
  mapping,
  onToggle,
  onScrub,
}: {
  time: number
  playing: boolean
  activeId: string | null
  mapping: Mapping
  onToggle: () => void
  onScrub: (seconds: number) => void
}) {
  const total = recording.durationSeconds
  const current = utterances.find((u) => u.id === activeId) ?? null
  return (
    <div className="player-bar" aria-label="Player">
      <button
        type="button"
        className="player-toggle"
        aria-label={playing ? 'Pause' : 'Play'}
        onClick={onToggle}
      >
        {playing ? <PauseIcon size={22} /> : <PlayIcon size={22} />}
      </button>
      <div className="player-main">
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
        <div className="player-now" aria-live="off">
          {current ? (
            <>
              <Dot color={speakerColors[current.speakerLabel]} size={10} />
              <span className="player-now-name" style={{ color: speakerColors[current.speakerLabel] }}>
                {displayName(current.speakerLabel, mapping)}
              </span>
              <span className="player-now-text">{current.text}</span>
            </>
          ) : (
            <span className="player-now-text muted">Press play or click a line in the transcript.</span>
          )}
        </div>
      </div>
    </div>
  )
}
