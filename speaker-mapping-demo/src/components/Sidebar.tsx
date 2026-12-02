import { LABELS, answerKey, speakerColors, utterances } from '../data'
import { downloadDocx } from '../exportDocx'
import { assignmentName, displayName, hhmmss, participantsText, talkSeconds, talkTimeText } from '../mapping'
import type { Label, Mapping } from '../types'
import { Avatar, Dot, cls } from './ui'

type Flash = { labels: Label[]; token: number } | null

/** Labels in the order they first speak. */
const LABELS_IN_ORDER: Label[] = [...LABELS].sort(
  (a, b) =>
    utterances.findIndex((u) => u.speakerLabel === a) - utterances.findIndex((u) => u.speakerLabel === b),
)

const SAMPLE_LINES = utterances.slice(0, 3)

function SpeakersCard({ mapping, reveal, flash }: { mapping: Mapping; reveal: boolean; flash: Flash }) {
  return (
    <section className="card side-card" aria-label="Speakers">
      <h2>Speakers</h2>
      <ul className="spk-list">
        {LABELS_IN_ORDER.map((label) => {
          const name = assignmentName(mapping[label])
          const flashing = flash?.labels.includes(label) ?? false
          return (
            <li
              key={flashing && flash ? `${label}-${flash.token}` : label}
              className={cls('spk-row', flashing && 'flash')}
            >
              <div className="spk-top">
                <Dot color={speakerColors[label]} size={12} />
                <span className="spk-label" style={{ color: speakerColors[label] }}>
                  {label}
                </span>
                <span className="spk-time">{talkTimeText(talkSeconds(label))}</span>
              </div>
              <div className="spk-person">
                <span className="spk-arrow" aria-hidden="true">
                  →
                </span>
                {name ? (
                  <>
                    <Avatar name={name} color={speakerColors[label]} size={24} />
                    <span className="spk-name">{name}</span>
                  </>
                ) : (
                  <span className="spk-none">Not named</span>
                )}
              </div>
              {reveal && <div className="spk-answer">answer: {answerKey[label]}</div>}
            </li>
          )
        })}
      </ul>
    </section>
  )
}

function WordCard({ mapping, flash }: { mapping: Mapping; flash: Flash }) {
  const flashing = (l: Label) => flash?.labels.includes(l) ?? false
  return (
    <section className="card side-card" aria-label="Word transcript">
      <h2>Word transcript</h2>
      <p className="side-note">Includes timestamps, speaker names and the participants.</p>
      <div className="sample" aria-label="Sample of the Word export">
        <p key={flash ? `p-${flash.token}` : 'p'} className={cls('sample-participants', flash && 'flash')}>
          <strong>Participants:</strong> {participantsText(mapping)}
        </p>
        {SAMPLE_LINES.map((u) => {
          const f = flashing(u.speakerLabel)
          return (
            <p
              key={f && flash ? `${u.id}-${flash.token}` : u.id}
              className={cls('sample-line', f && 'flash')}
              data-label={u.speakerLabel}
            >
              <span className="sample-ts">[{hhmmss(u.start)}]</span>{' '}
              <strong>{displayName(u.speakerLabel, mapping)}:</strong> {u.text}
            </p>
          )
        })}
      </div>
      <button type="button" className="btn btn-secondary btn-block" onClick={() => void downloadDocx(mapping)}>
        Download .docx
      </button>
    </section>
  )
}

export function Sidebar({ mapping, reveal, flash }: { mapping: Mapping; reveal: boolean; flash: Flash }) {
  return (
    <>
      <SpeakersCard mapping={mapping} reveal={reveal} flash={flash} />
      <WordCard mapping={mapping} flash={flash} />
    </>
  )
}
