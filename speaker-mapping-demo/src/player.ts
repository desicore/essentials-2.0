import { useCallback, useEffect, useRef, useState } from 'react'
import { recording, utterances } from './data'
import { fileFor, speakLine } from './audio'

/** Silence between two lines, like a breath in a real conversation. */
const GAP_MS = 400
const LAST = utterances.length - 1

export interface TranscriptPlayer {
  /** Seconds on the recording's clock. */
  time: number
  playing: boolean
  play: () => void
  pause: () => void
  toggle: () => void
  /**
   * Move to the line at `seconds` (its start). Keeps playing if it was
   * playing; `play: true` starts playing either way. While playing, a seek into
   * the line that is already playing is ignored unless `restart` is set.
   */
  seek: (seconds: number, opts?: { play?: boolean; restart?: boolean }) => void
}

/** Index of the line at a given time (the first line before it starts). */
function indexAt(t: number): number {
  let idx = 0
  for (let i = 0; i < utterances.length; i++) {
    if (utterances[i].start <= t) idx = i
    else break
  }
  return idx
}

const nextStart = (i: number) => (i < LAST ? utterances[i + 1].start : recording.durationSeconds)

/** Time while line `i` has played for `elapsed` s: never past the next line's start. */
const clockTime = (i: number, elapsed: number) =>
  Math.min(utterances[i].start + elapsed, nextStart(i) - 0.001)

type Run =
  | { kind: 'audio'; el: HTMLAudioElement }
  | { kind: 'speech'; startedAt: number; cancel: () => void }

/**
 * One player for the whole transcript: plays the rendered line files in order
 * (browser speech if a file fails) and keeps a clock that follows the line
 * that is playing.
 */
export function useTranscriptPlayer(): TranscriptPlayer {
  const [time, setTime] = useState(0)
  const [playing, setPlaying] = useState(false)

  const playingRef = useRef(false)
  const timeRef = useRef(0)
  // Where we are when nothing is running: a line and how far into it.
  const pos = useRef({ index: 0, elapsed: 0 })
  const run = useRef<Run | null>(null)
  const gap = useRef<number | undefined>(undefined)
  const tick = useRef<number | undefined>(undefined)
  const token = useRef(0)

  const showTime = (t: number) => {
    timeRef.current = t
    setTime(t)
  }

  const disposeRun = (r: Run | null) => {
    if (!r) return
    if (r.kind === 'audio') {
      r.el.onended = null
      r.el.onerror = null
      r.el.pause()
      r.el.removeAttribute('src')
      r.el.load()
    } else {
      r.cancel()
    }
  }

  const teardown = () => {
    window.clearTimeout(gap.current)
    disposeRun(run.current)
    run.current = null
  }

  const elapsedNow = (): number => {
    const r = run.current
    if (!r) return pos.current.elapsed
    return r.kind === 'audio' ? r.el.currentTime : (performance.now() - r.startedAt) / 1000
  }

  const stopClock = () => {
    window.clearInterval(tick.current)
    tick.current = undefined
  }

  const startClock = () => {
    if (tick.current !== undefined) return
    tick.current = window.setInterval(() => {
      if (!run.current) return
      showTime(clockTime(pos.current.index, elapsedNow()))
    }, 100)
  }

  const markPlaying = (value: boolean) => {
    playingRef.current = value
    setPlaying(value)
  }

  const finish = () => {
    stopClock()
    teardown()
    pos.current = { index: 0, elapsed: 0 }
    showTime(recording.durationSeconds)
    markPlaying(false)
  }

  /** Play line `i` from `offset` seconds, then roll on to the next line. */
  const startLine = (i: number, offset: number, reuse?: HTMLAudioElement) => {
    token.current += 1
    const mine = token.current
    teardown()

    const u = utterances[i]
    pos.current = { index: i, elapsed: offset }
    showTime(clockTime(i, offset))
    markPlaying(true)
    startClock()

    const onEnd = () => {
      if (token.current !== mine) return
      teardown()
      if (i >= LAST) {
        finish()
        return
      }
      // Silence, then the next line; the clock jumps to its start.
      pos.current = { index: i + 1, elapsed: 0 }
      gap.current = window.setTimeout(() => {
        if (token.current === mine) startLine(i + 1, 0)
      }, GAP_MS)
    }

    const speak = () => {
      if (token.current !== mine) return
      disposeRun(run.current)
      pos.current = { index: i, elapsed: 0 }
      const cancel = speakLine(u.speakerLabel, u.text, u.end - u.start, onEnd)
      run.current = { kind: 'speech', startedAt: performance.now(), cancel }
    }

    const file = fileFor(u.id)
    if (!file) {
      speak()
      return
    }
    const el = reuse ?? new Audio(file)
    el.preload = 'auto'
    if (!reuse && offset > 0) el.currentTime = offset
    el.onended = onEnd
    el.onerror = speak
    run.current = { kind: 'audio', el }
    el.play().catch((err: unknown) => {
      // A superseded or paused play() rejects with AbortError; ignore that.
      if (err instanceof DOMException && err.name === 'AbortError') return
      speak()
    })
  }

  const pause = useCallback(() => {
    if (!playingRef.current) return
    token.current += 1
    window.clearTimeout(gap.current)
    stopClock()
    const r = run.current
    if (r?.kind === 'audio') {
      // Keep the element so Play resumes from the same point in the same line.
      pos.current.elapsed = r.el.currentTime
      r.el.pause()
      showTime(clockTime(pos.current.index, pos.current.elapsed))
    } else if (r) {
      // Browser speech cannot be resumed reliably: the line restarts.
      r.cancel()
      run.current = null
      pos.current.elapsed = 0
      showTime(clockTime(pos.current.index, 0))
    }
    markPlaying(false)
  }, [])

  const play = useCallback(() => {
    if (playingRef.current) return
    if (timeRef.current >= recording.durationSeconds) {
      pos.current = { index: 0, elapsed: 0 }
    }
    const r = run.current
    if (r?.kind === 'audio') {
      run.current = null // detach, startLine reuses the element
      startLine(pos.current.index, pos.current.elapsed, r.el)
    } else {
      startLine(pos.current.index, pos.current.elapsed)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const seek = useCallback(
    (seconds: number, opts?: { play?: boolean; restart?: boolean }) => {
      const wasPlaying = playingRef.current
      const i = indexAt(seconds)
      const beforeFirst = seconds < utterances[0].start
      if (wasPlaying && !opts?.restart && !opts?.play && !beforeFirst && i === pos.current.index) return

      token.current += 1
      teardown()
      pos.current = { index: i, elapsed: 0 }
      showTime(beforeFirst ? seconds : utterances[i].start)
      if (wasPlaying || opts?.play) startLine(i, 0)
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  )

  const toggle = useCallback(() => {
    if (playingRef.current) pause()
    else play()
  }, [pause, play])

  useEffect(
    () => () => {
      token.current += 1
      stopClock()
      teardown()
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  )

  return { time, playing, play, pause, toggle, seek }
}
