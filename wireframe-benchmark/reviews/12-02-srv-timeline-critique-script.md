# SRV timeline while recording · Design critique script (12-02, 17:00)

Teleprompter script for Daniel. About 4 minutes, then questions. Runs after the LSV-3 part (`12-02-lsv-3-critique-script.md`).
Figma: IMSH-MVP › page **🗣 Design critique [D]** › the two sections under the LSV-3 section: **"SRV timeline while recording · A"** and **"… · D read-only strip, B later"**.
These frames are not wired as a prototype. Walk them on the canvas, left to right (frame names T-00 to T-11).
Lines in **[brackets]** are cues, not spoken.
Backup with references (Hotjar, Descript, Riverside, Frame.io…): FigJam "Essentials x OpSpace", sections "SRV timeline · critique 12-02" and "round 2".

---

## Intro (about 40 s)

**[T-00 · text card]**

Second topic, a smaller one.
Same screen, the room view, while a recording is running.

**[T-01 · Today]**

This is what we have today.
A timeline in the middle of the screen, with the markers on it.

Two things bother me.
One: nobody knows how long the recording will run. So what does the end of this bar mean?
Two: in the MVP you can't scrub while recording. It looks draggable, and it isn't.

We put it there for one reason: to show when each marker and annotation happened.
So the real question is:
do faculty need to see where the markers fell while the session is live?

I have two answers. No, and yes.

---

## A · No overview (about 1 min 15 s)

**[T-02 · A · layout 1]**

Answer one: no.
The timeline is gone.
The counter sits on the Stop button.
The annotation input moves up, right next to Stop, and there's room for more presets under it.
The times are in the Annotations tab, newest on top.

This is what the live recorders we looked at do. Riverside, Descript, Hotjar.
A red counter, no track, and timestamped notes in a side panel.

**[T-03 · marker just added]**

One gap: if the side panel is closed, you don't see the time.
So when you add a marker, a small confirmation shows it. "Marker added at 07:30." It fades after a few seconds.

**[T-04 · after Stop]**

And when you press Stop, the timeline appears.
Now the length is known, so the bar means something.
It's the same bar as in Recordings, so that part stays familiar.

**[T-05 · A · layout 2]**

A second layout for the same idea.
The input and the presets live at the bottom of the Annotations panel, like a chat box.
Under the video there's only Stop and the counter, so the cameras get more room.
The cost: with the panel closed, you can't annotate.

---

## D · Read-only overview (about 1 min 15 s)

**[T-06 · D1 at 08:00]**

Answer two: yes, they need an overview.
Then I'd keep everything from A, and add a thin strip.
It's read-only. No handle, nothing to drag. A summary, not a player.

The open point is how the strip grows. Two ways.

First way: the strip is always the recording so far.
Here we're at 8 minutes, with three markers.

**[T-07 · D1 at 22:00]**

Same three markers at 22 minutes.
They moved left. They keep moving the whole time, just slower and slower.
The rule is simple, and the strip never shows an empty part.

**[T-08 · D2 at 08:00]**

Second way: the strip is a fixed span. 15 minutes here.
It fills up like a progress bar.

**[T-09 · D2 at 22:00]**

When it's full, it doubles once, to 30 minutes.
So the markers stay still for a long time, then jump once.
The cost: the empty part can look like "time left". It isn't.

I lean towards the first one, because the rule is simpler. But I'm not sure, and I'd like your view.

**[T-10 · B · later]**

One note for later.
If we ever allow rewinding during a live recording, this strip gets a playhead and a LIVE badge, like YouTube live.
Not for the MVP. But D is a step towards it, and A isn't.

---

## Wrap-up (about 30 s, then discussion)

**[T-11 · Questions]**

My pick for the MVP is A, the first layout, with the confirmation and the timeline on Stop.
D only if you tell me the overview matters while live.

What I'd like from you:
1. Do faculty need to see where markers fell while live, or is the list enough?
2. In A: input next to Stop, or in the panel?
3. In D: should the markers creep, or stay still and jump?
4. Is the "Marker added at 07:30" confirmation enough when the panel is closed?
5. Is rewinding during a live recording on the roadmap?

Thanks. Let's hear it.

---

## If someone asks

- **"Why not keep it the same as Recordings?"** While live, the bar has no real end and can't be dragged. It becomes the Recordings bar the moment you press Stop.
- **"What about the event's planned length as the end?"** It only works when the recording has an event, and the slot includes setup and debrief. The counter can still show "08:00 / 60:00" when there is one.
- **"When does an annotation get its time?"** Proposal: when you start typing, not when you save. Frame.io does it that way.
- **"Which clock?"** Time since Start recording.
