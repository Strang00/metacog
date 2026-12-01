# metacog — Metacognition Atlas

**Site:** https://strang00.github.io/metacog · English by default, Russian via the switch at the top

A map of twenty metacognitive skills for an AI assistant and for the human + AI pair — what to do so that the assistant doesn't make things up, doesn't just agree with you, and doesn't lose the thread of a long conversation.

## Why

The more responsible the tasks I delegated to my AI assistant, the sharper the question became: can I rely on its conclusions, and how far can I trust it with my task? The answer I found is metacognition — the skills with which both AI and humans notice how their thinking goes and steer it. The good news: you can influence the metacognition of models even without retraining — through rules in the assistant's standing instructions. This site collects what I found: a measurable, understandable set of skills with links to research.

## What's inside

- **13 failures** — recurring kinds of AI-assistant errors: hallucination, sycophancy, verbosity, false “done”, losing the thread and others. Each page: what to do (for you and for the assistant), an example, the opposite failure if you overdo it, where the term comes from, and research findings grouped by skill.
- **20 skills** — each named by a question the assistant asks itself (“Do I have enough data?”, “How will I verify the result?”), with a ready-to-paste rule, a fail/success example and what we measured. Grouped by the moment they are needed: **F** before the turn, **P** while working, **R** after the turn, **G** between cycles (Zimmerman's self-regulation phases plus a learning loop).
- **Atlas views** — links between failures and skills, rings, the skill wheel, and a coverage matrix that shows where the map has gaps.
- **Prompts** — a quick start (rules into ChatGPT, Claude or Claude Code in five minutes) and a breakdown of well-known system prompts by skill.
- **Measurements** — a pilot run: 28 trap scenarios × 2 attempts on one model (Claude Opus 5.5 in Claude Code), our rule set against plain Claude Code. It's a signal, not proof; every number says what it rests on.

## The frame

A skill here is not a hidden property of the model. It is a question-rule in the assistant's standing instructions plus a trap that checks the rule fires. Metacognition belongs to the system — model + its rules and memory + the human who sets tasks and corrects. Claims carry their status: [fact], [inference] or [assumption], and each source says what was actually read (full text or abstract).

## Run locally

A static site with no build step: open `index.html` in a browser.

## Layout

- root — the home page, project pages (about, what is metacognition, sources, what's new, prompts, measurements), `style.css`, `img/`
- `skills/` — the skill list (`index.html`), the wheel, the coverage matrix and one page per skill
- `failures/` — the failure list (`index.html`), links, rings and one page per failure
- `scripts/` — data and code: skills, failures, rules, measurements, the English dictionary

## Contribute

Send a run or a trap to the benchmark repository [Strang00/metacog-bench](https://github.com/Strang00/metacog-bench), suggest a failure, skill or paper that's missing, or tell me where the site didn't convince you.

## Author

Sergey Arkhipov — software engineer, author of several systems for telecom operators; taught formal languages and software ergonomics at MIREA for twenty years; researching LLMs since 2023. [LinkedIn](https://www.linkedin.com/in/s-arkhipov) · Telegram [@strang3000](https://t.me/strang3000)

## License

Content — [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), code — MIT; the author's photo is not licensed. See [LICENSE](LICENSE).
