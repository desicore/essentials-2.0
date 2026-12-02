# LSV-3 · Fixes before the design critique (12-02, 17:00)

Figma file **IMSH-MVP** `dbJVpAusLJCtreiz0jlEh3`, page **🎬 Live & room view [D]** (`1749:8314`), Section **"1c · Event link & create (LSV-3, 12-02)"** (`2823:14837`).
Follows `12-02-lsv-3-event-link-create.md` (E0–E4 are built). These fixes come from Daniel's [AI] annotations in that Section.

## How to run

Three chats, **all at the same time**. They touch different nodes (see "Who touches what").

Model: **Sonnet 5.5 · Medium** for F1 and F3, **Sonnet 5.5 · High** for F2.

```
Read @wireframe-benchmark/reviews/12-02-lsv-3-fixes.md. Apply "Shared rules", then run ONLY section "F1 · Wording".
```
```
Read @wireframe-benchmark/reviews/12-02-lsv-3-fixes.md. Apply "Shared rules", then run ONLY section "F2 · Room card buttons, single camera, empty checklist".
```
```
Read @wireframe-benchmark/reviews/12-02-lsv-3-fixes.md. Apply "Shared rules", then run ONLY section "F3 · 16:9 room cards behind the sheet".
```

---

## Shared rules

- Work **only inside Section `2823:14837`**. Fix its frames **in place** (these are the new LSV-3 frames, not legacy screens). Nothing outside the Section changes.
- **Keep every prototype link working.** Never delete and recreate a node that has a prototype reaction (buttons, menu items, cards). Change its label or properties instead. If you must replace a node, copy its reactions onto the new one and say so in your report.
- Change button labels through the component's text property when it has one; otherwise edit the text override. Do not detach instances.
- Keep the story data, greyscale look and components as they are. Copy is short, plain English, sentence case. Never "ad hoc", never product names in the UI.
- Do not touch the [AI] annotations.
- Finish with: what you changed (frame ID + node id), anything you could not do, and one screenshot per changed frame at 0.5×.

## Who touches what

| Chat | Touches | Does not touch |
|---|---|---|
| F1 | Text only, in every frame, the cards and captions. Plus 2 small deletions (A2 back link, A4 form heading) and 1 removed dropdown option (A1, B1). | Layout, camera grids, checklist panel, room cards in the background |
| F2 | S1 card action rows; the camera grid in the room view frames; the checklist panel in S2 | Any text outside the S2 checklist panel |
| F3 | The background `Body` of A1, A2, A3, B1, B3 | The sheet, the dim layer, any text |

---

## F1 · Wording

Daniel decided: **"assign", not "link"**. Replace across every frame, card and caption in the Section:

| Where | Now | New |
|---|---|---|
| Room view header button (S2, S3, A4) and Recordings row button (S5a, S5b, A5) | Link event | **Assign event** |
| Sheet title (S3, A4) | Link event | **Assign event** |
| Sheet primary button (S3) | Link event | **Assign** |
| Recordings row menu (S5a, S5b) | Link an existing event | **Choose an existing event** (keep the sub-line) |
| Quick create primary button (A2, A4, A5) | Create and link | **Create and assign** |
| Quick create sub-title (A2, A5) | Creates an event and links this recording to it. | **Creates an event and assigns this recording to it.** |
| Room view header, after assigning (S4a, S4b) | Change | **Change event** |
| A6 yellow note link | Complete event | **Add event details** |
| Dropdown create option (B1) | + New event | **+ Create new event** (same as A1) |
| Cards and captions | link / linked / link only / link + create | assign / assigned / assign only / assign + create |

Event field in the Start recording sheet (**A1, B1**; and A3, B3 only if they show the empty field):
- The field shows **no value**: placeholder **"Select event"** in the placeholder grey. Keep the label "Event · optional".
- Remove the dropdown option **"No event / Record now. Link an event during or after the recording."** An empty field already means no event. The list keeps: "Later today in Sim Room 1 · NURS 340 …", "Search all events…", "+ Create new event".
- Under the field (below the dropdown when open) add helper text: **"Leave empty to record without an event. You can assign one later."**
- Keep the link on "+ Create new event" (A1 → A2, B1 → B2).

Small removals:
- **A2:** delete the "‹ Start recording" link above the form. The footer "Back" stays; give it a prototype link **Back → A1** (On click, Navigate to, Instant).
- **A4:** delete the "+ New event" heading inside the form card. The card keeps its border; "Event title*" becomes its first row.

Done when: searching the Section for "link" (case-insensitive) finds only frame names and "Open full event page"-type links, no UI copy; A1 and B1 show the empty field with "Select event"; S4a/S4b say "Change event"; A6 says "Add event details".

---

## F2 · Room card buttons, single camera, empty checklist

**1. S1 room card actions** (frame `2831:14986`, every room card incl. the hover state; the Actions row is e.g. `2831:15047`):
- Daniel wants the main action **bottom right**, where the Start recording sheet also has it.
- Actions row = auto layout, space between, full card width:
  - **Left:** "Enter room ›" as a text link (as now, tertiary).
  - **Right, in this order:** any secondary button (e.g. "Room devices"), then the primary button ("Start recording", or "Stop" on a recording room) at the far right.
- Same card height and padding as now. Prototype link on the Sim Room 1 card (→ S2) must stay.

**2. Single camera view** in the room view frames: S2 `2831:62967`, S3 `2836:15683`, S4a `2836:16963`, S4b `2854:20544`, A4 `2849:226379`.
- Each has `Video box` › instance of **"SRV / Camera grid"** with variant `Layout=1 + 2`. Switch the variant to **`Layout=Single`** (component `1029:6902`, page ⚙️ Components [D]).
- The camera fills the Video box width at **16:9**, centred vertically like the current grid. Camera label "Camera 1" stays.
- All five frames, so the room view does not jump between layouts while clicking through the prototype.

**3. Empty checklist in S2** (`2831:62967`, no event yet):
- With no event there is no scenario, so no checklist. Today S2 shows the "Sepsis recognition checklist"; that contradicts A6 ("No scenario yet").
- In the right panel, Checklist tab: replace the checklist items with an empty state, centred in the panel:
  - Title: **No checklist yet**
  - Text: **Assign an event with a scenario to see its checklist.**
  - Secondary button: **Assign event** → prototype link to **S3** (On click, Navigate to, Instant).
- Remove the "All items · 7" filter and the "4 of 7 answered / Saved" row in this state. Keep the tabs and the Ehli button.
- S3 and A4: leave the panel as is (the sheet covers it).

Done when: S1 cards have the primary action at the bottom right; the five room view frames show one large 16:9 camera; S2's checklist tab shows the empty state; all existing prototype links still work.

---

## F3 · 16:9 room cards behind the sheet

Frames **A1** `2849:223785`, **A2** `2849:224599`, **A3** `2849:225987`, **B1** `2849:224984`, **B3** `2849:231894`.

- Their background (`Body`, under the `Dim` layer and the sheet) shows room cards with a grey **"Live picture"** placeholder at **622 × 140**. The room cards were already fixed to **16:9** on the v2 grid (`2613:47224`, "Live picture · 16:9", 397 × 224).
- Make every "Live picture" in these five frames **16:9 at its current width: 622 × 350**. Keep the grey fill and the centred "Live picture" label (Daniel: the placeholder look can stay).
- Let each card grow to fit; keep the card padding, header, text rows and buttons as they are. The frame clips anything that runs past 900 px.
- Same change in all five frames, so the background does not jump between A1 → A2 → A3.

Done when: all 20 "Live picture" placeholders (4 per frame) are 622 × 350, nothing overlaps, and the sheet and dim layer are untouched.
