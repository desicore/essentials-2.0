# LSV-3 · Link a recording to an event, create a new event (12-02)

Figma file **IMSH-MVP** `dbJVpAusLJCtreiz0jlEh3`, page **🎬 Live & room view [D]** (`1749:8314`).
For the talk with Patrik (12-03) and the design critique.

## How to run

One chat per line. Run E0+E1 first and review it (A and B clone from it). Then E2 and E3 can run in two chats at the same time. E4 last.

Model: **GPT-5.6 Sol · High** (or the strongest non-Opus model in your picker; Sonnet 5.5 · High also works). Fix patches: Sonnet 5.5 · Medium.

```
Read @wireframe-benchmark/reviews/12-02-lsv-3-event-link-create.md. Apply "Shared rules", then run ONLY section "E0 · Section and cards".
```
```
Read @wireframe-benchmark/reviews/12-02-lsv-3-event-link-create.md. Apply "Shared rules", then run ONLY section "E1 · Shared: enter the room, link an event".
```
```
Read @wireframe-benchmark/reviews/12-02-lsv-3-event-link-create.md. Apply "Shared rules", then run ONLY section "E2 · Option A: quick create".
```
```
Read @wireframe-benchmark/reviews/12-02-lsv-3-event-link-create.md. Apply "Shared rules", then run ONLY section "E3 · Option B: full create".
```
```
Read @wireframe-benchmark/reviews/12-02-lsv-3-event-link-create.md. Apply "Shared rules", then run ONLY section "E4 · Prototype links".
```

---

## Goal

Show Patrik and the critique **three worked options as complete flows**:

1. **Room card behaviour + linking** (shared by both options): clicking a room card enters the room. Linking to any event works from the room view and from Recordings.
2. **Option A · quick create**: a short form inside the sheet the user is already in. "Create and link".
3. **Option B · full create**: the full event page (same layout as OpSpace's New event page), opened with a way back. "Create event and go back".

Each option is **one row that walks every entry point** (Start recording sheet → room view → Recordings). Do not show one option per entry point; that was the misleading part of the first version.

## Decisions already made (do not change)

- Clicking a room card = **enter the room**. No event form or side panel in front of it. Entering does **not** start a recording.
- "Start recording" is a separate button.
- A recording can be linked to **any** event, not only one within 5 minutes. Linking never changes the event's planned time.
- Design for sim-center staff, not power users: no keyboard shortcuts, no multi-select in this flow.
- One product for the user. Never show the words "OpSpace", "Essentials" or "LearningSpace" in the UI. The event page is simply "Events › New event".
- A recording with no event says **"No event"** (field value, chip) or **"Recording without an event"** (noun). Never "ad hoc" anywhere in UI copy.

## Shared rules

- **Never edit or move existing frames.** Clone what you need. All new work goes inside one new Section (made in E0). Nothing outside it changes.
- Reuse the file's existing components and Astryx components (buttons, inputs, selects, chips, sheets, side nav, table rows, badges, "Recording banner", "File / Section bar" `2725:8675`). Do not draw new look-alikes when a component exists. If you must detach, say which and why in your final report.
- Greyscale, same look as the v2 room wall `2613:47223`. Frames 1440 × 900 unless stated. Collapsed side nav as in the source frames.
- Story data (use exactly, so every frame tells the same story):
  - Today is **Tue 19 Jan 2027, now 09:14**. Room: **Sim Room 1** (3 cameras · 2 mics).
  - Events today in Sim Room 1: **NURS 340 · Postpartum hemorrhage**, 13:00–14:00, Group B, 6 learners, Dr. Lena Brooks.
  - Event in another room: **NURS 310 · Sepsis recognition**, 10:00–11:00, Sim Room 2, Group A, 5 learners, Dr. Maya Ortiz.
  - Tomorrow: **NURS 220 · Medication safety**, Wed 20 Jan, 10:15–11:15, Sim Room 1.
  - New event typed by the user: **Airway drop-in**.
  - The recording without an event: Sim Room 1, started **09:14**; in Recordings it ran **09:14–09:41**.
- Every new frame gets a caption **under** it (14 px, grey, max 2 lines): what the user did and what they see. Every frame name starts with its ID, e.g. `A2 · Room view · Create and link`.
- Copy is short, plain English, sentence case. Primary button on the right of a sheet footer, Cancel/Back to its left.
- Finish each run with: list of frames made (ID + node id), anything you could not do, and a screenshot of the whole row.

---

## E0 · Section and cards

Make the container and the two text cards. No screens yet.

- New Section **"1c · Event link & create (LSV-3, 12-02)"** on page `1749:8314` at **x 19200, y 0**, right of section `2613:47222`. Size it to fit 4 rows (see E1–E3), roughly 13 000 × 4 800; resize at the end of each run so it hugs the content.
- Put a "File / Section bar" instance (`2725:8675`) at its left edge, Status = In progress, Title = "Event link & create", Tag = "LSV-3".
- Row labels (24 px, bold) at the start of each row: **Row 1 · Shared: enter the room, link an event**, **Row 2 · Option A · quick create**, **Row 3 · Option B · full create**.
- **Card "How to read this"** (top left, ~600 px wide): three lines: Row 1 is the same in A and B. Row 2 and Row 3 each walk all entry points with one way to create an event. Room view frames come in two variants: link only, and link + create.
- **Card "A vs B"** (next to it, ~900 px wide), a simple table:

| | A · quick create | B · full create |
|---|---|---|
| Fields | Title, date, start, end. Room comes from the recording. | Every event field: participants, rooms, scenario, learning objectives, SPs, equipment. |
| Where the user stays | In the sheet they are in. | Leaves to Events › New event, comes back with one button. |
| Debrief, checklist, TV images | Not until someone adds a scenario and course. The event is marked "Details missing". | Work at once if the user fills in the scenario. |
| Clicks to a linked event | 4 | 6–8 |
| Risk | Thin events pile up. | Users drop out half-way through a long form. |

- **Card "Questions for the critique"**: (1) A recording page you leave and come back to: is there a pattern for this in the events area today? (B needs one.) (2) End time is required on the event page today. Is it required for a quick event too? (3) Can a recording exist with no event at all, or does it always get a placeholder event? (4) Room view: link only, or link + create?
- **Card "My pick"** (leave the body as the text below; Daniel edits it before the critique): *Quick create while live (Start recording sheet, room view), with "Open full event page" as the way out. Full create after the recording (Recordings), where there is no time pressure and the scenario matters for the debrief. Room view: link only.*

Done when: the Section, bar, 3 row labels and 4 cards exist, nothing else on the page moved.

---

## E1 · Shared: enter the room, link an event

Row 1. Five frames, left to right, 160 px gaps. These are the same for A and B; E2 and E3 clone from them.

**S1 · Live · room card enters the room**
Clone the v2 grid `2613:47223` and set the clone's height to 900 (clip content), so the top two card rows show. Remove the filter state if any; tab "All 11" stays selected.
- The whole card is the click target. Add a quiet **"Enter room ›"** text link at the right end of every card footer, so people can see the card is clickable.
- Show one card (Sim Room 1) in its **hover** state: darker border, pointer cursor icon over the picture.
- Card buttons after the change: Ready → "Start recording". Recording → "Stop" (remove "Open recording": entering the room does that). Needs attention → "Start recording" + "Room devices".
- Caption: Clicking a card opens the room. Nothing starts. "Start recording" on a card starts right away in that room, with no form.

**S2 · Room view · no event, ready**
Clone `1752:35244` (P3, room view with no event).
- Title "Sim Room 1". Under it the meta line: **"No event"** chip + **"Link event"** small button, then "Tue, Jan 19 · 09:14". Remove "Ad hoc recording" and "ad hoc" everywhere in this frame (also in the Participants popover: close the popover in this frame).
- Recording not started: "Start recording" button and 00:00 as in the source.
- Caption: The user is in the room. No event is fine. "Link event" is always there.

**S3 · Room view · Link event sheet (link only)**
Same room view, now recording (REC 00:12:40, "Stop recording"), with a right-hand sheet **"Link event"** (480 wide, same sheet style as `1752:18431`):
- Subtitle: "The recording keeps running."
- Search field "Search all events".
- Group **"Today in Sim Room 1"**: NURS 340 · Postpartum hemorrhage · 13:00–14:00 · Group B · 6 learners (selected).
- Group **"Other rooms and days"** (shown because the user typed "NURS"): NURS 310 · Sepsis recognition · 10:00–11:00 · Sim Room 2; NURS 220 · Medication safety · Wed 20 Jan · 10:15–11:15.
- Below the selected row, a yellow note: "Planned 13:00–14:00. This recording started 09:14. The event keeps its planned time."
- Footer: Cancel · **Link event**. Above the footer, small grey line: "Need a new event? Create it in Recordings after the session."
- Caption: Any event can be linked, also a later one or one in another room. The event's time does not change.

**S4 · Room view · linked**
After "Link event": meta line shows **"NURS 340 · Postpartum hemorrhage"** · "Planned 13:00–14:00 · Started 09:14" · small **"Change"** link. Participants button shows "6 learners". Checklist tab shows the Postpartum hemorrhage checklist title (other content from the source).
- Caption: The header shows the plan and the real start side by side. "Change" fixes a wrong link.

**S5 · Recordings · No event row**
Clone `1752:17702` (Recordings list).
- Add a top row: **19 Jan 2027 · "Sim Room 1 · No event"** · Sim Room 1 · — · — · 00:27:10. In the Title cell, after the title: **"Link event"** small button.
- Change the existing row "No event · Skills Lab 1" to "Skills Lab 1 · No event" with the same "Link event" button.
- Show the "Link event" menu open on the top row with two items: **"Link an existing event"** (sub: "Pick from Events") and **"Create a new event"** (sub: "Date, time and room come from this recording").
- Caption: After the session there is no time pressure. A recording without an event can be linked or get a new event.

Also fix in place **inside your new frames only**: no "Ad hoc" text anywhere. (The old P3/P4 frames still say "Ad hoc recording"; leave them, list them in your report.)

Done when:
- [ ] 5 frames S1–S5 in Row 1, captions under each, IDs in names.
- [ ] Search the Section for "ad hoc" / "Ad hoc": zero hits.
- [ ] S1 has "Enter room ›" on every card and no "Open recording" button.
- [ ] S3 shows events from today, another room and another day, and the time note.
- [ ] Source frames `2613:47223`, `1752:35244`, `1752:17702` unchanged.

**Review gate: stop here and send the screenshot to Claude before E2/E3.**

---

## E2 · Option A: quick create

Row 2. Clone from Row 1 and from the Start recording sheet `1752:18339`. Five frames.

The quick form copies the **Event details** block of the event page (see E3): same field names, same order, only the required ones.

**A1 · Start recording · Event field open**
Clone `1752:18339`. Room Sim Room 1 selected. The **Event** field is open as a dropdown:
- First item, selected: **"No event"**, sub "Record now. Link an event during or after the recording."
- Group "Later today in Sim Room 1": NURS 340 · Postpartum hemorrhage · 13:00–14:00.
- "Search all events…"
- Last item, divider above: **"+ New event"**.
- Caption: No event is the default. "+ New event" opens a short form in the same sheet.

**A2 · Start recording · New event (quick)**
Same sheet, content replaced:
- Back link "‹ Start recording" at the top. Title **"New event"**, subtitle "Creates an event and links this recording to it."
- Fields: **Event title*** (typed: "Airway drop-in"), **Date*** (Tue, Jan 19, 2027), **Start time*** (09:15), **End time*** (10:15). Room shown read-only: "Sim Room 1 · from this recording".
- Grey helper under the fields: "Course, scenario and learners can be added later on the event page."
- Text link: **"Open full event page"** (goes to B's page).
- Footer: Back · **Create and link**.
- Caption: Four fields, all prefilled except the title. The room's calendar is checked when the event is created.

**A3 · Start recording · linked, back in the sheet**
The Start recording sheet again. Event field shows "Airway drop-in · 09:15–10:15" with a small grey chip **"Details missing"**. Learners and Scenario fields stay optional and empty. Footer: Cancel · Start recording.
- Caption: The user is back where they were, with the new event picked.

**A4 · Room view · Link event sheet + create (variant)**
Clone S3. Replace the grey bottom line with a **"+ New event"** row at the end of the list. Show the quick form open in the sheet (same as A2, but Date/Start/End prefilled from the recording: 19 Jan, 09:14, 10:14; subtitle "The recording keeps running."). Footer: Back · **Create and link**.
- Frame name ends with "(variant: create in room view)".
- Caption: Variant. Creating from the room without leaving it. Compare with S3 (link only).

**A5 · Recordings · Create a new event (quick)**
Clone S5. The menu is closed; a right-hand sheet "New event" with the quick form, prefilled from the recording: Date 19 Jan 2027, Start 09:14, End 09:41, Room Sim Room 1 (read-only). Title typed "Airway drop-in". Link "Open full event page". Footer: Cancel · **Create and link**.
- Add a sixth frame **A6 · Recording · linked, details missing**: clone `1752:37436` (P4). Title "Sim Room 1 · Airway drop-in". "This recording" panel: Event = "Airway drop-in" + chip "Details missing"; under it a one-line yellow note: **"No scenario yet. Debrief, checklist and TV images need one."** with link **"Complete event"**. Remove "Ad hoc recording" from the title.
- Caption A6: This is the cost of quick create: the event works for linking but not yet for the debrief.

Done when:
- [ ] A1–A6 in Row 2, captions, IDs.
- [ ] Every quick form shows the same 4 fields in the same order (title, date, start, end) and a read-only room.
- [ ] "Create and link" is the primary button in A2, A4, A5.
- [ ] A6 says plainly what is missing and why it matters.
- [ ] No "ad hoc", no product names in UI copy.

---

## E3 · Option B: full create

Row 3. Five frames. Build the event page **from the screenshots in the FigJam board "Essentials x OpSpace"** (`KStutzzTvN5ENoWJPj07Zg`), section **"OpSpace new event workflow"** (`43:2509`) and **"Events module"** (`43:2567`). Copy their layout and field order, but build it with this file's Astryx components and side nav. Do not paste the screenshots into the frames.

The event page, top to bottom (centred column ~720 wide):
- Breadcrumb "Events › New event".
- Card **Event details** ("Title, schedule, and who is part of this event."): Event title*, Date*, Start time* | End time*, Set-up | Tear-down (None), Participants ("Add faculty, learners, cohorts, or email…") + "+ Add optional attendees", Labels.
- Card **Rooms** with "+ Add room": Room 1 = select.
- Button **"+ Add sections"** (menu: Attachments, Learning objectives, Standardized patients, Scenario, Special equipment).
- Footer bar: "Find a time" (left) · Cancel · primary button (text per frame below).

The way back: a full-width **return bar** at the top of the content (above the breadcrumb), light blue-grey fill, one line: text + button on the right. This is the new pattern to discuss in the critique.

**B1 · Start recording · Event field open**
Same as A1 (clone A1 if it exists, else build it as described in A1). "+ New event" sub-line: "Opens the event page".

**B2 · Events › New event · from Start recording**
The event page. Return bar: "You're creating an event for a recording in Sim Room 1." · button **"Back to Start recording"**.
- Prefilled: Date Tue, Jan 19, 2027 · Start 09:15 · End 10:15 · Room 1 = Sim Room 1, with grey helper "From your recording" under Date and Room. Title typed "Airway drop-in".
- "+ Add sections" opened once to show **Scenario** added: a Scenario card with "Airway management · adult" selected.
- Primary button: **"Create event and go back"**.
- Caption: The full form, prefilled. One button creates the event and returns to the sheet with the event picked.

**B3 · Start recording · linked**
Like A3, but the Event field shows "Airway drop-in · 09:15–10:15" with **no** "Details missing" chip, and Scenario shows "Airway management · adult · from the event".

**B4 · Events › New event · from the room view, while recording (variant)**
Same page. Above the return bar, the existing **"Recording banner"** component (see section `1767:16448`): "Sim Room 1 · Recording 00:12:40". Return bar: "You're creating an event for the recording in Sim Room 1. It keeps recording." · button **"Back to the room"**. Prefilled Date 19 Jan, Start 09:14, End 10:14, Room Sim Room 1.
- Frame name ends with "(variant: create in room view)".
- Caption: Variant. The user leaves the live room to fill the full form. The banner shows the recording is still running.

**B5 · Events › New event · from Recordings**
Same page. Return bar: "You're creating an event for the recording from 19 Jan, 09:14–09:41, Sim Room 1." · button **"Back to the recording"**. Prefilled Date 19 Jan 2027, Start 09:14, End 09:41, Room Sim Room 1. Participants: empty. Primary: **"Create event and go back"**.
- Add **B6 · Recording · linked**: like A6 but Event = "Airway drop-in" with no chip, Scenario = "Airway management · adult", no yellow note.

Done when:
- [ ] B1–B6 in Row 3, captions, IDs.
- [ ] The event page uses the same field names and order as the FigJam screenshots.
- [ ] Every event page has the return bar with a "Back to …" button, and the primary says "Create event and go back".
- [ ] B4 shows the Recording banner.
- [ ] No product names in UI copy (the bar says "event", never "OpSpace").

---

## E4 · Prototype links

Make Row 1–3 clickable as a **Figma prototype** (Prototype tab, On click → Navigate to, Smart animate off, Instant). Starting points named **"Flow · Shared"** (S1), **"Flow · A quick create"** (A1), **"Flow · B full create"** (B1).

- S1 Sim Room 1 card → S2. S2 "Link event" → S3. S3 "Link event" → S4. S4 back arrow → S1. S5 menu "Create a new event" → A5 in flow A, B5 in flow B (make S5 copies per flow if one frame can't point two ways: name them S5a / S5b).
- A1 "+ New event" → A2 → "Create and link" → A3. A2 "Open full event page" → B2. A4 "Create and link" → S4. A5 "Create and link" → A6.
- B1 "+ New event" → B2 → "Create event and go back" → B3. B4 "Back to the room" → S4. B5 "Create event and go back" → B6.

Done when every button listed above has a link, the three flow starts exist, and presenting from "Flow · A quick create" walks A1 → A6 without dead ends.
