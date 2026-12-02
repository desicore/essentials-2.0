import { Document, Packer, Paragraph, TextRun } from 'docx'
import { recording, utterances } from './data'
import { displayName, hhmmss, participantsText } from './mapping'
import type { Mapping } from './types'

export const DOCX_FILE_NAME = 'Sepsis-recognition-Debrief-transcript.docx'

const FONT = 'Calibri'

/** Same content as the on-screen export preview. */
export function buildTranscriptDocument(mapping: Mapping): Document {
  const meta = (label: string, value: string) =>
    new Paragraph({
      spacing: { after: 40 },
      children: [new TextRun({ text: `${label}: `, bold: true }), new TextRun(value)],
    })

  return new Document({
    creator: 'Essentials',
    title: `${recording.title}: Transcript`,
    styles: {
      default: { document: { run: { font: FONT, size: 22 } } },
    },
    sections: [
      {
        children: [
          new Paragraph({
            spacing: { after: 240 },
            children: [new TextRun({ text: 'Transcript', bold: true, size: 40 })],
          }),
          meta('Recording', recording.title),
          meta('Event', recording.event),
          meta('Room', recording.room),
          meta('Date', `${recording.date}, ${recording.time}`),
          meta('Participants', participantsText(mapping)),
          new Paragraph({
            spacing: { before: 120, after: 240 },
            border: { bottom: { style: 'single', size: 6, space: 1, color: 'B9C0CB' } },
          }),
          ...utterances.map(
            (u) =>
              new Paragraph({
                spacing: { after: 140 },
                children: [
                  new TextRun({
                    text: `[${hhmmss(u.start)}] ${displayName(u.speakerLabel, mapping)}:`,
                    bold: true,
                  }),
                  new TextRun({ text: ` ${u.text}` }),
                ],
              }),
          ),
        ],
      },
    ],
  })
}

export async function downloadDocx(mapping: Mapping): Promise<void> {
  const blob = await Packer.toBlob(buildTranscriptDocument(mapping))
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = DOCX_FILE_NAME
  document.body.appendChild(a)
  a.click()
  a.remove()
  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
}
