import type { ReactNode } from 'react'
import { answerKey, speakerColors } from '../data'
import { assignmentName, initials } from '../mapping'
import type { AudioController, PlayRequest } from '../audio'
import type { Assignment, Label } from '../types'

export const cls = (...parts: Array<string | false | null | undefined>) =>
  parts.filter(Boolean).join(' ')

/* ---------- icons ---------- */

export const PlayIcon = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden="true">
    <path d="M4.5 2.8v10.4a.6.6 0 0 0 .9.5l8.2-5.2a.6.6 0 0 0 0-1L5.4 2.3a.6.6 0 0 0-.9.5z" fill="currentColor" />
  </svg>
)

export const PauseIcon = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden="true">
    <rect x="3.5" y="2.5" width="3.2" height="11" rx="1" fill="currentColor" />
    <rect x="9.3" y="2.5" width="3.2" height="11" rx="1" fill="currentColor" />
  </svg>
)

export const StopIcon = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden="true">
    <rect x="3.5" y="3.5" width="9" height="9" rx="1.5" fill="currentColor" />
  </svg>
)

export const SpeakerIcon = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2.5 6.2h2.3L8 3.5v9L4.8 9.8H2.5z" />
    <path d="M10.5 5.8a3.2 3.2 0 0 1 0 4.4" />
    <path d="M12.3 4a5.6 5.6 0 0 1 0 8" />
  </svg>
)

export const CloseIcon = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 18 18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
    <path d="M4 4l10 10M14 4L4 14" />
  </svg>
)

export const ChevronIcon = ({ size = 14 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 14 14" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 5l4 4 4-4" />
  </svg>
)

export const CheckIcon = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 8.5l3.2 3.2L13 4.8" />
  </svg>
)

export const SearchIcon = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
    <circle cx="7" cy="7" r="4.5" />
    <path d="M10.5 10.5L14 14" />
  </svg>
)

/* ---------- avatars and chips ---------- */

export const Dot = ({ color, size = 12 }: { color: string; size?: number }) => (
  <span className="dot" style={{ background: color, width: size, height: size }} aria-hidden="true" />
)

export function Avatar({
  name,
  color,
  size = 28,
}: {
  name: string
  color: string
  size?: number
}) {
  return (
    <span
      className="avatar"
      style={{ background: color, width: size, height: size, fontSize: Math.round(size * 0.42) }}
      aria-hidden="true"
    >
      {initials(name)}
    </span>
  )
}

/** Neutral avatar for a person in a list (not tied to a speaker label). */
export const PersonAvatar = ({ name, size = 32 }: { name: string; size?: number }) => (
  <Avatar name={name} color="#6B7686" size={size} />
)

export function SpeakerChip({
  label,
  assignment,
  reveal,
  interactive,
  onClick,
  open,
}: {
  label: Label
  assignment: Assignment | null
  reveal: boolean
  interactive?: boolean
  onClick?: (el: HTMLElement) => void
  open?: boolean
}) {
  const color = speakerColors[label]
  const name = assignmentName(assignment)
  const inner: ReactNode = (
    <>
      {name ? <Avatar name={name} color={color} size={28} /> : <Dot color={color} />}
      <span className="chip-name" style={{ color: name ? undefined : color }}>
        {name ?? label}
      </span>
      {name && <span className="chip-label">{label}</span>}
      {reveal && <span className="chip-answer">answer: {answerKey[label]}</span>}
      {interactive && <ChevronIcon />}
    </>
  )
  if (interactive) {
    return (
      <button
        type="button"
        className={cls('chip', 'chip-button', open && 'chip-open')}
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={(e) => onClick?.(e.currentTarget)}
      >
        {inner}
      </button>
    )
  }
  return <span className="chip">{inner}</span>
}

/* ---------- play button shared by lines and clips ---------- */

export function PlayButton({
  audio,
  req,
  variant,
}: {
  audio: AudioController
  req: PlayRequest
  variant: 'line' | 'clip'
}) {
  const playing = audio.current?.key === req.key
  return (
    <button
      type="button"
      className={cls('play-btn', `play-btn-${variant}`, playing && 'is-playing')}
      aria-label={playing ? 'Stop' : variant === 'line' ? 'Read this line aloud' : 'Play clip'}
      title={playing ? 'Stop' : variant === 'line' ? 'Read this line aloud' : 'Play clip'}
      onClick={() => (playing ? audio.stop() : audio.play(req))}
    >
      {playing ? <StopIcon size={variant === 'clip' ? 16 : 14} /> : variant === 'line' ? <SpeakerIcon /> : <PlayIcon />}
    </button>
  )
}
