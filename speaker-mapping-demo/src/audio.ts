import { useCallback, useEffect, useRef, useState } from 'react'
import type { Label } from './types'

export interface PlayRequest {
  key: string
  label: Label
  text: string
  /** Length of the clip in seconds; the progress bar runs for this long. */
  duration: number
}

export interface AudioController {
  current: { key: string; startedAt: number; duration: number } | null
  notice: boolean
  play: (req: PlayRequest) => void
  stop: () => void
}

const supported = () =>
  typeof window !== 'undefined' &&
  'speechSynthesis' in window &&
  typeof SpeechSynthesisUtterance !== 'undefined'

const VOICE_PREFS: Record<Label, string[]> = {
  'Speaker 1': ['Samantha', 'Ava', 'Allison', 'Susan'],
  'Speaker 2': ['Daniel', 'Aaron', 'Oliver', 'Arthur'],
  'Speaker 3': ['Karen', 'Moira', 'Tessa', 'Serena'],
  'Speaker 4': ['Rishi', 'Reed', 'Eddy', 'Alex', 'Tom', 'Aaron'],
}

// Novelty voices (robotic, comic, whispering) never get picked, neither by
// preference nor by the fallback.
const DENYLIST = [
  'Albert',
  'Bad News',
  'Bahh',
  'Bells',
  'Boing',
  'Bubbles',
  'Cellos',
  'Fred',
  'Good News',
  'Grandma',
  'Grandpa',
  'Jester',
  'Junior',
  'Kathy',
  'Organ',
  'Ralph',
  'Superstar',
  'Trinoids',
  'Whisper',
  'Wobble',
  'Zarvox',
]

const isDenied = (v: SpeechSynthesisVoice) => DENYLIST.some((d) => v.name.startsWith(d))

// Small pitch and rate differences keep voices apart when the machine has few
// English voices, while staying within a natural range.
const TUNING: Record<Label, { pitch: number; rate: number }> = {
  'Speaker 1': { pitch: 1.0, rate: 1.0 },
  'Speaker 2': { pitch: 0.92, rate: 1.04 },
  'Speaker 3': { pitch: 1.08, rate: 0.96 },
  'Speaker 4': { pitch: 0.96, rate: 0.98 },
}

let voiceMap: Partial<Record<Label, SpeechSynthesisVoice>> = {}

function resolveVoices() {
  if (!supported()) return
  const all = window.speechSynthesis
    .getVoices()
    .filter((v) => v.lang.toLowerCase().startsWith('en') && !isDenied(v))
  if (all.length === 0) return
  const used = new Set<SpeechSynthesisVoice>()
  const next: Partial<Record<Label, SpeechSynthesisVoice>> = {}
  const labels = Object.keys(VOICE_PREFS) as Label[]
  for (const label of labels) {
    for (const pref of VOICE_PREFS[label]) {
      const hit = all.find((v) => v.name.startsWith(pref) && !used.has(v))
      if (hit) {
        next[label] = hit
        used.add(hit)
        break
      }
    }
  }
  for (const label of labels) {
    if (next[label]) continue
    const spare = all.find((v) => !used.has(v))
    if (spare) {
      next[label] = spare
      used.add(spare)
    }
  }
  voiceMap = next
}

// Browser speech is only the fallback now, so its voices are looked up the
// first time it is actually needed.
let voicesReady = false
function ensureVoices() {
  if (voicesReady || !supported()) return
  voicesReady = true
  resolveVoices()
  window.speechSynthesis.addEventListener('voiceschanged', resolveVoices)
}

// Pre-rendered audio (npm run audio) lives in /audio/<utterance id>.m4a.
interface Manifest {
  utterances: Record<string, { file: string; duration: number }>
}
let manifest: Manifest | null = null
let manifestLoading: Promise<void> | null = null
function loadManifest() {
  manifestLoading ??= fetch('/audio/manifest.json')
    .then((r) => (r.ok ? (r.json() as Promise<Manifest>) : null))
    .then((m) => {
      if (m && m.utterances) manifest = m
    })
    .catch(() => {})
  return manifestLoading
}
if (typeof window !== 'undefined') void loadManifest()

// Request keys look like "line:u12" or "clip:u12"; the part after the colon is
// the utterance id.
const utteranceId = (key: string) => key.slice(key.indexOf(':') + 1)

/** URL of the rendered file for an utterance, or null when none exists. */
export function fileFor(id: string): string | null {
  if (manifest) {
    const entry = manifest.utterances[id]
    return entry ? `/audio/${entry.file}` : null
  }
  return `/audio/${id}.m4a`
}

/**
 * Read one line with browser speech (fallback for the main player). Calls
 * onDone when the speech ends, errors, or, without speech support, after
 * `duration` seconds. Returns a function that cancels it silently.
 */
export function speakLine(label: Label, text: string, duration: number, onDone: () => void): () => void {
  let finished = false
  const timers: number[] = []
  const done = () => {
    if (finished) return
    finished = true
    timers.forEach((t) => window.clearTimeout(t))
    onDone()
  }
  if (!supported()) {
    timers.push(window.setTimeout(done, duration * 1000))
    return () => {
      finished = true
      timers.forEach((t) => window.clearTimeout(t))
    }
  }
  ensureVoices()
  window.speechSynthesis.cancel()
  const utter = new SpeechSynthesisUtterance(text)
  const voice = voiceMap[label]
  if (voice) {
    utter.voice = voice
    utter.lang = voice.lang
  } else {
    utter.lang = 'en-US'
  }
  utter.pitch = TUNING[label].pitch
  utter.rate = TUNING[label].rate
  utter.onend = done
  utter.onerror = done
  // Safety net in case the browser never fires onend.
  timers.push(window.setTimeout(done, duration * 2000 + 4000))
  window.speechSynthesis.speak(utter)
  return () => {
    finished = true
    timers.forEach((t) => window.clearTimeout(t))
    window.speechSynthesis.cancel()
  }
}

export function useAudio(): AudioController {
  const [current, setCurrent] = useState<AudioController['current']>(null)
  const [notice, setNotice] = useState(false)
  const noticeShown = useRef(false)
  const token = useRef(0)
  const timers = useRef<number[]>([])
  const el = useRef<HTMLAudioElement | null>(null)
  const speechUsed = useRef(false)

  const clearTimers = () => {
    timers.current.forEach((t) => window.clearTimeout(t))
    timers.current = []
  }

  const halt = () => {
    clearTimers()
    const a = el.current
    if (a) {
      a.onplaying = null
      a.onended = null
      a.onerror = null
      a.pause()
      a.removeAttribute('src')
      a.load()
      el.current = null
    }
    if (speechUsed.current && supported()) window.speechSynthesis.cancel()
  }

  const stop = useCallback(() => {
    token.current += 1
    halt()
    setCurrent(null)
  }, [])

  // Browser speech with a timed progress bar: used when no rendered file exists
  // or it fails to load.
  const speakFallback = (req: PlayRequest, mine: number) => {
    const canSpeak = supported()
    setCurrent({ key: req.key, startedAt: performance.now(), duration: req.duration })

    let timerDone = false
    let speechDone = !canSpeak
    const finish = () => {
      if (token.current === mine && timerDone && speechDone) setCurrent(null)
    }

    timers.current.push(
      window.setTimeout(() => {
        timerDone = true
        finish()
      }, req.duration * 1000),
    )

    if (!canSpeak) {
      if (!noticeShown.current) {
        noticeShown.current = true
        setNotice(true)
        timers.current.push(window.setTimeout(() => setNotice(false), 4000))
      }
      return
    }

    ensureVoices()
    speechUsed.current = true
    window.speechSynthesis.cancel()
    const utter = new SpeechSynthesisUtterance(req.text)
    const voice = voiceMap[req.label]
    if (voice) {
      utter.voice = voice
      utter.lang = voice.lang
    } else {
      utter.lang = 'en-US'
    }
    utter.pitch = TUNING[req.label].pitch
    utter.rate = TUNING[req.label].rate
    const done = () => {
      speechDone = true
      finish()
    }
    utter.onend = done
    utter.onerror = done
    // Safety net in case the browser never fires onend.
    timers.current.push(window.setTimeout(done, req.duration * 2000 + 4000))
    window.speechSynthesis.speak(utter)
  }

  const play = useCallback((req: PlayRequest) => {
    token.current += 1
    const mine = token.current
    halt()

    const id = utteranceId(req.key)
    const entry = manifest?.utterances[id]
    if (manifest && !entry) {
      speakFallback(req, mine)
      return
    }

    const a = new Audio(`/audio/${entry ? entry.file : `${id}.m4a`}`)
    a.preload = 'auto'
    el.current = a
    setCurrent({ key: req.key, startedAt: performance.now(), duration: entry?.duration ?? req.duration })

    const fallBack = () => {
      if (token.current !== mine) return
      halt()
      speakFallback(req, mine)
    }
    // The bar starts when sound starts, and runs for the file's real length.
    a.onplaying = () => {
      if (token.current !== mine) return
      const d = Number.isFinite(a.duration) && a.duration > 0 ? a.duration : (entry?.duration ?? req.duration)
      setCurrent({ key: req.key, startedAt: performance.now(), duration: d })
    }
    a.onended = () => {
      if (token.current !== mine) return
      halt()
      setCurrent(null)
    }
    a.onerror = fallBack
    a.play().catch((err: unknown) => {
      // A superseded or stopped play() rejects with AbortError; ignore that.
      if (err instanceof DOMException && err.name === 'AbortError') return
      fallBack()
    })
  }, [])

  useEffect(
    () => () => {
      token.current += 1
      halt()
    },
    [],
  )

  return { current, notice, play, stop }
}
