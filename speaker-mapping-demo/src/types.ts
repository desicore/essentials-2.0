export type Label = 'Speaker 1' | 'Speaker 2' | 'Speaker 3' | 'Speaker 4'

export interface Utterance {
  id: string
  start: number
  end: number
  speakerLabel: Label
  text: string
}

export interface Participant {
  id: string
  name: string
  role: 'Facilitator' | 'Learner'
}

export type Assignment =
  | { kind: 'participant'; id: string }
  | { kind: 'guest'; name: string }

export type Mapping = Record<Label, Assignment | null>

export type Mode = 'A' | 'B'
