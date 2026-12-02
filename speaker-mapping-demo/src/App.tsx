import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { LABELS, recording } from './data'
import { useAudio } from './audio'
import { activeUtteranceId, displayName, emptyMapping, searchMatches } from './mapping'
import type { Assignment, Label, Mapping, Mode, Utterance } from './types'
import { SearchBar } from './components/SearchBar'
import { DemoBar } from './components/DemoBar'
import { ExportPreview } from './components/ExportPreview'
import { NameSpeakersModal } from './components/NameSpeakersModal'
import { Player } from './components/Player'
import { Transcript } from './components/Transcript'

export default function App() {
  const [mode, setMode] = useState<Mode>('A')
  const [mapping, setMapping] = useState<Mapping>(emptyMapping)
  const [reveal, setReveal] = useState(false)
  const [modalOpen, setModalOpen] = useState(false)
  const [flash, setFlash] = useState<{ labels: Label[]; token: number } | null>(null)
  const [query, setQuery] = useState('')
  const [matchIndex, setMatchIndex] = useState(0)
  const [time, setTime] = useState(0)
  const [playing, setPlaying] = useState(false)
  const audio = useAudio()
  const flashTimer = useRef<number | undefined>(undefined)
  const flashToken = useRef(0)
  const mappingRef = useRef(mapping)
  mappingRef.current = mapping

  /** Replace the mapping and flash the export lines whose name changed. */
  const applyMapping = useCallback((next: Mapping) => {
    const prev = mappingRef.current
    const changed = LABELS.filter((l) => displayName(l, prev) !== displayName(l, next))
    if (changed.length > 0) {
      flashToken.current += 1
      setFlash({ labels: changed, token: flashToken.current })
      window.clearTimeout(flashTimer.current)
      flashTimer.current = window.setTimeout(() => setFlash(null), 1100)
    }
    setMapping(next)
  }, [])

  const assign = (label: Label, a: Assignment | null) =>
    applyMapping({ ...mapping, [label]: a })

  // Fake player clock.
  useEffect(() => {
    if (!playing) return
    const id = window.setInterval(() => {
      setTime((t) => {
        const next = t + 0.25
        if (next >= recording.durationSeconds) {
          setPlaying(false)
          return recording.durationSeconds
        }
        return next
      })
    }, 250)
    return () => window.clearInterval(id)
  }, [playing])

  const activeId = activeUtteranceId(time)
  const named = LABELS.filter((l) => mapping[l]).length

  const seek = (seconds: number) => setTime(seconds)

  // Transcript search (REQ-038).
  const matches = useMemo(() => searchMatches(query, mapping), [query, mapping])
  const matchIds = useMemo(() => new Set(matches.map((m) => m.id)), [matches])
  const matchPos = matches.length > 0 ? Math.min(matchIndex, matches.length - 1) : 0
  const currentMatchId = matches[matchPos]?.id ?? null

  /** Make a match current: scroll it into view and move the player to its line. */
  const goToMatch = (list: Utterance[], index: number) => {
    if (list.length === 0) return
    const k = ((index % list.length) + list.length) % list.length
    const u = list[k]
    setMatchIndex(k)
    seek(u.start)
    document
      .querySelector<HTMLElement>(`[data-line="${u.id}"]`)
      ?.scrollIntoView({ block: 'center', behavior: 'smooth' })
  }

  const onQuery = (q: string) => {
    setQuery(q)
    setMatchIndex(0)
    goToMatch(searchMatches(q, mapping), 0)
  }

  return (
    <div className="app">
      <DemoBar
        mode={mode}
        onMode={setMode}
        onReset={() => applyMapping(emptyMapping())}
        reveal={reveal}
        onReveal={setReveal}
      />

      <header className="page-header">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <span>Recordings</span>
          <span aria-hidden="true">›</span>
          <span className="breadcrumb-current">{recording.title}</span>
        </nav>
        <h1>{recording.title}</h1>
        <dl className="meta">
          <div>
            <dt>Event</dt>
            <dd>{recording.event}</dd>
          </div>
          <div>
            <dt>Room</dt>
            <dd>{recording.room}</dd>
          </div>
          <div>
            <dt>Date</dt>
            <dd>
              {recording.date}, {recording.time}
            </dd>
          </div>
          <div>
            <dt>Length</dt>
            <dd>about 8 min</dd>
          </div>
        </dl>
      </header>

      <main className="main">
        <section className="left" aria-label="Recording">
          <Player
            time={time}
            playing={playing}
            activeId={activeId}
            mapping={mapping}
            reveal={reveal}
            onToggle={() => {
              if (!playing && time >= recording.durationSeconds) setTime(0)
              setPlaying((p) => !p)
            }}
            onScrub={seek}
          />

          <div className="card transcript-card">
            <div className="card-head">
              <h2>Transcript</h2>
              <div className="status" role="status">
                <span className="status-count">
                  {named} of {LABELS.length} speakers named
                </span>
                {mode === 'B' ? (
                  <button type="button" className="btn btn-primary" onClick={() => setModalOpen(true)}>
                    Name speakers
                  </button>
                ) : (
                  <span className="status-hint">Click a speaker name to assign a person.</span>
                )}
              </div>
            </div>
            <SearchBar
              query={query}
              index={matchPos}
              total={matches.length}
              onQuery={onQuery}
              onStep={(d) => goToMatch(matches, matchPos + d)}
            />
            <Transcript
              query={query}
              matchIds={matchIds}
              currentMatchId={currentMatchId}
              mapping={mapping}
              mode={mode}
              reveal={reveal}
              activeId={activeId}
              follow={playing}
              audio={audio}
              onSeek={seek}
              onAssign={assign}
            />
          </div>
        </section>

        <aside className="right">
          <ExportPreview mapping={mapping} flash={flash} />
        </aside>
      </main>

      {modalOpen && (
        <NameSpeakersModal
          initial={mapping}
          reveal={reveal}
          audio={audio}
          onSave={(m) => {
            applyMapping(m)
            setModalOpen(false)
          }}
          onCancel={() => setModalOpen(false)}
        />
      )}

      {audio.notice && <div className="toast">Audio not available in this browser</div>}
    </div>
  )
}
