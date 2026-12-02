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
  'Speaker 4': ['Alex', 'Fred', 'Tom', 'Rishi'],
}

// Pitch and rate differences always apply, so voices still differ when the
// machine has few English voices.
const TUNING: Record<Label, { pitch: number; rate: number }> = {
  'Speaker 1': { pitch: 1.0, rate: 1.0 },
  'Speaker 2': { pitch: 0.8, rate: 1.05 },
  'Speaker 3': { pitch: 1.25, rate: 0.95 },
  'Speaker 4': { pitch: 0.6, rate: 0.9 },
}

let voiceMap: Partial<Record<Label, SpeechSynthesisVoice>> = {}

function resolveVoices() {
  if (!supported()) return
  const all = window.speechSynthesis.getVoices().filter((v) => v.lang.toLowerCase().startsWith('en'))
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

if (supported()) {
  resolveVoices()
  window.speechSynthesis.addEventListener('voiceschanged', resolveVoices)
}

export function useAudio(): AudioController {
  const [current, setCurrent] = useState<AudioController['current']>(null)
  const [notice, setNotice] = useState(false)
  const noticeShown = useRef(false)
  const token = useRef(0)
  const timers = useRef<number[]>([])

  const clearTimers = () => {
    timers.current.forEach((t) => window.clearTimeout(t))
    timers.current = []
  }

  const stop = useCallback(() => {
    token.current += 1
    clearTimers()
    if (supported()) window.speechSynthesis.cancel()
    setCurrent(null)
  }, [])

  const play = useCallback((req: PlayRequest) => {
    token.current += 1
    const mine = token.current
    clearTimers()
    const canSpeak = supported()
    if (canSpeak) window.speechSynthesis.cancel()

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
  }, [])

  useEffect(
    () => () => {
      clearTimers()
      if (supported()) window.speechSynthesis.cancel()
    },
    [],
  )

  return { current, notice, play, stop }
}
