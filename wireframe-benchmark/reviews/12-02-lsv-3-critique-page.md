# LSV-3 · Design critique page (12-02, 17:00)

Figma file **IMSH-MVP** `dbJVpAusLJCtreiz0jlEh3`.
Source: Section **"1c · Event link & create (LSV-3, 12-02)"** `2823:14837` on page **🎬 Live & room view [D]** `1749:8314` (E0–E4 and F1–F3 are done there).
Goal: a separate page that plays as **one linear click-through** for the design critique. Daniel clicks the obvious button on every screen and never lands somewhere unexpected.

## How to run

D0 first (it builds the page, the empty slots and all text cards). Then D1 and D2 **at the same time** in two chats.

Model: **Sonnet 5.5 · Medium** for D0, **Sonnet 5.5 · High** for D1 and D2.

```
Read @wireframe-benchmark/reviews/12-02-lsv-3-critique-page.md. Apply "Shared rules", then run ONLY section "D0 · Page, rows and text cards".
```
```
Read @wireframe-benchmark/reviews/12-02-lsv-3-critique-page.md. Apply "Shared rules", then run ONLY section "D1 · Flow 1 and Flow 2 screens and links".
```
```
Read @wireframe-benchmark/reviews/12-02-lsv-3-critique-page.md. Apply "Shared rules", then run ONLY section "D2 · Flow 3 and wrap-up screens and links".
```

---

## Shared rules

- **Never change the source Section `2823:14837` or anything else on 🎬 Live & room view [D].** Copy frames: clone the source frame, then move the clone into the target slot on the new page. The original stays where it is.
- All work happens on the new page **"🗣 Design critique [D]"**, inside its one Section. No other page changes.
- **Strictly linear prototype.** Every frame has exactly **one** clickable path forward, the one listed in its slot. After placing a clone, **remove every other prototype reaction in it** (Layout & audio, back arrows, links into the old Section, anything pointing to another page). Keep the forward link on the real button where one is listed; otherwise the whole frame is clickable.
- All links: On click → Navigate to → Instant, Smart animate off.
- Frames keep their size (1440 × 900, or 1440 × 1200 for event pages). Text cards are 1440 × 900.
- Frame names start with the slot ID, e.g. `F2-06 · A4 · Room view · create while recording`.
- Copy is short, plain English, sentence case. "Assign", never "link". Never "ad hoc", never product names in the UI.
- Finish with: slots filled (slot ID + node id), links made, anything you could not do, and a screenshot of each row at 0.25×.

## Layout

One Section **"LSV-3 · Assigning an event to a recording · critique 12-02"** at x 0, y 0 on the new page.
Four rows. Slot *n* of a row sits at **x = 200 + n × 1600**. Row tops: **Flow 1 y 300**, **Flow 2 y 1800**, **Flow 3 y 3300**, **Wrap-up y 4800**. A row label (32 px, bold) sits 80 px above each row's slot 0.

### Text card style (D0 builds all of them)

1440 × 900 frame, white fill, the file's normal type. Centred block: a small grey kicker (16 px), a title (48 px, semibold), one subtitle line (20 px, grey). Bottom right, a small grey hint "Click to continue". Nothing else.

---

## D0 · Page, rows and text cards

1. Create page **"🗣 Design critique [D]"** directly after "🎯 Demo [D]" in the page list.
2. Create the Section and the four row labels: "Flow 1 · Enter a room, assign an event", "Flow 2 · Option A · Quick create", "Flow 3 · Option B · Full create", "Wrap-up".
3. Build these text cards in their slots (kicker / title / subtitle):

| Slot | Kicker | Title | Subtitle |
|---|---|---|---|
| F1-00 | Flow 1 · shared by both options | Enter a room, assign an event | Clicking a room takes you in. Assigning an event is one step, any time. |
| F1-05 | Case 3 | After the session | A recording that never got an event. |
| F1-07 | Next | Two ways to create a new event | A · Quick create, right where you are. B · The full event page, with a way back. |
| F2-00 | Flow 2 · Option A | Quick create | A short form, right where you are. |
| F2-01 | Case 1 | Starting a recording | No event yet, so we create one. |
| F2-05 | Case 2 | Already recording, no event | Create the event from the room. |
| F2-08 | Case 3 | After the session | A recording without an event, in Recordings. |
| F2-12 | Option A in one line | Fast now, details later | Next: Option B |
| F3-00 | Flow 3 · Option B | Full create | The full event page, with a way back. |
| F3-01 | Case 1 | Starting a recording | No event yet, so we create one. |
| F3-05 | Case 2 | Already recording, no event | Create the event from the room. |
| F3-08 | Case 3 | After the session | A recording without an event, in Recordings. |
| F3-12 | Option B in one line | Slower, but complete | Next: my pick and questions |

4. Leave every other slot empty, but put a 1440 × 900 placeholder rectangle (light grey, 20 % opacity, named `Slot F2-02` etc.) in each so D1/D2 know where to drop the screens. D1/D2 delete the placeholder when they fill the slot.
5. Wrap-up row: build three 1440 × 900 cards from the content of the source cards (do not move them):
   - **W-00 · A vs B**: rebuild "Card · A vs B" `2823:14847` larger (table, 20 px text), titled "A vs B".
   - **W-01 · My pick**: from "Card · My pick" `2823:14885`, titled "My pick (for now)".
   - **W-02 · Questions**: from "Card · Questions for the critique" `2823:14879`, titled "What I'd like from you", and **add a 5th question**: "A recording can have its own scenario, and the event has one too. Which one should the debrief use?"
6. Links between text cards that D0 can already make: F1-07 → F2-00, F2-12 → F3-00, F3-12 → W-00, W-00 → W-01, W-01 → W-02 (whole card clickable).
7. Prototype starting points on the page: **"1 · Shared"** at F1-00, **"2 · Option A"** at F2-00, **"3 · Option B"** at F3-00, **"4 · Wrap-up"** at W-00. Starting at "1 · Shared" must run all the way to W-02 once D1 and D2 are done.

Done when: the page, the Section, 4 row labels, 13 text cards, 3 wrap-up cards, placeholders in every other slot, 5 links and 4 starting points exist.

---

## D1 · Flow 1 and Flow 2 screens and links

Clone each source frame into its slot (delete the slot placeholder). Then make **only** the forward link listed.

**Flow 1** (row y 300)

| Slot | Source | Forward link |
|---|---|---|
| F1-00 | (text card) | whole card → F1-01 |
| F1-01 | S1 `2831:14986` | Sim Room 1 card → F1-02 |
| F1-02 | S2 `2831:62967` | header "Assign event" → F1-03 |
| F1-03 | S3 `2836:15683` | "Assign" → F1-04 |
| F1-04 | S4a `2836:16963` | whole frame → F1-05 |
| F1-05 | (text card) | whole card → F1-06 |
| F1-06 | S5a `2845:16789` | whole frame → F1-07 (the menu is shown open; we don't follow it in Flow 1) |
| F1-07 | (text card, linked by D0) | — |

**Flow 2** (row y 1800)

| Slot | Source | Forward link |
|---|---|---|
| F2-00 | (text card) | whole card → F2-01 |
| F2-01 | (text card) | whole card → F2-02 |
| F2-02 | A1 `2849:223785` | "+ Create new event" → F2-03 |
| F2-03 | A2 `2849:224599` | "Create and assign" → F2-04 |
| F2-04 | A3 `2849:225987` | "Start recording" → F2-05 |
| F2-05 | (text card) | whole card → F2-06 |
| F2-06 | A4 `2849:226379` | "Create and assign" → F2-07 |
| F2-07 | **new**: A4b, see below | whole frame → F2-08 |
| F2-08 | (text card) | whole card → F2-09 |
| F2-09 | S5a `2845:16789` (second clone) | menu item "Create a new event" → F2-10 |
| F2-10 | A5 `2849:228747` | "Create and assign" → F2-11 |
| F2-11 | A6 `2849:231269` | whole frame → F2-12 |
| F2-12 | (text card, linked by D0) | — |

**A4b · Room view · assigned, details missing** (new frame, slot F2-07). Clone S4a `2836:16963` and change only:
- Header: event "**Airway drop-in**", time line "**Planned 09:14–10:14 · Started 09:14**", plus the same "**Details missing**" chip used in A6, then "Change event".
- People button: "**0 learners**".
- Right panel, Checklist tab: the empty state from S2 (`2831:62967`), with text "**No scenario yet. Add event details to get its checklist.**" and button "**Add event details**" (no link).
- Recording keeps running (Stop recording, 00:12:40 as in S4a).

Done when: Flow 1 and Flow 2 rows are full, each frame has exactly one forward link, and presenting from "1 · Shared" reaches F2-12 without a dead end or a side trip.

---

## D2 · Flow 3 and wrap-up screens and links

Same method as D1.

**Flow 3** (row y 3300)

| Slot | Source | Forward link |
|---|---|---|
| F3-00 | (text card) | whole card → F3-01 |
| F3-01 | (text card) | whole card → F3-02 |
| F3-02 | B1 `2849:224984` | "+ Create new event" → F3-03 |
| F3-03 | B2 `2849:229157` | "Create event and go back" → F3-04 |
| F3-04 | B3 `2849:231894` | "Start recording" → F3-05 |
| F3-05 | (text card) | whole card → F3-06 |
| F3-06 | B4 `2849:229537` | "Back to the room" → F3-07 |
| F3-07 | **new**: B4b, see below | whole frame → F3-08 |
| F3-08 | (text card) | whole card → F3-09 |
| F3-09 | S5b `2854:20579` | menu item "Create a new event" → F3-10 |
| F3-10 | B5 `2849:229909` | "Create event and go back" → F3-11 |
| F3-11 | B6 `2849:232288` | whole frame → F3-12 |
| F3-12 | (text card, linked by D0) | — |

**B4b · Room view · assigned, complete** (new frame, slot F3-07). Clone S4b `2854:20544` and change only:
- Header: event "**Airway drop-in**", time line "**Planned 09:14–10:14 · Started 09:14**" (use the times B4 shows if they differ), then "Change event". No "Details missing" chip.
- People button: "**0 learners**".
- Checklist tab: title "**Airway management · adult checklist**" (the scenario picked in B4/B2). Keep the items.

**Wrap-up row**: check the W-00 → W-01 → W-02 links from D0 exist; add any that are missing. W-02 is the end (no link).

Done when: Flow 3 is full, each frame has exactly one forward link, and presenting from "3 · Option B" reaches W-02 without a dead end or a side trip.
