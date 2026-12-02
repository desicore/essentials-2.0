// Renders every utterance in src/data.ts to public/audio/<id>.m4a with the
// macOS `say` command, plus public/audio/manifest.json.
//
//   npm run audio
//
// Voices: Premium voices only (Enhanced ones are added only when the Premium
// set cannot cover two female and two male voices). Override per speaker in
// scripts/voices.json, e.g. { "Speaker 1": "Ava (Premium)" }.

import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const outDir = join(root, 'public', 'audio')

const LABELS = ['Speaker 1', 'Speaker 2', 'Speaker 3', 'Speaker 4']
const GENDER_OF_LABEL = {
  'Speaker 1': 'female',
  'Speaker 2': 'male',
  'Speaker 3': 'female',
  'Speaker 4': 'male',
}
const PREFS = {
  female: ['Ava', 'Zoe', 'Allison', 'Samantha'],
  male: ['Evan', 'Nathan', 'Tom', 'Alex'],
}

// `say -v '?'` does not report gender, so the common English voices are listed.
const FEMALE = new Set([
  'Allison', 'Ava', 'Joelle', 'Kate', 'Nicky', 'Noelle', 'Samantha', 'Serena',
  'Stephanie', 'Susan', 'Zoe', 'Karen', 'Moira', 'Tessa', 'Fiona', 'Isha',
  'Veena', 'Shelley', 'Sandy', 'Flo', 'Grandma', 'Kathy',
])
const MALE = new Set([
  'Aaron', 'Alex', 'Arthur', 'Daniel', 'Eddy', 'Evan', 'Gordon', 'Jamie',
  'Nathan', 'Oliver', 'Reed', 'Rishi', 'Tom', 'Lee', 'Rocko', 'Reed',
])

function fail(message) {
  console.error(`\nError: ${message}\n`)
  process.exit(1)
}

function run(cmd, args) {
  return execFileSync(cmd, args, { encoding: 'utf8' })
}

// 1. Voices -----------------------------------------------------------------

function listVoices() {
  const lines = run('say', ['-v', '?']).split('\n')
  const voices = []
  for (const line of lines) {
    const m = line.match(/^(.+?)\s{2,}([a-z]{2}[_-][A-Za-z]+)\s+#/)
    if (!m) continue
    const full = m[1].trim()
    const base = full.replace(/\s*\((Premium|Enhanced)\)\s*$/, '').trim()
    const tier = full.includes('(Premium)') ? 'Premium' : full.includes('(Enhanced)') ? 'Enhanced' : null
    if (!tier || !m[2].toLowerCase().startsWith('en')) continue
    const gender = FEMALE.has(base) ? 'female' : MALE.has(base) ? 'male' : null
    voices.push({ full, base, tier, gender })
  }
  return voices
}

function chooseVoices() {
  const all = listVoices()
  const premium = all.filter((v) => v.tier === 'Premium')
  const enhanced = all.filter((v) => v.tier === 'Enhanced')
  if (premium.length === 0 && enhanced.length === 0) {
    fail(
      'No Premium or Enhanced English voices found. Open System Settings > Accessibility > ' +
        'Spoken Content > System Voice > Manage Voices, download a few Premium voices, then run again.',
    )
  }

  const count = (pool, g) => pool.filter((v) => v.gender === g).length
  let pool = premium.length ? premium : enhanced
  const notes = []
  if (premium.length && (count(pool, 'female') < 2 || count(pool, 'male') < 2)) {
    pool = [...premium, ...enhanced]
    notes.push(
      `Only ${count(premium, 'female')} female and ${count(premium, 'male')} male Premium voice(s) installed; ` +
        'Enhanced voices were added to fill the gap. Download more Premium voices for a uniform result.',
    )
  }
  if (count(pool, 'female') < 2 || count(pool, 'male') < 2) {
    fail(
      `Need two female and two male English voices, found ${count(pool, 'female')} female and ` +
        `${count(pool, 'male')} male: ${pool.map((v) => v.full).join(', ')}`,
    )
  }

  const overrides = existsSync(join(root, 'scripts', 'voices.json'))
    ? JSON.parse(readFileSync(join(root, 'scripts', 'voices.json'), 'utf8'))
    : {}
  const available = new Set(all.map((v) => v.full))

  const chosen = {}
  const used = new Set()
  for (const label of LABELS) {
    const o = overrides[label]
    if (!o) continue
    if (!available.has(o)) fail(`scripts/voices.json: "${o}" for ${label} is not installed.`)
    chosen[label] = o
    used.add(o)
  }
  for (const label of LABELS) {
    if (chosen[label]) continue
    const g = GENDER_OF_LABEL[label]
    const candidates = pool.filter((v) => v.gender === g && !used.has(v.full))
    let pick = null
    for (const pref of PREFS[g]) {
      pick = candidates.find((v) => v.base === pref)
      if (pick) break
    }
    pick ??= candidates.find((v) => v.tier === 'Premium') ?? candidates[0]
    if (!pick) fail(`No unused ${g} voice left for ${label}.`)
    chosen[label] = pick.full
    used.add(pick.full)
  }
  return { chosen, notes }
}

// 2. Render -----------------------------------------------------------------

async function loadUtterances() {
  try {
    const mod = await import(pathToFileURL(join(root, 'src', 'data.ts')).href)
    return mod.utterances
  } catch (err) {
    fail(
      `Could not import src/data.ts (${err.message}). Move the utterance data to a JSON file ` +
        'and have data.ts import it.',
    )
  }
}

function lengthSeconds(file) {
  const out = run('afinfo', [file])
  const m = out.match(/estimated duration:\s*([\d.]+)\s*sec/)
  if (!m) fail(`afinfo gave no duration for ${file}`)
  return Math.round(parseFloat(m[1]) * 100) / 100
}

const utterances = await loadUtterances()
const { chosen, notes } = chooseVoices()

console.log('Voices:')
for (const label of LABELS) console.log(`  ${label}: ${chosen[label]} (${GENDER_OF_LABEL[label]})`)
for (const n of notes) console.log(`\nNote: ${n}`)
console.log()

mkdirSync(outDir, { recursive: true })
for (const f of readdirSync(outDir)) {
  if (f.endsWith('.m4a') || f === 'manifest.json') rmSync(join(outDir, f))
}

const work = join(tmpdir(), `render-audio-${process.pid}`)
mkdirSync(work, { recursive: true })

const files = {}
try {
  for (const u of utterances) {
    const txt = join(work, `${u.id}.txt`)
    const aiff = join(work, `${u.id}.aiff`)
    const m4a = join(outDir, `${u.id}.m4a`)
    writeFileSync(txt, u.text)
    run('say', ['-v', chosen[u.speakerLabel], '--data-format=BEI16@48000', '-o', aiff, '-f', txt])
    run('afconvert', ['-f', 'm4af', '-d', 'aac', '-b', '128000', aiff, m4a])
    rmSync(txt)
    rmSync(aiff)
    files[u.id] = { file: `${u.id}.m4a`, duration: lengthSeconds(m4a), speakerLabel: u.speakerLabel }
    process.stdout.write(`\r  rendered ${Object.keys(files).length}/${utterances.length}`)
  }
} finally {
  rmSync(work, { recursive: true, force: true })
}

writeFileSync(
  join(outDir, 'manifest.json'),
  JSON.stringify({ voices: chosen, utterances: files }, null, 2) + '\n',
)
console.log(`\n\nWrote ${utterances.length} files and manifest.json to public/audio/`)
