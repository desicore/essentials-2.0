import { recording, utterances } from '../data'
import { downloadDocx } from '../exportDocx'
import { displayName, hhmmss, participantsText } from '../mapping'
import type { Label, Mapping } from '../types'
import { cls } from './ui'

export function ExportPreview({
  mapping,
  flash,
}: {
  mapping: Mapping
  flash: { labels: Label[]; token: number } | null
}) {
  const flashing = (l: Label) => flash?.labels.includes(l) ?? false

  const participantsLine = participantsText(mapping)

  return (
    <div className="export-wrap">
      <div className="export-head">
        <h2>Word export preview</h2>
        <button type="button" className="btn btn-secondary" onClick={() => void downloadDocx(mapping)}>
          Download .docx
        </button>
      </div>

      <div className="doc" aria-label="Word export preview">
        <h3 className="doc-title">Transcript</h3>
        <div className="doc-meta">
          <p>
            <strong>Recording:</strong> {recording.title}
          </p>
          <p>
            <strong>Event:</strong> {recording.event}
          </p>
          <p>
            <strong>Room:</strong> {recording.room}
          </p>
          <p>
            <strong>Date:</strong> {recording.date}, {recording.time}
          </p>
          <p key={flash ? `p-${flash.token}` : 'p'} className={cls(flash && 'flash')}>
            <strong>Participants:</strong> {participantsLine}
          </p>
        </div>
        <hr />
        <div className="doc-lines">
          {utterances.map((u) => {
            const f = flashing(u.speakerLabel)
            return (
              <p
                key={f && flash ? `${u.id}-${flash.token}` : u.id}
                className={cls('doc-line', f && 'flash')}
                data-label={u.speakerLabel}
              >
                <span className="doc-ts">[{hhmmss(u.start)}]</span>{' '}
                <strong>{displayName(u.speakerLabel, mapping)}:</strong> {u.text}
              </p>
            )
          })}
        </div>
      </div>
    </div>
  )
}
