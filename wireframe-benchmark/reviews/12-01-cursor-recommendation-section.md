<!-- Paste-ready for the Outline doc "Which Cursor setting to use for Design work in Figma".
     0) New title: "Which Cursor setting to use for design work, and a suggestion for the top models"
     Headings to rename in Outline:
       "The short version" -> "In short: what the test showed"
       "What I did" -> "The test in detail", and add this line right under it:
         The rest of this doc is the test behind the summary and the recommendation above: what I did, what each setting built, and the results run by run.
       "What this means for us" -> "What to use today, with the current setup"
     1) Add the one line under "The short version" (after the two paragraphs, before the table).
     2) Paste everything from "the "My recommendation" heading down, right after the short-version table (before "What I did"). -->

**My recommendation:** lock Cursor to `Auto` and allow `Opus 5.5` and the other top models again, starting with a two-week trial. Details right below the table.

---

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

---
