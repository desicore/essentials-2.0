# SRV / Side panel · Tighten up (12-03)

Figma file **IMSH-MVP** `dbJVpAusLJCtreiz0jlEh3`, page **⚙️ Components [D]** (`675:31351`).
Target: component set **SRV / Side panel** (`605:30863`), today 8 variants (`Tab` = Annotations / Checklist / Chapters / Transcript × `Mode` = Debrief / Live).

What changes:
1. **No Chapters tab any more.** In Debrief, the annotations and the transcript are grouped by chapter. The transcript toolbar opens a chapter jump list. The source design is the exploration set **SRV / Side panel · Transcript with chapter overlay (exploration)** (`1784:13404`, variants `Overlay=Closed` `1784:13155` and `Overlay=Open` `1784:13245`).
2. **Live mode:** Transcript shows only its "comes after the recording" empty state, with no toolbar above it.
3. **Hygiene:** token-bound panel background, the Ehli toggle label on a text style, updated component descriptions. No visual change.

Result: SRV / Side panel has 6 variants (`Tab` = Annotations / Checklist / Transcript × `Mode` = Debrief / Live) plus a boolean property **Chapter list open**.

## How to run

Three chats, **one after the other** (each run builds on the previous one). Review gate after S2: Daniel compares the S2 screenshot with the exploration `1784:13404` before S3 starts.

Model for all three: **Claude Sonnet 5.5 · High**.

```
Read @wireframe-benchmark/reviews/12-03-srv-side-panel-tighten.md. Apply "Shared rules", then run ONLY section "S1 · Remove the Chapters tab".
```
```
Read @wireframe-benchmark/reviews/12-03-srv-side-panel-tighten.md. Apply "Shared rules", then run ONLY section "S2 · Transcript with chapter list".
```
```
Read @wireframe-benchmark/reviews/12-03-srv-side-panel-tighten.md. Apply "Shared rules", then run ONLY section "S3 · Annotations by chapter + hygiene".
```

---

## Shared rules

- Work on page `675:31351` (`await figma.setCurrentPageAsync(...)` once per script). The only nodes outside this page you may change are the instance swaps listed in S1.
- Touch **only** the node IDs named in your section. Do not change anything else, even if it looks wrong. Put it in your report instead.
- **Never detach an instance.** Never delete a variant before its instances are swapped (use `getInstancesAsync()` to check).
- **Read-only sources:** the exploration set `1784:13404` and its children are only cloned from, never edited or deleted.
- Do not touch Dev Mode annotations or comments.
- Text edits: load the node's current fonts with `getStyledTextSegments(['fontName'])` before changing characters. Use the en dash `–` in time ranges.
- Keep the greyscale look. No new colours, no hardcoded hex values: when you need a colour, bind the variable named in the section.
- Visual check at the end of each run: screenshot `605:30863`, compare with the expected result in your section, fix in-scope problems once, then stop.
- End with a report of 3–5 lines: what changed (node IDs), anything you could not do and why, anything that looked wrong but was out of scope.

---

## S1 · Remove the Chapters tab

Assumes: Shared rules from this file.

**1. Move the 3 instances that still use Tab=Chapters to Tab=Transcript.**
- For each variant `711:26266` (`Tab=Chapters, Mode=Debrief`) and `711:26582` (`Tab=Chapters, Mode=Live`): run `getInstancesAsync()`, and on every instance call `setProperties({ Tab: 'Transcript' })`. Keep the instance's Mode.
- Expected: 1 instance of Debrief, 2 of Live, on the pages "✏️ Dashboard + SRV drafts · grayscale [D]" (frame "Sidepanel") and "🎬 Live & room view [D]" (frame "10 · Room view, more states"). Report each swapped instance ID, its page and its top-level frame name.

**2. Delete the two Chapters variants** `711:26266` and `711:26582`, but only after step 1 returns 0 instances for both. The set's `Tab` options must then read Annotations, Checklist, Transcript.

**3. Clean up the tab bar component set SRV / Side panel tabs (`565:28541`).**
- In each of these 5 variants, find the node named exactly `Tab · Chapters` inside the `Tabs` instance and remove it (`.remove()`). If removing throws, set `visible = false` instead and say so in the report:
  - `565:28444` Active=Annotations, Hidden=None
  - `565:28470` Active=Checklist, Hidden=None
  - `565:28540` Active=Transcript, Hidden=None
  - `1038:5539` Active=Annotations, Hidden=Chapters + Transcript
  - `1038:5578` Active=Checklist, Hidden=Chapters + Transcript
- Variant `565:28505` (Active=Chapters, Hidden=None): run `getInstancesAsync()`. Swap every instance with `setProperties({ Active: 'Transcript' })`, then delete the variant.
- Rename `1038:5539` to `Active=Annotations, Hidden=Transcript` and `1038:5578` to `Active=Checklist, Hidden=Transcript`. The `Hidden` options must then read None, Transcript.
- Set the description of `565:28541` to: `Side panel tab bar, 380 px. Text-only tabs: Annotations, Checklist, Transcript. No Chapters tab: chapters group the content in Debrief. Hidden=Transcript is for Live screens without a transcript.`

**Expected result:** `605:30863` shows 6 variants. Every tab bar reads "Annotations · Checklist · Transcript ⋯". The Transcript tab sits right after Checklist with the usual 10 px gap, and the active underline is under the active tab.

---

## S2 · Transcript with chapter list

Assumes: Shared rules from this file. S1 is done.

**1. Rebuild the content of `Tab=Transcript, Mode=Debrief` (`734:26610`) from the exploration.**
- Its `Content` frame is `734:26612`. Remove its two children `734:26613` (Fixed top) and `734:26615` (Scroll area).
- Clone `1784:13158` (Fixed top, from `Overlay=Closed`) and insert it into `734:26612` at index 0. Clone `1784:13161` (Scroll area) and insert it at index 1.
- On both clones set `layoutSizingHorizontal = 'FILL'`. On the Scroll area clone set `layoutSizingVertical = 'FILL'`. Names stay "Fixed top" and "Scroll area".
- Do not copy the exploration's tab bar (`1784:13208` is a detached frame). The variant keeps its own tab bar instance.

**2. Replace the hand-drawn chapters button with a real Button instance.**
- In the cloned Fixed top, find the frame named `Chapters button` inside `Transcript toolbar`. Note its index.
- In component set `Button` (`684:17041`), take the child named exactly `Variant=Ghost, Size=MD, State=Rest, Type=Icon Only, Elevation=none` and `createInstance()`.
- Import the list icon: `const icon = await figma.importComponentByKeyAsync('36fbcc790cca9802f8d18d6a43cdeb9bcb463d2c')` (Astryx `icon/list`). Then `button.setProperties({ 'Icon Source#6:0': icon.id })`.
- Name it `IconButton · Chapter list`. Insert it into `Transcript toolbar` at the old button's index, then remove the old `Chapters button` frame. Expected size 32 × 32, same as `IconButton · Next match` beside it.

**3. Add the chapter jump list as a toggle.**
- Clone `1784:13335` (Chapters overlay, from `Overlay=Open`) into `734:26612`. Set `layoutPositioning = 'ABSOLUTE'`, `x = 64`, `y = 54`, name `Chapter list`.
- Its white fill is hardcoded. Bind `fills[0]` to variable `VariableID:0651feba768193fa6343cdb4f27e2ece50df518d/2042:107` (the `core/background-surface` variable already used on the transcript search input) with `figma.variables.setBoundVariableForPaint`, and reassign the fills array.
- On the set `605:30863` call `addComponentProperty('Chapter list open', 'BOOLEAN', false)`. Bind the `Chapter list` clone with `componentPropertyReferences = { visible: <returned key> }`.
- The property only affects `Tab=Transcript, Mode=Debrief`. That's intended.

**4. Live transcript: hide the toolbar.**
- In `Tab=Transcript, Mode=Live` (`734:26913`), set `visible = false` on Fixed top `734:26916`. Leave the Scroll area `734:26918` and the empty state as they are.

**Expected result (review gate):**
- Transcript · Debrief with `Chapter list open = false` looks like `1784:13155`. With `true` it looks like `1784:13245`, with the jump list open under the toolbar.
- The toolbar shows the search field, ▲ ▼, and a ghost list button. The ghost button has no grey box: that's a deliberate change from the exploration.
- Transcript · Live shows only the tab bar and the centred empty state.
- Screenshot `734:26610` twice (property false and true, on a temporary instance you delete afterwards) plus `734:26913`.

---

## S3 · Annotations by chapter + hygiene

Assumes: Shared rules from this file. S1 and S2 are done and Daniel approved S2.

**1. Group the Debrief annotations by chapter (`Tab=Annotations, Mode=Debrief`, `605:30864`).**
List frame: `605:30907` (vertical auto layout, gap 8). Current children in order: `605:30960` (03:05), `605:30984` (04:12), `605:31004` (06:05), `605:31029` (07:30), `605:31049` (11:20), `605:31073` (15:40), `605:31093` (Scroll fade).

Create 4 instances of **SRV / Transcript chapter header** (`570:55527`, the same component the transcript uses). Set `layoutSizingHorizontal = 'FILL'` on each. Fill the text layers `Title` and `Range`, and insert each one directly **before** the card named:

| Insert before | Instance name | Title | Range |
|---|---|---|---|
| `605:30960` | Chapter header · Initial assessment | Initial assessment | 01:30–04:10 |
| `605:30984` | Chapter header · Spotting deterioration | Spotting deterioration | 04:10–07:30 |
| `605:31029` | Chapter header · Fluid resuscitation | Fluid resuscitation | 07:30–12:20 |
| `605:31073` | Chapter header · SBAR handoff | SBAR handoff | 12:20–18:20 |

- The first header gets height 40 (`resize(width, 40)`), the same as `1784:13253` in the exploration. The other three keep the component's height of 48.
- Briefing (00:00–01:30) has no annotations, so it gets no header. Don't add empty chapters.
- The list now overflows. If `605:31093` (Scroll fade) has `layoutPositioning === 'ABSOLUTE'`, set it `visible = true`. If it doesn't, leave it hidden and say so.
- Do not change `Mode=Live` (`605:30908`). Live has no chapters yet, so its list stays flat.

**2. Panel background on a token.**
On each of the 6 variants of `605:30863` (`605:30864`, `605:30908`, `633:32565`, `633:32980`, `734:26610`, `734:26913`), bind `fills[0]` to `VariableID:0651feba768193fa6343cdb4f27e2ece50df518d/2042:107` (`core/background-surface`, white). No visual change.

**3. Ehli toggle label on the text style.**
In SRV / Annotations toolbar (`621:12636`), the four "Ehli" text layers `621:12644`, `621:12653`, `621:12662`, `621:12671` use raw Figtree Medium 14/20. Apply the text style `Text/Label` with `setTextStyleIdAsync('S:33119aee849598d35d160482b796a71585268746,2043:49')`, the same style as the tab labels. No visual change.

**4. Description for Gabor.**
Set the description of `605:30863` to:
`Right side panel of the SRV, 380 px. Tabs: Annotations, Checklist, Transcript. Debrief: annotations and transcript are grouped by chapter (SRV / Transcript chapter header); the list button in the transcript toolbar opens the chapter jump list (property "Chapter list open", Transcript · Debrief only). Live: no chapters yet; the annotations list is flat and the transcript shows its empty state.`

**5. Report only, don't delete:**
- SRV / Chapters toolbar (`711:26209`): run `getInstancesAsync()` on its 4 variants and report the counts (expected 0 now).
- Exploration `1784:13404`: leave it. Daniel decides whether to archive it.

**Expected result:** Annotations · Debrief reads: header "Initial assessment 01:30–04:10", the 03:05 Ehli card, header "Spotting deterioration", the 04:12 and 06:05 cards, header "Fluid resuscitation", the 07:30 and 11:20 cards, header "SBAR handoff", the 15:40 card (cut off by the fade). Headers look exactly like the transcript's. All other variants look the same as after S2.
