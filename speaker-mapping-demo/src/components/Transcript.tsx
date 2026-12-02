import { useEffect, useRef, useState } from 'react'
import { utterances } from '../data'
import { linesFor, mmss } from '../mapping'
import type { AudioController } from '../audio'
import type { Assignment, Label, Mapping, Mode } from '../types'
import { Popover, PersonPanel } from './PersonPanel'
import { PlayButton, SpeakerChip, cls } from './ui'

export function Transcript({
  mapping,
  mode,
  reveal,
  activeId,
  follow,
  audio,
  onSeek,
  onAssign,
}: {
  mapping: Mapping
  mode: Mode
  reveal: boolean
  activeId: string | null
  /** Scroll the active line into view (while the player runs). */
  follow: boolean
  audio: AudioController
  onSeek: (seconds: number, id: string) => void
  onAssign: (label: Label, a: Assignment | null) => void
}) {
  const [open, setOpen] = useState<{ label: Label; anchor: HTMLElement } | null>(null)
  const scroller = useRef<HTMLDivElement>(null)

  // Switching to B closes any open popover.
  useEffect(() => {
    if (mode !== 'A') setOpen(null)
  }, [mode])

  useEffect(() => {
    if (!follow || !activeId) return
    scroller.current
      ?.querySelector<HTMLElement>(`[data-line="${activeId}"]`)
      ?.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
  }, [activeId, follow])

  return (
    <div className="transcript-scroll" ref={scroller}>
      {utterances.map((u, i) => {
        const first = i === 0 || utterances[i - 1].speakerLabel !== u.speakerLabel
        const isOpen = open?.label === u.speakerLabel
        return (
          <div
            key={u.id}
            data-line={u.id}
            className={cls(
              'line',
              first && 'line-first',
              activeId === u.id && 'is-active',
              audio.current?.key === `line:${u.id}` && 'is-speaking',
            )}
          >
            <button
              type="button"
              className="ts"
              title="Jump the player to this line"
              onClick={() => onSeek(u.start, u.id)}
            >
              {mmss(u.start)}
            </button>
            <div className="line-body">
              {first && (
                <SpeakerChip
                  label={u.speakerLabel}
                  assignment={mapping[u.speakerLabel]}
                  reveal={reveal}
                  interactive={mode === 'A'}
                  open={isOpen}
                  onClick={(el) =>
                    setOpen(isOpen ? null : { label: u.speakerLabel, anchor: el })
                  }
                />
              )}
              <p className="line-text">{u.text}</p>
            </div>
            <PlayButton
              audio={audio}
              variant="line"
              req={{
                key: `line:${u.id}`,
                label: u.speakerLabel,
                text: u.text,
                duration: u.end - u.start,
              }}
            />
          </div>
        )
      })}

      {open && mode === 'A' && (
        <Popover anchor={open.anchor} label="Assign a person to this speaker" onClose={() => setOpen(null)}>
          <PersonPanel
            label={open.label}
            selected={mapping[open.label]}
            mapping={mapping}
            lineCount={linesFor(open.label).length}
            onPick={(a) => {
              onAssign(open.label, a)
              setOpen(null)
            }}
            onClear={() => {
              onAssign(open.label, null)
              setOpen(null)
            }}
          />
        </Popover>
      )}
    </div>
  )
}
