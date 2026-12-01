# Which Cursor setting to use for design work, and a suggestion for the top models

Daniel Brassnyo · tested 22 Nov 2026, usage data from Cursor's team export (25 Nov)

## In short: what the test showed

Use **Auto · Intelligence** for design work in Figma. In our test it was as good as picking Sonnet 5.5 High by hand, it was a bit faster, and it cost about a third less per build.

Don't use **Auto · Cost** for this. It is very cheap, but it left placeholder text and broken layouts, and its own report said everything had passed.

**My recommendation:** lock Cursor to `Auto` and allow `Opus 5.5` and the other top models again, starting with a two-week trial. Details right below the table.

| Setting | Model it actually ran | Quality | Avg. cost per build | Avg. time |
|---|---|---|---|---|
| Auto · Intelligence | Sonnet 5.5 High | Good, every time | $2.51 | 7m 12s |
| Auto · Balance | Sonnet 5.5 High | Good, every time | $2.83 | 7m 41s |
| Sonnet 5.5 High (picked by hand) | Sonnet 5.5 High | Good, every time | $3.87 | 9m 12s |
| Auto · Cost | not named in the log ("auto"); the run itself said Composer | Not usable | $0.41 | 3m 05s |

## My recommendation

**Lock Cursor to `Auto`, and allow `Opus 5.5` and the other top models again.** Start with a two-week trial.

1. **Lock the model picker to `Auto`.** Cursor's team settings can do this, and can limit which Auto modes people see ([Cursor help](https://cursor.com/help/account-and-billing/teams-management)). Then nobody can run the most expensive model by hand on easy work, which is why the top models were switched off.
2. **Allow the top models again**, so `Auto` can use them when a task needs it.
3. **Try it first.** One or two seats (mine is fine), two weeks in January, with a spend cap. I'd rerun this test with the top models, add a harder design task and a developer task, and report the cost per finished task.

### Why I think this works

* **`Auto` keeps the cost down.** In my test it ran the same model as picking `Sonnet 5.5 High` by hand, and cost about a third less.
* **On hard work, a stronger model is often cheaper per task, not only better.** It needs fewer steps and fewer retries, so it uses fewer tokens. The research below shows this for Anthropic, OpenAI and Google models.
* **Less back and forth.** The task in my test was within `Sonnet`'s reach. I see the gap on harder work: on 24 Nov, `Sonnet` runs kept leaving defects in component changes (an override that never applied, video tiles that lost their 16:9 shape), and it took extra fix rounds. Planning with `Sonnet` also takes a lot of back and forth.
* **Plan with a strong model, build with a cheaper one.** This is an established setup: Claude Code has a built-in mode where `Opus` plans and `Sonnet` builds ([docs](https://code.claude.com/docs/en/model-config)), and the coding tool Aider got its best benchmark score this way ([Aider](https://aider.chat/2024/09/26/architect.html)). My test shows the build half works: from a clear brief, `Sonnet` builds well. The strong model for planning is what's missing.

### What the research says

The price per token and the cost per finished task are two different things.

| **Source** | **What was compared** | **Result** |
|---|---|---|
| [Artificial Analysis](https://artificialanalysis.ai/models/releases/claude-opus-5-5), independent, 2026 | `Opus 5.5` vs `Sonnet 5.5` at max effort, on the same set of tasks | `Opus` scored higher (59 vs 55), was faster (25 vs 32 min per task) and cost the same per task ($10.04 vs $10.02), at twice the price per token. `Sonnet` needed about 50% more output tokens. |
| [Anthropic](https://www.anthropic.com/news/claude-sonnet-5-5), launch data, Sep 2026 ([charted here](https://kingy.ai/blog/claude-sonnet-5-5-vs-opus-5-5/)) | The same two models on a hard coding benchmark (Terminal-Bench 4.0) | To pass 60%, `Sonnet 5.5` needed Xhigh effort: 61.5% at $5.30 per task. `Opus 5.5` at High: 64.2% at $3.88. Better and cheaper. |
| [OpenAI](https://openai.com/index/gpt-5-6/), Jul 2026 | Their flagship `GPT-5.6 Sol` on an independent coding index | Top score with less than half the output tokens, in less than half the time and at about a third lower cost than the runner-up. |
| [Tessl](https://tessl.io/blog/why-your-gemini-bill-doesnt-match-the-model-names), independent, Jun 2026 | Google's `Gemini 3.1 Pro` vs the cheaper-per-token `Gemini 3.5 Flash`, about 3,300 paired agent runs | Same score (87.9 vs 88.6), but `Pro` cost $0.66 per task and `Flash` $1.05. `Flash` needed 39 turns, `Pro` 26. |
| [Anthropic model guide](https://www.claude.com/blog/claude-model-and-effort-level-in-claude-code) | When to pick which model | On routine work the smaller model is cheaper at the same quality. On harder multi-step work it "burns iterations", and the total cost per task can come out lower with the larger model. |

### The other side

On routine, well-defined work the mid-tier model is the cheaper choice. At default effort, `Opus 5.5` scores higher than `Sonnet 5.5` but costs 1.1 to 1.9 times more per task (same Anthropic data). That fits my test, where `Sonnet` handled the three screens well. So the top models pay off on the hard tasks, not on everything. That is the reason to let `Auto` choose, and not people.

### What I couldn't test

I don't have access to the top models in Cursor, so I couldn't demo this on our work. The research is about coding and general agent tasks, not Figma. I also don't know how often `Auto` would choose `Opus` once it's allowed. The trial would answer both.

## The test in detail

The rest of this doc is the test behind the summary and the recommendation above: what I did, what each setting built, and the results run by run.

After the expensive models were switched off on 18 Nov, I wanted to know which setting to use for design work. I gave Cursor the same job each time: build three greyscale wireframes in our Figma file (the Recordings list, a Recording page and its Debrief tab), using our component library.

I ran it in three rounds:

1. **A very detailed prompt** with node ids, build steps and checklists. This tests how well a setting follows a precise spec.
2. **A short brief** (what each screen is for, the sketches, "reuse the library"). This tests the model's own judgement.
3. **The same short brief with copying banned**, so every run had to build the screens from components. I ran every setting twice here to see whether it gives the same result again.

Every run started in a fresh chat with no follow-up fixes. Claude reviewed each result from screenshots against the same checklist (8 items, 0–2 points each). Round 1 is scored out of 14 because one item could not be checked; rounds 2 and 3 are out of 16.

## What it looked like

Most examples show the same screen, the Recording page, so you can compare them directly.

### Round 1, detailed prompt

![Auto · Intelligence, round 1](11-25-cursor-model-test-images/r1-intelligence-L6.png)

**Auto · Intelligence, 13 / 14.** Everything is there: the title, tabs, video, timeline with markers, notes and the annotation field. Sonnet 5.5 High and Balance built practically the same screen.

![Auto · Cost, round 1](11-25-cursor-model-test-images/r1-cost-L6.png)

**Auto · Cost, 7 / 14.** The page stops just below the tabs, so the video, the timeline and the notes are cut off. The title shows the date line instead of the course name, and the placeholder "Short page description" is still there. Its report said every check had passed.

### Round 2, short brief

This round left the approach to each setting, so it shows judgement best.

![Auto · Intelligence, round 2](11-25-cursor-model-test-images/r2-intelligence-L6.png)

**Auto · Intelligence, 15 / 16, the richest result of the round.** Built from library components in 7 minutes: a camera view, an annotation panel with six notes (some written by AI), the timeline and the annotation field. Its list screen has ten rows of sample recordings.

![Auto · Cost, round 2, all three screens](11-25-cursor-model-test-images/r2-cost-section.png)

**Auto · Cost, 12 / 16.** It copied our three existing wireframes in one minute and stopped. It looks tidy because it is our own earlier work. It never compared the copies with the sketches, so the list still has one "Add filter" button instead of the four filters, and the video is a grey placeholder.

The other two, without screenshots: **Sonnet 5.5 High (15 / 16)** also built from components and found the most of them on its own (search field, table cells, annotation side panel, progress bar), but took 12 minutes. **Auto · Balance (14 / 16)** copied the screens too, but then checked them against the sketches and fixed what was off, such as the four filters and the subtitle.

### Round 3, short brief with copying banned

![Auto · Intelligence, round 3](11-25-cursor-model-test-images/r3-intelligence-L6.png)

**Auto · Intelligence, 15 / 16.** Built entirely from library components: three camera views, timeline, annotation panel, breadcrumb, Download and Share. Sonnet 5.5 High built almost exactly the same screen.

![Auto · Balance, round 3](11-25-cursor-model-test-images/r3-balance-L6.png)

**Auto · Balance, 16 / 16, the best run.** The same build, but it also replaced the component's sample notes with the four notes and times from our sketch.

![Auto · Cost, round 3, first run](11-25-cursor-model-test-images/r3-cost-L6.png)

**Auto · Cost, first run, 11 / 16.** The tabs read "Tab Tab Tab", there is no breadcrumb and no annotation field, and Share and Download sit under the video with placeholder icons.

![Auto · Cost, round 3, repeat](11-25-cursor-model-test-images/r3-cost-repeat-L6.png)

**Auto · Cost, repeat, 7 / 16.** The buttons read "Button", there is no page title, and it used the live-recording banner ("Recording · 08:00 · Open recording view") on a session that has already finished.

## Results, run by run

Costs and models come from Cursor's usage log. Times come from the Cursor chats. In round 3, a cell with two numbers shows the first run and the repeat.

| Round | Setting | Time | Score | Cost |
|---|---|---|---|---|
| 1 · detailed | Sonnet 5.5 High (by hand) | 5m 55s | 13 / 14 | $2.65 |
| | Auto · Intelligence | 5m 18s | 13 / 14 | $1.82 |
| | Auto · Balance | 5m 40s | 13 / 14 | $2.09 |
| | Auto · Cost | 3m 43s | 7 / 14 | $0.63 |
| 2 · short brief | Sonnet 5.5 High (by hand) | 12m 24s | 15 / 16 | $4.95 |
| | Auto · Intelligence | 7m 10s | 15 / 16 | $2.27 |
| | Auto · Balance | 2m 11s | 14 / 16 (copied the existing screens) | $0.93 |
| | Auto · Cost | 1m 04s | 12 / 16 (copied the existing screens, changed nothing) | $0.20 |
| 3 · no copying | Sonnet 5.5 High (by hand) | 9m 08s / 9m 21s | 15 and 15 (of 16) | $3.64 / $4.23 |
| | Auto · Intelligence | 7m 17s / 9m 04s | 15 and 15 (of 16) | $2.46 / $3.49 |
| | Auto · Balance | 9m 24s / 13m 30s | 16 and 15 (of 16) | $3.36 / $4.94 |
| | Auto · Cost | 4m 43s / 2m 51s | 11 and 7 (of 16) | $0.54 / $0.27 |

In round 3 the second Balance run was blocked by a Figma rate limit (more on that below) and I reran it on its own. The blocked attempt still cost $0.63. The whole test, 17 runs, cost **$39.10**.

## What stood out

**Balance and Intelligence run the same model.** The usage log shows both used Sonnet 5.5 High in every run, the same model as picking it by hand. So the differences between these three are not about the model, but about how much work each run did. I checked our other Cursor work from 24 Nov too: Auto picked Sonnet 5.5 High there as well (seven requests).

**Intelligence used fewer tokens than picking Sonnet High by hand.** Same model, same quality, but it was cheaper in every round: $1.82 vs $2.65, $2.27 vs $4.95, and $2.46 / $3.49 vs $3.64 / $4.23. It was also faster each time. Over a day of design work, that adds up.

**Auto · Cost looks cheap but isn't.** At about $0.40 per build it costs a sixth to a tenth of the others. But in round 1 two of the three screens were cut off below the tabs, the titles were wrong and placeholder text was left in, and its report still said every check had passed. In round 3 it left "Tab Tab Tab" and "Button" labels, put a live-recording banner on a past recording, and scored 11 and then 7. Fixing that by hand costs more than the $2–3 you save per build.

**Copying is a shortcut.** When the brief allowed it (round 2), Balance and Cost copied our finished screens instead of building. Balance at least checked the copies against the sketches and fixed what was off; Cost changed nothing. That's why their round 2 times and costs are so low. Once copying was banned, Balance gave the best single run of the whole test (16 / 16).

**Repeat runs were consistent, except for Cost.** Sonnet High, Intelligence and Balance scored the same or within one point on the repeat, with mostly the same layout (the Intelligence and Balance repeats showed one camera view instead of three). Cost went from 11 to 7 and built the screens differently each time.

**Running chats in parallel.** Four runs at once (rounds 1 and 2) worked fine. Eight at once (round 3) hit the Figma tool's rate limit for my seat: one run was blocked completely and others slowed down. So keep it to about four at a time.

## What to use today, with the current setup

- **Default for Figma and design work: Auto · Intelligence.** Same quality as Sonnet 5.5 High by hand, about a third cheaper and a bit faster in this test.
- **Auto · Balance is fine too.** It ran the same model and scored the same. In this test it cost a little more than Intelligence, but the gap is small.
- **Don't use Auto · Cost for design builds.** Its output breaks and its report doesn't say so.
- **Keep checking the result in Figma.** In round 1, Cursor's own report said the broken Cost run had passed every check; only looking at the screens caught it.

## Limits worth knowing

- It's a small test: one task (three screens), one or two runs per setting per round. The cost and speed gaps were consistent, but they come from 4 builds per setting.
- Claude scored from screenshots, not by checking every layer. In round 3 it checked the Recording page for the Sonnet-based runs and all three screens for the Cost runs.
- The usage log doesn't say which run was which. I matched them by start time, setting and size; within round 3 I assumed I started the first runs before the repeats, which fits the run lengths.
- We don't know whether Auto keeps choosing Sonnet 5.5 High for other kinds of work or on other days.
- There's no Opus run: it was already switched off, so the test can't say how much better it would do.

Every run is on the Figma page "🧪 Cursor model test · 11-22" in IMSH-MVP, one section each, if you want to see the other screens.
