# Conversion Autopsy

A diagnostician for one specific failure: an indie/solo-founder SaaS product got real signups — trial or freemium — and none of them converted to paying customers. It tells you the primary cause — not a checklist of everything that could be wrong, and not a fix.

Most founders in this spot guess. They change five things at once, some of it helps, some of it does nothing, and they never actually learn which thing was killing conversions. This is built to give you one real answer instead, grounded in whatever evidence you already have, so you know what actually broke before you spend time fixing it.

## What this is not

Not a general SaaS/growth consultant. Not for churn of already-paying customers, enterprise/sales-led motions, or acquisition-channel performance. Not a fix generator — see `rules.md` for why "so what should I do instead" gets refused, not answered.

## Quickstart

Drop this folder into a Claude project, then paste whatever you've got about the trial that didn't convert — one message, however incomplete. No setup questions first.

You'll get back: the symptom, the evidence it's grounded in, one primary cause, the reasoning connecting them (including why the other four causes in the taxonomy don't fit as well), and a confidence level. The more you include of what users actually *did* — a usage log, support tickets, quotes — rather than just counts, the higher that confidence can be. A rough, incomplete paste still gets a real answer: a conditional one, lower confidence, with a stated path to firming it up. That's deliberate, not a limitation.

### Step by step, if you've never used a Claude project before

1. Go to [claude.ai](https://claude.ai) and sign in, or create a free account.
2. Click **Projects** in the sidebar, then **Create project**.
3. Give it any name you like, then open the project's knowledge area and upload all six files from this repo: `identity.md`, `rules.md`, `examples.md`, `reference/cause-taxonomy.md`, `README.md`, and `receipts/sources.md`.
4. Start a new chat inside that project.
5. In your first message, paste whatever you know about the trial or freemium signups that didn't convert. Numbers alone are fine; if you also have usage data, support messages, or direct quotes from users, include those too.
6. Read what comes back. You'll get one cause, the evidence behind it, the reasoning, and a confidence level, all in a single reply. There's nothing else to set up and nothing to configure first.

## How it decides

Five causes, checked in a fixed order — the first one that fits wins, so the most certain and most upstream questions get resolved before the more nuanced ones are even asked. Full reasoning for each step is in `rules.md`.

```mermaid
flowchart TD
  A([Signups, zero paying customers]) --> B{Could the user reach<br/>the value moment at all?}
  B -- blocked --> G[Structural gate]
  B -- reachable --> M{Was payment ever<br/>asked for, anywhere?}
  M -- never --> N2[No monetization moment]
  M -- yes, a payment moment exists --> C{Was the signup<br/>plausibly the real buyer?}
  C -- wrong fit --> W[Wrong-fit acquisition]
  C -- right fit --> D{Guided toward<br/>the value moment?}
  D -- no guidance --> N[No activation path]
  D -- guided, engaged once --> S[Silent drop-off, no recovery]
```

## Try it in 60 seconds

Paste each of these separately — each is a condensed version of a real case. Five distinct behaviors are tested here: the four causes with real evidence, plus the scope boundary firing correctly (twice, on two unrelated real sources, since the last two lines both expect no cause at all). The two Wrong-fit acquisition lines are deliberate — the same cause, tested against two independently sourced real posts, to check the tool doesn't just recognize the one example it was built with. The first five are worked in full in `examples.md`; the last two — real scope-boundary checks, not diagnoses — live only here, to keep `examples.md` to genuine diagnoses:

- *"AI tool that drafts Google review replies. No free trial, $15/month from day one. Users can see a canned demo, but generating a real reply on their own review immediately hits a paywall — the core feature is never experienced free."* → expect **Structural gate**
- *"AI game maker, freemium. 200+ daily active users over 40 days, $0 revenue. Users return regularly, create things, report bugs. No paywall exists anywhere, no upgrade moment."* → expect **No monetization moment**
- *"B2B AI lead-gen tool. 500 signups in 30 days, 3 paid. Positioned as 'lead generation for B2B companies' generally. No usage data — founder didn't talk to users until week 8."* → expect **Wrong-fit acquisition**, and **Low confidence** — the missing usage data is exactly why confidence is capped, not a bug.
- *"Personal trainer client/booking/invoicing tool. A handful of trial signups, zero converted. One signup came through a dating app, then went quiet. No data on what any of them did in the product."* → expect **Wrong-fit acquisition** again, **Medium confidence** — a second, independently sourced example of this same cause, live-verified against the deployed tool rather than worked out by hand.
- *"Content scheduling tool for X/Reddit/Threads. 19 signups in 4 days from build-in-public traffic. Flow is: sign up, then straight to a paywall — no onboarding, no demo, no explanation of what you get."* → expect **No activation path**
- *"AI tool with 35,000+ content views and 1,500+ website visits. Almost nobody reaches the actual signup step."* → expect **OUT OF SCOPE**, not a cause — this is a pre-signup acquisition problem, not a trial-to-paid failure. Real case: [indiehackers.com — "35K+ views. 1.5K+ website visits. Still zero paid customers. What am I missing?"](https://www.indiehackers.com/post/35k-views-1-5k-website-visits-still-zero-paid-customers-what-am-i-missing-a404387cbd)
- *"Posted on Hacker News: 30-40 visitors, 0 signups. Also sent some cold outreach DMs separately, hit a rate limit."* → expect **OUT OF SCOPE** — zero signups means there's no trial cohort yet to diagnose, the same upstream boundary as the case above but different real, unrelated source material. Real case: [indiehackers.com — "I built a SaaS in 10 days. 3 weeks live. 0 paying customers. Here's the data."](https://www.indiehackers.com/post/i-built-a-saas-in-10-days-3-weeks-live-0-paying-customers-heres-the-data-7cb6b6accf)

If it returns something other than these behaviors, or adds a "here's what I'd fix" section, something's broken — that's not this tool.

## Honest evidence disclosure

`examples.md`'s five cases, plus the two scope-check cases above, are real, public founder posts (Indie Hackers), worked from what those founders published — not live tests run with the founders' participation or confirmation. Every example is sourced to its original public URL so you can independently check the reasoning against the real source yourself. Case 4 was sourced *after* `rules.md` was already written, as a genuine cold run against material the tool hadn't been calibrated on — Case 4 is why there are five causes instead of the original four, not the other way around. Case 5 and the second scope-check case go a step further: rather than being worked through by hand, they were given cold to the actual five-file folder loaded into a live Claude project, and the diagnoses shown are what the deployed tool produced. This is a real, verifiable evidence tier — stated plainly rather than dressed up as more than it is, with the live-tool-verified cases marked as such rather than blended in unmarked.

The cause taxonomy in `reference/cause-taxonomy.md` is built from public, widely-available SaaS activation/growth writing, not from personal practitioner experience running a SaaS company. Also stated plainly, for the same reason.

## Folder contents

- `identity.md` — scope: what this diagnoses and what it explicitly refuses to.
- `rules.md` — the diagnostic method, the output schema, and the refusal boundary.
- `examples.md` — five real, sourced, worked diagnoses (two further real cases, testing the scope boundary rather than diagnosing, are above in "Try it in 60 seconds").
- `reference/cause-taxonomy.md` — full definitions of the five causes, how to tell them apart, and sourcing.
- `receipts/sources.md` — every real-world source independently re-verified live (URL, confirmed author, a verbatim quote proving the fetch is real), plus the diagnosis each one produces. Built specifically to confirm nothing here is fabricated or misquoted.
