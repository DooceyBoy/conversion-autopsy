# Examples

Five real diagnoses, each independently verifiable at the source URL given. None of these were built for this repo — they're real founders' real posts about their own real numbers. Cases 1-3 were sourced and diagnosed together, early. Case 4 was sourced *after* rules.md and the taxonomy were already written, as a genuine cold run against held-out material — not recalibrated against the existing four causes, which is exactly how it ended up adding a fifth cause to the taxonomy.

Case 5 was sourced and verified differently from Cases 1-4: rather than being worked through by hand against `rules.md`, it was given cold to the actual five-file folder loaded into a live Claude project, with no other editing — the diagnosis below is what the deployed tool produced, not a manual walkthrough of the rules. Two further cold-run cases testing the Scope boundary itself, rather than adding a diagnosis, are in `README.md` instead — see the note after Case 5. This is disclosed honestly in `README.md`: Cases 1-4 are real artifacts worked through by hand, not founder-confirmed live tests; Case 5 specifically is a live-tool-confirmed diagnosis on real material.

---

## Case 1 — Tryreplify (AI Google-review-reply generator)

**Input given:** an AI tool that drafts replies to Google reviews for local business owners; launched April 28, 2026; week-1 results: 0 paying customers, 2 Product Hunt upvotes ("one was mine"); no free trial, $15/month from day one; users can see an embedded demo, but "attempting to generate a reply triggers an immediate paywall requiring payment before testing the feature"; founder's own theory is distribution ("launching without an audience is not a strategy") — local business owners don't frequent Product Hunt or Indie Hackers.

**Symptom:** Zero paying customers in week one, alongside the founder's own account that traffic is "too small to read anything from yet."

**Evidence:** The founder explicitly describes the mechanism: the one action that would let a visitor experience the product doing its actual job — generating a real reply — is paywalled immediately, with no free trial and no freemium tier. The embedded demo shows the product working on canned material, not the visitor's own case.

**Primary cause:** Structural gate.

**Reasoning:** This is the case worth reading carefully precisely *because* the founder's own stated theory points somewhere else — distribution, not the product. Checked in order anyway: distribution is really a claim about acquisition volume, not about what happens to the people who *did* show up, and the brief scopes this diagnostician to start from signup/attempt, not before it. Of the people who did land on the page, the described mechanism is unambiguous — the core feature is blocked by payment before anyone can see it work on their own review, which is a structural gate regardless of how few or many people hit it. Wrong-fit acquisition doesn't fit either: nothing here describes who signed up being the wrong buyer, only that few people arrived at all — a different failure, upstream of this one.

**Confidence:** High on the cause itself — the gate is explicitly described, not inferred. Lower confidence on scale: the founder's own account gives no visitor or attempt count, so how many people this actually blocked is unknown. The cause and its evidentiary volume are two different questions; this case is strong on the first and honestly thin on the second.

**Source:** [indiehackers.com — "Show IH: I launched a SaaS with no audience. Here's what happened in the first week."](https://www.indiehackers.com/post/show-ih-i-launched-a-saas-with-no-audience-heres-what-happened-in-the-first-week-7d911dae8e)

---

## Case 2 — PostClaw (social post scheduling tool)

**Input given:** a content-scheduling tool for X, Reddit, and Threads; 19 signups in 4 days from Indie Hackers and Reddit traffic; founder's own description of the flow: "Sign up → paywall. That's it. No context, no setup, no moment where the user actually understands what they're getting."

**Symptom:** Signups happen, "most users sign up but don't subscribe" — visibly similar surface symptom to Case 1 (signup-to-paid gap).

**Evidence:** Unlike Case 1's paywall, nothing in the founder's own account describes a technical block — no feature is locked behind payment mentioned. What's described instead is an absence: no context, no setup step, no demonstrated value before the ask. The founder explicitly names the blind spot: they know the product intimately, so new users "start completely blind."

**Primary cause:** No activation path.

**Reasoning:** This is the case worth contrasting directly against Case 1, because the surface symptom is nearly identical (signup, then a paywall, then no conversion) but the mechanism is different: there's no evidence of a hard technical gate here, only an absence of guidance. Ruling out structural gate specifically because nothing in the account describes an inability to use a core feature — only a lack of orientation toward it. Ruling out wrong-fit acquisition because the traffic source (people who found the product via its own public build-in-public content on Indie Hackers/Reddit) is typically higher-intent, self-selected interest, not cold/misaligned traffic.

**Confidence:** Medium — the founder's own account is behavioral and specific ("sign up → paywall, that's it"), but there's no login/usage log confirming exactly where in that flow users actually stopped.

**Source:** [indiehackers.com — "19 users in 4 days. My onboarding is catastrophic."](https://www.indiehackers.com/post/19-users-in-4-days-my-onboarding-is-catastrophic-c31bc4cb9d)

---

## Case 3 — ClientHunter.ai (B2B AI lead-generation tool)

**Input given:** a B2B AI tool for lead generation; 500 signups in 30 days, 3 paying customers (0.6% conversion); founder's retrospective naming "I built for everyone, not someone" as the core issue; no data provided on what trial users actually did in-product.

**Symptom:** Very high signup volume, near-zero paid conversion, and — notably — no behavioral data available at all (the founder states he "didn't talk to users until week 8").

**Evidence:** The founder's positioning was "lead generation for B2B companies" — a category, not a buyer. His own retrospective question reframe is the key evidence: he was asking "what features do you want" instead of "what would make you pull out your credit card right now" — a positioning and qualification failure, not an in-product experience failure.

**Primary cause:** Wrong-fit acquisition.

**Reasoning:** This is deliberately the weakest-evidence case of the three, and the diagnosis says so. There's no login data, no usage log, nothing showing what happened *inside* the product — which means structural gate and no activation path can't be ruled out the way they were in Cases 1 and 2; there's simply no evidence about the in-product experience either way. What tips this to wrong-fit acquisition instead of a "low confidence, pick nothing" non-answer is the founder's own account of *who* signed up: broad, generic positioning attracting curiosity-driven signups rather than buyers with an active, funded problem. Signups at that volume with that conversion rate, paired with admittedly generic positioning and zero user contact before week 8, are consistent with the failure happening at acquisition, before any in-product cause could even matter.

**Confidence:** Low — this is explicitly a conditional call. What would confirm it: a usage log showing trial users who did reach core functionality and still didn't buy (would strengthen wrong-fit acquisition — they saw it and it wasn't for them). What would overturn it: a usage log showing users never reaching core functionality at all (would point to structural gate or no activation path instead, and this diagnosis would be wrong).

**Source:** [indiehackers.com — "I built a B2B AI tool. Got 500 signups in 30 days, 0 paying customers."](https://www.indiehackers.com/post/i-built-a-b2b-ai-tool-got-500-signups-in-30-days-0-paying-customers-heres-what-i-learned-14eb700b4f)

---

## Case 4 — SoonLab (AI game maker, freemium)

**Input given:** an AI game maker where users create and play simple games with prompts; 40 days post-launch; 200+ daily active users; $0 revenue; founder's own account that users "return regularly, create games, provide feedback and bug reports," and that "no paywall exists" with "no clear upgrade moment yet."

**Symptom:** Real, ongoing, repeated engagement (200+ DAU sustained over 40 days) alongside zero revenue — on the surface this could look like any of the other cases' "signups, no money," but the shape underneath is different: engagement here isn't thin or one-off, it's sustained.

**Evidence:** The founder is explicit that value is being delivered — users create games and come back — and equally explicit that no payment ask exists anywhere in that loop: *"Users can freely create and play without encountering payment prompts."* His own diagnosis names the real tension: *"Getting people to try something is not the same as getting them to pay for it."*

**Primary cause:** No monetization moment.

**Reasoning:** Checked in order against all four original causes first, and none fit. Not structural gate — there's no requirement blocking anything; if anything the opposite (nothing is gated at all). Not wrong-fit acquisition — curiosity-driven signups don't return daily for 40 days and file bug reports; that's a real, engaged audience. Not no-activation-path — the whole premise of that cause is failing to reach value, and these users plainly reached it, repeatedly. Not silent drop-off — nobody's silent; DAU is sustained, not a spike followed by a gap. What's left, and what the founder's own words confirm directly, is that the product never once asked anyone to pay. This is the case that didn't fit the original taxonomy and led to Check 2 being added, rather than being forced into "no activation path" just because both involve a freemium product.

**Confidence:** High — the absence of any monetization moment is stated directly by the founder, not inferred from the engagement numbers alone.

**Disclosure:** the same comment thread later includes a founder update — "SoonLab generated its first $50 in revenue today!" — posted after the 40-day, $0-revenue state this diagnosis is based on. That doesn't undermine the diagnosis, which correctly describes the state as posted rather than forecasting the company's future, but it's disclosed here rather than left for a reader to find on their own. See `receipts/sources.md` for the full re-verification.

**Source:** [indiehackers.com — "40 Days After Launch: 200+ Daily Active Users, But $0 Revenue"](https://www.indiehackers.com/post/40-days-after-launch-200-daily-active-users-but-0-revenue-2346836236)

---

## Case 5 — CoachDesk (client/booking/invoicing tool for personal trainers)

**Input given:** a UK solo founder shipped CoachDesk, an all-in-one tool for self-employed personal trainers to manage clients, bookings, invoicing, and workout plans, about a week prior; a handful of trial signups, zero converted; the founder's own account that none were real prospects — one signup came through a dating app and then went quiet; no data on what any trial user did inside the product; a commenter's theory that "the acquisition channel is the problem, not the product," which the founder endorsed.

**Symptom:** A handful of trial signups in the first week, zero converted to paying customers, with no data on what any of them did inside the product before going quiet.

**Evidence:** One signup came through a dating app — a channel with no plausible connection to someone in the market for a personal-trainer client/booking/invoicing tool. Beyond that, there's no usage log, login data, or in-product behavior described — only that signups happened and then stopped responding.

**Primary cause:** Wrong-fit acquisition.

**Reasoning:** Checked in order. Structural gate would require evidence of a hard block between signup and the core value moment — nothing here describes what these users could or couldn't do inside the product, so there's no basis to name a gate. No monetization moment would require evidence of real, repeated engagement with no payment ask ever appearing — again, no in-product behavior is described, so this can't be confirmed either. Wrong-fit acquisition is the one cause actually grounded in what's given: a dating-app signup for a PT-management SaaS is about as clear a signal as exists that the person who signed up was never a plausible buyer with an active, funded problem — curiosity or accident, not intent. No activation path and silent drop-off both require evidence of what happened after signup, and there is neither, so both stay unconfirmed rather than ruled in. Worth noting separately: the founder's own endorsed theory ("the acquisition channel is the problem") is a claim about traffic volume, which is out of scope for this diagnostic — it starts at the moment of signup, not before it. The fit of *who* signed up is a different, in-scope question, and the dating-app detail is direct evidence toward that, not the same claim restated.

**Confidence:** Medium. This is a conditional call, the same shape as Case 3 — one strong fit-signal (the dating-app signup) but no usage data on any of the signups to rule out structural gate or no activation path. What would confirm it: evidence that the other signups were similarly disconnected from the target buyer. What would overturn it: a usage log showing users who did attempt to reach core functionality (adding a client, building a workout plan) and stalled there.

**Source:** [indiehackers.com — "I built a SaaS for personal trainers in under a week. Turns out that was the easy part."](https://www.indiehackers.com/post/i-built-a-saas-for-personal-trainers-in-under-a-week-turns-out-that-was-the-easy-part-29c9e88209)

---

Two further real cases testing the Scope boundary itself (not diagnoses — correct `OUT OF SCOPE` refusals on real material, one of which looks in-scope at first glance) live in `README.md`'s "Try it in 60 seconds" section rather than here, to keep this file to genuine diagnoses.
