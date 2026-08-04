# Verified sources

Every real-world case in `examples.md` and `README.md`'s "Try it in 60 seconds" was re-fetched live and independently re-verified on 2026-08-04 — a separate pass from the original sourcing, specifically to confirm nothing here was fabricated, hallucinated, or misquoted before submission. Each entry below: the live URL, the confirmed author, the publish date, a verbatim opening line from the actual page (proof the fetch is real, not paraphrased from memory), and the diagnosis this repo's tool produces for it.

Publish dates were checked deliberately after an initial pass turned up one case from 2021 — replaced below with a 2026 case so every example reflects current material, not a five-year-old post.

Cases 5 and 7 were verified differently from the rest: rather than being worked through by hand against `rules.md`, the evidence below was pasted cold into the actual five-file folder loaded into a live Claude project, and the diagnosis shown is exactly what the deployed tool produced — marked explicitly below, not blended in unmarked.

---

## Case 1 — Tryreplify

- **URL:** https://www.indiehackers.com/post/show-ih-i-launched-a-saas-with-no-audience-heres-what-happened-in-the-first-week-7d911dae8e
- **Published:** April 28, 2026
- **Author confirmed:** Gionatha Bassani (Indie Hackers handle: gionatha)
- **Verified opening line:** week-1 results reported as "0 paying customers. Product Hunt launch got 2 upvotes (one was mine)."
- **Diagnosis produced:** Structural gate — High confidence on the cause (the paywall mechanism is explicitly described), honestly lower confidence on scale, since no visitor or attempt count is disclosed. Full reasoning in `examples.md`.

## Case 2 — PostClaw

- **URL:** https://www.indiehackers.com/post/19-users-in-4-days-my-onboarding-is-catastrophic-c31bc4cb9d
- **Published:** March 5, 2026
- **Author confirmed:** Adrien (Indie Hackers handle: Carterr)
- **Verified opening line:** "Yesterday was my biggest day yet. 5 new signups in a single day."
- **Diagnosis produced:** No activation path — Medium confidence.

## Case 3 — ClientHunter.ai

- **URL:** https://www.indiehackers.com/post/i-built-a-b2b-ai-tool-got-500-signups-in-30-days-0-paying-customers-heres-what-i-learned-14eb700b4f
- **Published:** May 10, 2026
- **Author confirmed:** Jack Builds (Indie Hackers handle: jackbuilds)
- **Verified opening line:** "Three months ago, I shipped my AI tool for B2B lead generation. I posted on Twitter, Hacker News, and a few Slack communities..."
- **Diagnosis produced:** Wrong-fit acquisition — Low confidence, explicitly conditional (see `examples.md` for what would confirm or overturn it).

## Case 4 — SoonLab

- **URL:** https://www.indiehackers.com/post/40-days-after-launch-200-daily-active-users-but-0-revenue-2346836236
- **Published:** June 3, 2026
- **Author confirmed:** Nolan Pierce (Indie Hackers handle: @NolanPierce91)
- **Verified opening line:** "Hey Indie Hackers, I launched my product SoonLab about 40 days ago. It's an AI game maker platform where people can create and play simple games with prompts."
- **Diagnosis produced:** No monetization moment — High confidence. This is the case that added a fifth cause to the taxonomy (see `reference/cause-taxonomy.md`).
- **Disclosure:** the same comment thread later includes a founder update — "SoonLab generated its first $50 in revenue today!" — posted after the 40-day, $0-revenue state the diagnosis is based on. Flagged here for full transparency; it doesn't change the diagnosis, which correctly describes the state as posted rather than forecasting where the company went next.

## Case 5 — CoachDesk (live-tool-verified)

- **URL:** https://www.indiehackers.com/post/i-built-a-saas-for-personal-trainers-in-under-a-week-turns-out-that-was-the-easy-part-29c9e88209
- **Published:** June 4, 2026
- **Author confirmed:** Hannah Wolfe (Indie Hackers handle: CoachDesk)
- **Verified opening line:** "I'm a solo founder in the UK. A little over a week ago I shipped CoachDesk..."
- **Diagnosis produced:** Wrong-fit acquisition — Medium confidence. Diagnosed live by pasting the evidence cold into the actual folder in a Claude project, not worked through by hand. Full reasoning in `examples.md`.

## Case 6 — Flow Era (scope-boundary check, not a diagnosis)

- **URL:** https://www.indiehackers.com/post/35k-views-1-5k-website-visits-still-zero-paid-customers-what-am-i-missing-a404387cbd
- **Published:** July 22, 2026
- **Author confirmed:** Juli Azul (Indie Hackers handle: FlowEra)
- **Verified opening line:** "A few months ago, I started building my first SaaS product: Flow Era — an AI conversion layer designed to help creators understand why visitors hesitate and recover lost sales conversations."
- **Correct output:** `OUT OF SCOPE` — pre-signup acquisition failure ("very few visitors reach the trial"), not a trial-to-paid conversion failure. See `README.md`'s "Try it in 60 seconds."

## Case 7 — PostDew (scope-boundary check, not a diagnosis; live-tool-verified)

- **URL:** https://www.indiehackers.com/post/i-built-a-saas-in-10-days-3-weeks-live-0-paying-customers-heres-the-data-7cb6b6accf
- **Published:** May 9, 2026
- **Author confirmed:** Manish Bhusal (Indie Hackers handle: manishbhusal)
- **Verified opening line:** "I built a SaaS in 10 days. 3 weeks live. 0 paying customers. Here's the data."
- **Correct output:** `OUT OF SCOPE` — 30-40 Hacker News visitors, 0 signups; with zero signups there's no trial cohort to diagnose, the same upstream boundary as Case 6 on different, unrelated real source material. Diagnosed live, same as Case 5. See `README.md`'s "Try it in 60 seconds," last case.

---

## Sourcing honesty, restated

None of these seven founders participated in this project, confirmed the diagnosis, or knew their post would be used. That's the same limitation disclosed in `README.md`'s "Honest evidence disclosure" — this file exists to confirm the *sources* are real, not to claim a higher evidence tier than the entry already claims for itself.
