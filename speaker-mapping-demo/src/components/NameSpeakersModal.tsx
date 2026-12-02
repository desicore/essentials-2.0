import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { answerKey, speakerColors } from '../data'
import {
  assignmentName,
  clipsFor,
  hhmmss,
  labelsByTalkTime,
  otherLabelsFor,
  talkSeconds,
  talkTimeText,
} from '../mapping'
import type { AudioController } from '../audio'
import type { Assignment, Label, Mapping } from '../types'
import { PersonPanel, Popover } from './PersonPanel'
import { ChevronIcon, CloseIcon, Dot, PersonAvatar, PlayButton } from './ui'

function PickerButton({
  label,
  draft,
  onPick,
}: {
  label: Label
  draft: Mapping
  onPick: (a: Assignment | null) => void
}) {
  const [anchor, setAnchor] = useState<HTMLElement | null>(null)
  const name = assignmentName(draft[label])
  return (
    <>
      <button
        type="button"
        className="picker-btn"
        aria-haspopup="dialog"
        aria-expanded={anchor !== null}
        aria-label={`Person for ${label}`}
        onClick={(e) => {
          const el = e.currentTarget
          setAnchor((prev) => (prev ? null : el))
        }}
      >
        {name ? (
          <>
            <PersonAvatar name={name} size={28} />
            <span className="picker-name">{name}</span>
          </>
        ) : (
          <span className="picker-placeholder">Choose a person</span>
        )}
        <ChevronIcon />
      </button>
      {anchor && (
        <Popover anchor={anchor} label={`Choose a person for ${label}`} onClose={() => setAnchor(null)}>
          <PersonPanel
            label={label}
            selected={draft[label]}
            mapping={draft}
            title={`Person for ${label}`}
            onPick={(a) => {
              onPick(a)
              anchor.focus()
              setAnchor(null)
            }}
            onClear={() => {
              onPick(null)
              anchor.focus()
              setAnchor(null)
            }}
          />
        </Popover>
      )}
    </>
  )
}

export function NameSpeakersModal({
  initial,
  reveal,
  audio,
  onSave,
  onCancel,
}: {
  initial: Mapping
  reveal: boolean
  audio: AudioController
  onSave: (m: Mapping) => void
  onCancel: () => void
}) {
  const [draft, setDraft] = useState<Mapping>(initial)
  const dialog = useRef<HTMLDivElement>(null)

  const cancel = () => {
    audio.stop()
    onCancel()
  }

  const longest = Math.max(...labelsByTalkTime().map(talkSeconds))

  useEffect(() => {
    // Hand focus back to whatever opened the modal (the "Name speakers" button).
    const opener = document.activeElement as HTMLElement | null
    dialog.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        audio.stop()
        onCancel()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      opener?.focus?.()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  /** Keep Tab inside the modal, row by row (DOM order = visual order). */
  const trapTab = (e: React.KeyboardEvent) => {
    const root = dialog.current
    if (e.key !== 'Tab' || !root || !root.contains(e.target as Node)) return
    const items = Array.from(
      root.querySelectorAll<HTMLElement>('button:not([disabled]), input, [tabindex]:not([tabindex="-1"])'),
    )
    if (items.length === 0) return
    const first = items[0]
    const last = items[items.length - 1]
    const at = document.activeElement
    if (e.shiftKey && (at === first || at === root)) {
      e.preventDefault()
      last.focus()
    } else if (!e.shiftKey && at === last) {
      e.preventDefault()
      first.focus()
    }
  }

  const save = () => {
    audio.stop()
    onSave(draft)
  }

  return createPortal(
    <div className="overlay" onMouseDown={(e) => e.target === e.currentTarget && cancel()}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="ns-title"
        tabIndex={-1}
        ref={dialog}
        onKeyDown={trapTab}
      >
        <header className="modal-head">
          <h2 id="ns-title">Name speakers</h2>
          <button type="button" className="icon-btn" aria-label="Close" onClick={cancel}>
            <CloseIcon />
          </button>
        </header>

        <div className="modal-body">
          {labelsByTalkTime().map((label) => {
            const also = otherLabelsFor(draft[label], label, draft)
            const clips = clipsFor(label)
            return (
              <section className="ns-row" key={label} aria-label={label}>
                <div className="ns-left">
                  <div className="ns-label">
                    <Dot color={speakerColors[label]} size={14} />
                    <span style={{ color: speakerColors[label] }}>{label}</span>
                  </div>
                  <PickerButton
                    label={label}
                    draft={draft}
                    onPick={(a) => setDraft((d) => ({ ...d, [label]: a }))}
                  />
                  {also.length > 0 && <div className="ns-hint">Also picked for {also.join(', ')}</div>}
                  {reveal && <div className="chip-answer">answer: {answerKey[label]}</div>}
                </div>

                <div className="ns-right">
                  <div className="ns-total">
                    Total talk time: <strong>{talkTimeText(talkSeconds(label))}</strong>
                  </div>
                  <div className="talk-bar" aria-hidden="true">
                    <span
                      style={{
                        width: `${Math.max(2, (talkSeconds(label) / longest) * 100)}%`,
                        background: speakerColors[label],
                      }}
                    />
                  </div>
                  <div className="clips">
                    {clips.map((c) => {
                      const key = `clip:${c.id}`
                      const playing = audio.current?.key === key
                      return (
                        <div className="clip" key={c.id}>
                          <div className="clip-head">
                            <PlayButton
                              audio={audio}
                              variant="clip"
                              req={{ key, label, text: c.text, duration: c.end - c.start }}
                            />
                            <span className="clip-range">
                              {hhmmss(c.start)} – {hhmmss(c.end)}
                            </span>
                            <span className="clip-len">{c.end - c.start}s</span>
                          </div>
                          <p className="clip-text">{c.text}</p>
                          <div className="clip-progress" aria-hidden="true">
                            {playing && audio.current && (
                              <span
                                key={audio.current.startedAt}
                                style={{ animationDuration: `${audio.current.duration}s` }}
                              />
                            )}
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>
              </section>
            )
          })}
        </div>

        <footer className="modal-foot">
          <button type="button" className="btn btn-secondary" onClick={cancel}>
            Cancel
          </button>
          <button type="button" className="btn btn-primary" onClick={save}>
            Save
          </button>
        </footer>
      </div>
    </div>,
    document.body,
  )
}
