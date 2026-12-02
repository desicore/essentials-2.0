import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { participants } from '../data'
import { assignmentName, otherLabelsFor, sameAssignment } from '../mapping'
import type { Assignment, Label, Mapping } from '../types'
import { CheckIcon, PersonAvatar, SearchIcon, cls } from './ui'

/* ---------- popover shell ---------- */

export function Popover({
  anchor,
  onClose,
  width = 360,
  children,
  label,
}: {
  anchor: HTMLElement
  onClose: () => void
  width?: number
  children: React.ReactNode
  label: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [pos, setPos] = useState<{ top: number; left: number }>({ top: -9999, left: -9999 })

  useLayoutEffect(() => {
    const place = () => {
      const r = anchor.getBoundingClientRect()
      const h = ref.current?.offsetHeight ?? 420
      const margin = 8
      let top = r.bottom + 6
      if (top + h > window.innerHeight - margin) {
        const above = r.top - h - 6
        top = above >= margin ? above : Math.max(margin, window.innerHeight - h - margin)
      }
      const left = Math.min(Math.max(margin, r.left), window.innerWidth - width - margin)
      setPos({ top, left })
    }
    place()
    window.addEventListener('resize', place)
    return () => window.removeEventListener('resize', place)
  }, [anchor, width])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        // Capture phase: close only the popover, not a modal underneath.
        e.stopPropagation()
        onClose()
        anchor.focus()
      }
    }
    const onDown = (e: MouseEvent) => {
      const t = e.target as Node
      if (ref.current?.contains(t) || anchor.contains(t)) return
      onClose()
    }
    document.addEventListener('keydown', onKey, true)
    document.addEventListener('mousedown', onDown)
    return () => {
      document.removeEventListener('keydown', onKey, true)
      document.removeEventListener('mousedown', onDown)
    }
  }, [anchor, onClose])

  return createPortal(
    <div
      ref={ref}
      className="popover"
      role="dialog"
      aria-label={label}
      style={{ top: pos.top, left: pos.left, width }}
    >
      {children}
    </div>,
    document.body,
  )
}

/* ---------- person list: search, participants, guest option ---------- */

export function PersonPanel({
  label,
  selected,
  mapping,
  lineCount,
  onPick,
  onClear,
  title = 'Speaker',
}: {
  label: Label
  selected: Assignment | null
  /** The mapping used for the "Speaker 3" hints (the draft, in the modal). */
  mapping: Mapping
  /** When set, shows "Applies to all N lines from <label>". */
  lineCount?: number
  onPick: (a: Assignment) => void
  onClear?: () => void
  title?: string
}) {
  const [query, setQuery] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)
  const q = query.trim()
  const filtered = participants.filter((p) =>
    `${p.name} ${p.role}`.toLowerCase().includes(q.toLowerCase()),
  )

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  const pickGuest = () => {
    if (q) onPick({ kind: 'guest', name: q })
  }

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key !== 'Enter') return
    e.preventDefault()
    if (filtered.length === 1) onPick({ kind: 'participant', id: filtered[0].id })
    else if (filtered.length === 0) pickGuest()
  }

  const selectedGuest = selected?.kind === 'guest' ? selected : null

  return (
    <div className="person-panel">
      <div className="pp-title">{title}</div>
      {lineCount !== undefined && (
        <div className="pp-note">
          Applies to all {lineCount} lines from {label}
        </div>
      )}
      <div className="pp-search">
        <SearchIcon />
        <input
          ref={inputRef}
          type="text"
          value={query}
          placeholder="Search participants"
          aria-label="Search participants"
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={onKeyDown}
        />
      </div>

      <ul className="pp-list">
        {selectedGuest && !q && (
          <li>
            <button type="button" className="pp-item is-selected" onClick={() => onPick(selectedGuest)}>
              <PersonAvatar name={selectedGuest.name} />
              <span className="pp-item-text">
                <span className="pp-name">{selectedGuest.name}</span>
                <span className="pp-role">Guest</span>
              </span>
              <CheckIcon />
            </button>
          </li>
        )}
        {filtered.map((p) => {
          const a: Assignment = { kind: 'participant', id: p.id }
          const isSelected = sameAssignment(selected, a)
          const others = otherLabelsFor(a, label, mapping)
          return (
            <li key={p.id}>
              <button
                type="button"
                className={cls('pp-item', isSelected && 'is-selected')}
                onClick={() => onPick(a)}
              >
                <PersonAvatar name={p.name} />
                <span className="pp-item-text">
                  <span className="pp-name">{p.name}</span>
                  <span className="pp-role">{p.role}</span>
                </span>
                {others.length > 0 && <span className="pp-tag">{others.join(', ')}</span>}
                {isSelected && <CheckIcon />}
              </button>
            </li>
          )
        })}
        {filtered.length === 0 && <li className="pp-empty">No participant matches “{q}”.</li>}
      </ul>

      <div className="pp-footer">
        {q ? (
          <button type="button" className="pp-guest is-ready" onClick={pickGuest}>
            Use “{q}” as a guest name
          </button>
        ) : (
          <button type="button" className="pp-guest" onClick={() => inputRef.current?.focus()}>
            Not in the list: type a name
          </button>
        )}
        {onClear && selected && (
          <button type="button" className="pp-clear" onClick={onClear}>
            Clear (back to {label})
          </button>
        )}
      </div>
    </div>
  )
}

export const selectionName = (a: Assignment | null) => assignmentName(a)
