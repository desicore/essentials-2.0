import type { Mode } from '../types'
import { cls } from './ui'

export function DemoBar({
  mode,
  onMode,
  onReset,
  reveal,
  onReveal,
}: {
  mode: Mode
  onMode: (m: Mode) => void
  onReset: () => void
  reveal: boolean
  onReveal: (v: boolean) => void
}) {
  return (
    <div className="demo-bar">
      <span className="demo-tag">Demo</span>

      <div className="segmented" role="radiogroup" aria-label="Speaker mapping option">
        {(
          [
            ['A', 'A · Assign in transcript'],
            ['B', 'B · Name speakers by audio'],
          ] as const
        ).map(([value, text]) => (
          <button
            key={value}
            type="button"
            role="radio"
            aria-checked={mode === value}
            className={cls('seg', mode === value && 'is-on')}
            onClick={() => onMode(value)}
          >
            {text}
          </button>
        ))}
      </div>

      <button type="button" className="btn btn-secondary" onClick={onReset}>
        Reset mapping
      </button>

      <label className="toggle">
        <input
          type="checkbox"
          role="switch"
          checked={reveal}
          onChange={(e) => onReveal(e.target.checked)}
        />
        <span className="toggle-track" aria-hidden="true" />
        <span>Reveal answer</span>
      </label>
    </div>
  )
}
