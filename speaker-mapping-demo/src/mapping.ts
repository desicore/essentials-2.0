import { LABELS, participants, utterances } from './data'
import type { Assignment, Label, Mapping, Utterance } from './types'

export const emptyMapping = (): Mapping => ({
  'Speaker 1': null,
  'Speaker 2': null,
  'Speaker 3': null,
  'Speaker 4': null,
})

export function assignmentName(a: Assignment | null): string | null {
  if (!a) return null
  if (a.kind === 'guest') return a.name
  return participants.find((p) => p.id === a.id)?.name ?? null
}

/** Name shown for a label: the mapped person, or the label itself. */
export function displayName(label: Label, mapping: Mapping): string {
  return assignmentName(mapping[label]) ?? label
}

/** "Dr. Maya Thompson, Jordan Lee, Speaker 3 (not named)": shared by the preview and the .docx. */
export function participantsText(mapping: Mapping): string {
  const names: string[] = []
  for (const l of LABELS) {
    const n = assignmentName(mapping[l])
    if (n && !names.includes(n)) names.push(n)
  }
  const unmapped = LABELS.filter((l) => !mapping[l]).map((l) => `${l} (not named)`)
  return [...names, ...unmapped].join(', ')
}

/** Escape user input for use inside a RegExp. */
export const escapeRegExp = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

/**
 * Lines that match a transcript search: the text, or the name of the person
 * the line's label is mapped to (so "Jordan" finds Speaker 2 once mapped).
 */
export function searchMatches(query: string, mapping: Mapping): Utterance[] {
  const q = query.trim().toLowerCase()
  if (!q) return []
  return utterances.filter((u) => {
    if (u.text.toLowerCase().includes(q)) return true
    const name = assignmentName(mapping[u.speakerLabel])
    return name !== null && name.toLowerCase().includes(q)
  })
}

export function sameAssignment(a: Assignment | null, b: Assignment | null): boolean {
  if (!a || !b) return false
  if (a.kind === 'participant' && b.kind === 'participant') return a.id === b.id
  if (a.kind === 'guest' && b.kind === 'guest') {
    return a.name.trim().toLowerCase() === b.name.trim().toLowerCase()
  }
  return false
}

/** Other labels that currently map to the same person. */
export function otherLabelsFor(
  a: Assignment | null,
  label: Label,
  mapping: Mapping,
): Label[] {
  if (!a) return []
  return LABELS.filter((l) => l !== label && sameAssignment(mapping[l], a))
}

const TITLES = new Set(['dr.', 'dr', 'prof.', 'prof', 'mr.', 'mrs.', 'ms.'])

export function initials(name: string): string {
  const words = name
    .trim()
    .split(/\s+/)
    .filter((w) => w && !TITLES.has(w.toLowerCase()))
  if (words.length === 0) return '?'
  if (words.length === 1) return words[0][0].toUpperCase()
  return (words[0][0] + words[words.length - 1][0]).toUpperCase()
}

export const linesFor = (label: Label): Utterance[] =>
  utterances.filter((u) => u.speakerLabel === label)

export function talkSeconds(label: Label): number {
  return linesFor(label).reduce((sum, u) => sum + (u.end - u.start), 0)
}

/** The two longest utterances of a label, shown in chronological order. */
export function clipsFor(label: Label): Utterance[] {
  return [...linesFor(label)]
    .sort((a, b) => b.end - b.start - (a.end - a.start))
    .slice(0, 2)
    .sort((a, b) => a.start - b.start)
}

export function labelsByTalkTime(): Label[] {
  return [...LABELS].sort((a, b) => talkSeconds(b) - talkSeconds(a))
}

const pad = (n: number) => String(n).padStart(2, '0')

/** 00:01:12 */
export function hhmmss(totalSeconds: number): string {
  const s = Math.floor(totalSeconds)
  return `${pad(Math.floor(s / 3600))}:${pad(Math.floor((s % 3600) / 60))}:${pad(s % 60)}`
}

/** 01:12 */
export function mmss(totalSeconds: number): string {
  const s = Math.floor(totalSeconds)
  return `${pad(Math.floor(s / 60))}:${pad(s % 60)}`
}

/** 3m 12s, or 16s */
export function talkTimeText(totalSeconds: number): string {
  const m = Math.floor(totalSeconds / 60)
  const s = Math.round(totalSeconds % 60)
  return m > 0 ? `${m}m ${s}s` : `${s}s`
}

export function activeUtteranceId(time: number): string | null {
  let current: Utterance | null = null
  for (const u of utterances) {
    if (u.start <= time) current = u
    else break
  }
  return current ? current.id : null
}
