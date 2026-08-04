# Cause taxonomy — full definitions

This taxonomy is built from publicly documented SaaS activation/growth literature, not personal practitioner experience — disclosed honestly, see `README.md`. Primary concepts (the "aha moment" / activation gap) are widely covered in startup growth writing; see Sources at the bottom.

## 1. Structural gate

**Definition:** a hard requirement — payment, a missing prerequisite, a locked feature — sits between signup and the product's core value moment, such that the value moment cannot be reached at all without first clearing that requirement.

**How to recognize it in evidence:** look for a described or shown step where the user is asked to do something (usually pay, sometimes complete an unrelated setup task) *before* the product has done the thing it promises. The tell is "cannot," not "didn't" — a user who wanted to see the value literally could not, regardless of intent or guidance quality.

**How it differs from "no activation path":** a structural gate is a wall; no activation path is an empty room with no signage. Both can produce the same signup-to-zero-conversion symptom, but a gate is fixable by removing or delaying the requirement; a missing path is fixable by adding guidance — different fixes, which is exactly why the cause has to be named precisely even though this diagnostician never prescribes either fix itself.

## 2. No monetization moment

**Definition:** the mirror-opposite of a structural gate. No hard block exists — the user can and does reach the product's core value, repeatedly — but nothing in the product ever asks them to pay for it. This is a freemium-specific failure: open, unbounded access with no upgrade trigger, no paywall, no moment where continuing requires a decision.

**How to recognize it in evidence:** real, repeated engagement (return visits, created content, active use over time) combined with an explicit account that no payment prompt, paywall, or upgrade path exists yet, or that where one exists it's never actually reached in normal use.

**How it differs from a structural gate:** a structural gate is a wall placed too early, before value. This is the absence of any wall at all, even after value has been delivered many times over. Same family of question (does a structural moment exist?), opposite direction.

**Added after real testing, not designed in advance:** this cause wasn't in the original taxonomy. It was added after running a real, held-out case (`examples.md` Case 4) that didn't fit any of the original four — engaged, returning users and zero revenue, with the founder's own account explicitly ruling out a gate, wrong-fit, or lack of guidance. Rather than force that case into the nearest existing label, the taxonomy was extended by one real, distinct cause. Documented here in the same spirit as fixing a detector at the rule level rather than patching around one observed miss.

## 3. Wrong-fit acquisition

**Definition:** the person who signed up was never a plausible buyer — curiosity, not an active funded problem, drove the signup. The trial "failing" is not really a trial-experience failure; the failure already happened at acquisition.

**How to recognize it in evidence:** broad or generic positioning ("for everyone"/"for B2B companies" rather than a named buyer with a named problem), acquisition channels known for low-intent traffic relative to the product's actual price point, or a founder account describing signups as curiosity- or content-driven rather than problem-driven.

**Caution — the hardest cause to confirm without behavioral data:** it's tempting to default to this cause whenever no usage log exists, because it doesn't require behavioral evidence to sound plausible. Resist that. Per `rules.md`, naming this cause with confidence requires evidence about *who* signed up and *why*, not just an absence of evidence about what they did once inside.

## 4. No activation path

**Definition:** no hard block exists, but nothing in the product actively shows, demonstrates, or walks the user toward the value moment. The user is left to discover value alone, and most don't.

**How to recognize it in evidence:** a described flow that goes straight from signup to either a paywall or a blank/empty state, with the founder or user account confirming there was no demo, tour, sample data, or first-task nudge.

**How it differs from "no monetization moment":** here, the user never reaches real value in the first place — they're lost before the product ever proves itself. In "no monetization moment," the user *does* reach and repeat real value; what's missing is the payment ask, not the value itself. Don't conflate "nobody's paying" with "nobody's getting value" — check which one the evidence actually shows.

**Caution:** don't default to this cause just because "onboarding" is mentioned — a founder calling their own onboarding "bad" is a symptom-level self-assessment, not evidence of which specific mechanism (gate vs. no-path vs. wrong-fit) is actually responsible. Ground the cause in what's described happening, not in the founder's own diagnostic vocabulary.

## 5. Silent drop-off, no recovery

**Definition:** the user reached at least partial value — logged in more than once, touched a core feature, showed real engagement — then went quiet, with nothing in the product designed to notice that and pull them back.

**How to recognize it in evidence:** a usage log or behavior description showing genuine engagement followed by a gap, with no re-engagement email, in-app nudge, or check-in ever sent, or one sent so generic/late it couldn't plausibly have mattered.

**How it differs from "no monetization moment":** both involve real engagement. The difference is whether that engagement is ongoing (no monetization moment — still active, just never asked to pay) or stopped (silent drop-off — was active, then went quiet). Check whether the evidence shows a live, continuing pattern or a gap with nothing since.

**Note:** still not directly demonstrated in `examples.md` (five sourced cases now, none with clean evidence of engaged-then-silent specifically — the available public cases have skewed toward zero-engagement, no-monetization-ask, or wrong-fit rather than this pattern). Included here because it's a real, distinct mechanism this diagnostician should still be able to recognize if fed a case that fits it — the taxonomy shouldn't shrink to only what happened to be findable, and future updates to `examples.md` should look for a case matching this specifically before the taxonomy is called complete.

## Sources

The general "aha moment"/activation-gap framing behind this taxonomy is drawn from widely-published SaaS growth writing (Reforge, Lenny's Newsletter, and similar public sources) rather than a single citable study or personal practitioner experience — treat it as directional industry consensus, not a precise, sourced statistic, and don't restate it as more precise than that in a diagnosis.
