// Generated from conversion-autopsy@master by scripts/build_cases.py.
// Static fixture: the landing page performs no API calls.
window.CONVERSION_AUTOPSY_CASES = [
  {
    "repoCase": 1,
    "name": "Tryreplify",
    "heading": "Tryreplify (AI Google-review-reply generator)",
    "output": [
      {
        "label": "Symptom",
        "value": "Zero paying customers in week one, alongside the founder's own account that traffic is \"too small to read anything from yet.\""
      },
      {
        "label": "Evidence",
        "value": "The founder explicitly describes the mechanism: the one action that would let a visitor experience the product doing its actual job — generating a real reply — is paywalled immediately, with no free trial and no freemium tier. The embedded demo shows the product working on canned material, not the visitor's own case."
      },
      {
        "label": "Primary cause",
        "value": "Structural gate."
      },
      {
        "label": "Reasoning",
        "value": "This is the case worth reading carefully precisely *because* the founder's own stated theory points somewhere else — distribution, not the product. Checked in order anyway: distribution is really a claim about acquisition volume, not about what happens to the people who *did* show up, and the brief scopes this diagnostician to start from signup/attempt, not before it. Of the people who did land on the page, the described mechanism is unambiguous — the core feature is blocked by payment before anyone can see it work on their own review, which is a structural gate regardless of how few or many people hit it. Wrong-fit acquisition doesn't fit either: nothing here describes who signed up being the wrong buyer, only that few people arrived at all — a different failure, upstream of this one."
      },
      {
        "label": "Confidence",
        "value": "High on the cause itself — the gate is explicitly described, not inferred. Lower confidence on scale: the founder's own account gives no visitor or attempt count, so how many people this actually blocked is unknown. The cause and its evidentiary volume are two different questions; this case is strong on the first and honestly thin on the second."
      }
    ],
    "sourceLabel": "indiehackers.com — \"Show IH: I launched a SaaS with no audience. Here's what happened in the first week.\"",
    "sourceUrl": "https://www.indiehackers.com/post/show-ih-i-launched-a-saas-with-no-audience-heres-what-happened-in-the-first-week-7d911dae8e",
    "id": "case-1",
    "input": "AI tool that drafts Google review replies. No free trial, $15/month from day one. Users can see a canned demo, but generating a real reply on their own review immediately hits a paywall — the core feature is never experienced free.",
    "expected": "Structural gate",
    "confidence": "High",
    "tier": "Worked diagnosis · source re-verified"
  },
  {
    "repoCase": 4,
    "name": "SoonLab",
    "heading": "SoonLab (AI game maker, freemium)",
    "output": [
      {
        "label": "Symptom",
        "value": "Real, ongoing, repeated engagement (200+ DAU sustained over 40 days) alongside zero revenue — on the surface this could look like any of the other cases' \"signups, no money,\" but the shape underneath is different: engagement here isn't thin or one-off, it's sustained."
      },
      {
        "label": "Evidence",
        "value": "The founder is explicit that value is being delivered — users create games and come back — and equally explicit that no payment ask exists anywhere in that loop: *\"Users can freely create and play without encountering payment prompts.\"* His own diagnosis names the real tension: *\"Getting people to try something is not the same as getting them to pay for it.\"*"
      },
      {
        "label": "Primary cause",
        "value": "No monetization moment."
      },
      {
        "label": "Reasoning",
        "value": "Checked in order against all four original causes first, and none fit. Not structural gate — there's no requirement blocking anything; if anything the opposite (nothing is gated at all). Not wrong-fit acquisition — curiosity-driven signups don't return daily for 40 days and file bug reports; that's a real, engaged audience. Not no-activation-path — the whole premise of that cause is failing to reach value, and these users plainly reached it, repeatedly. Not silent drop-off — nobody's silent; DAU is sustained, not a spike followed by a gap. What's left, and what the founder's own words confirm directly, is that the product never once asked anyone to pay. This is the case that didn't fit the original taxonomy and led to Check 2 being added, rather than being forced into \"no activation path\" just because both involve a freemium product."
      },
      {
        "label": "Confidence",
        "value": "High — the absence of any monetization moment is stated directly by the founder, not inferred from the engagement numbers alone."
      },
      {
        "label": "Disclosure",
        "value": "the same comment thread later includes a founder update — \"SoonLab generated its first $50 in revenue today!\" — posted after the 40-day, $0-revenue state this diagnosis is based on. That doesn't undermine the diagnosis, which correctly describes the state as posted rather than forecasting the company's future, but it's disclosed here rather than left for a reader to find on their own. See `receipts/sources.md` for the full re-verification."
      }
    ],
    "sourceLabel": "indiehackers.com — \"40 Days After Launch: 200+ Daily Active Users, But $0 Revenue\"",
    "sourceUrl": "https://www.indiehackers.com/post/40-days-after-launch-200-daily-active-users-but-0-revenue-2346836236",
    "id": "case-2",
    "input": "AI game maker, freemium. 200+ daily active users over 40 days, $0 revenue. Users return regularly, create things, report bugs. No paywall exists anywhere, no upgrade moment.",
    "expected": "No monetization moment",
    "confidence": "High",
    "tier": "Held-out diagnosis · source re-verified"
  },
  {
    "repoCase": 3,
    "name": "ClientHunter.ai",
    "heading": "ClientHunter.ai (B2B AI lead-generation tool)",
    "output": [
      {
        "label": "Symptom",
        "value": "Very high signup volume, near-zero paid conversion, and — notably — no behavioral data available at all (the founder states he \"didn't talk to users until week 8\")."
      },
      {
        "label": "Evidence",
        "value": "The founder's positioning was \"lead generation for B2B companies\" — a category, not a buyer. His own retrospective question reframe is the key evidence: he was asking \"what features do you want\" instead of \"what would make you pull out your credit card right now\" — a positioning and qualification failure, not an in-product experience failure."
      },
      {
        "label": "Primary cause",
        "value": "Wrong-fit acquisition."
      },
      {
        "label": "Reasoning",
        "value": "This is deliberately the weakest-evidence case of the three, and the diagnosis says so. There's no login data, no usage log, nothing showing what happened *inside* the product — which means structural gate and no activation path can't be ruled out the way they were in Cases 1 and 2; there's simply no evidence about the in-product experience either way. What tips this to wrong-fit acquisition instead of a \"low confidence, pick nothing\" non-answer is the founder's own account of *who* signed up: broad, generic positioning attracting curiosity-driven signups rather than buyers with an active, funded problem. Signups at that volume with that conversion rate, paired with admittedly generic positioning and zero user contact before week 8, are consistent with the failure happening at acquisition, before any in-product cause could even matter."
      },
      {
        "label": "Confidence",
        "value": "Low — this is explicitly a conditional call. What would confirm it: a usage log showing trial users who did reach core functionality and still didn't buy (would strengthen wrong-fit acquisition — they saw it and it wasn't for them). What would overturn it: a usage log showing users never reaching core functionality at all (would point to structural gate or no activation path instead, and this diagnosis would be wrong)."
      }
    ],
    "sourceLabel": "indiehackers.com — \"I built a B2B AI tool. Got 500 signups in 30 days, 0 paying customers.\"",
    "sourceUrl": "https://www.indiehackers.com/post/i-built-a-b2b-ai-tool-got-500-signups-in-30-days-0-paying-customers-heres-what-i-learned-14eb700b4f",
    "id": "case-3",
    "input": "B2B AI lead-gen tool. 500 signups in 30 days, 3 paid. Positioned as 'lead generation for B2B companies' generally. No usage data — founder didn't talk to users until week 8.",
    "expected": "Wrong-fit acquisition",
    "confidence": "Low",
    "tier": "Worked diagnosis · source re-verified"
  },
  {
    "repoCase": 5,
    "name": "CoachDesk",
    "heading": "CoachDesk (client/booking/invoicing tool for personal trainers)",
    "output": [
      {
        "label": "Symptom",
        "value": "A handful of trial signups in the first week, zero converted to paying customers, with no data on what any of them did inside the product before going quiet."
      },
      {
        "label": "Evidence",
        "value": "One signup came through a dating app — a channel with no plausible connection to someone in the market for a personal-trainer client/booking/invoicing tool. Beyond that, there's no usage log, login data, or in-product behavior described — only that signups happened and then stopped responding."
      },
      {
        "label": "Primary cause",
        "value": "Wrong-fit acquisition."
      },
      {
        "label": "Reasoning",
        "value": "Checked in order. Structural gate would require evidence of a hard block between signup and the core value moment — nothing here describes what these users could or couldn't do inside the product, so there's no basis to name a gate. No monetization moment would require evidence of real, repeated engagement with no payment ask ever appearing — again, no in-product behavior is described, so this can't be confirmed either. Wrong-fit acquisition is the one cause actually grounded in what's given: a dating-app signup for a PT-management SaaS is about as clear a signal as exists that the person who signed up was never a plausible buyer with an active, funded problem — curiosity or accident, not intent. No activation path and silent drop-off both require evidence of what happened after signup, and there is neither, so both stay unconfirmed rather than ruled in. Worth noting separately: the founder's own endorsed theory (\"the acquisition channel is the problem\") is a claim about traffic volume, which is out of scope for this diagnostic — it starts at the moment of signup, not before it. The fit of *who* signed up is a different, in-scope question, and the dating-app detail is direct evidence toward that, not the same claim restated."
      },
      {
        "label": "Confidence",
        "value": "Medium. This is a conditional call, the same shape as Case 3 — one strong fit-signal (the dating-app signup) but no usage data on any of the signups to rule out structural gate or no activation path. What would confirm it: evidence that the other signups were similarly disconnected from the target buyer. What would overturn it: a usage log showing users who did attempt to reach core functionality (adding a client, building a workout plan) and stalled there."
      }
    ],
    "sourceLabel": "indiehackers.com — \"I built a SaaS for personal trainers in under a week. Turns out that was the easy part.\"",
    "sourceUrl": "https://www.indiehackers.com/post/i-built-a-saas-for-personal-trainers-in-under-a-week-turns-out-that-was-the-easy-part-29c9e88209",
    "id": "case-4",
    "input": "Personal trainer client/booking/invoicing tool. A handful of trial signups, zero converted. One signup came through a dating app, then went quiet. No data on what any of them did in the product.",
    "expected": "Wrong-fit acquisition",
    "confidence": "Medium",
    "tier": "Live-tool-verified diagnosis"
  },
  {
    "repoCase": 2,
    "name": "PostClaw",
    "heading": "PostClaw (social post scheduling tool)",
    "output": [
      {
        "label": "Symptom",
        "value": "Signups happen, \"most users sign up but don't subscribe\" — visibly similar surface symptom to Case 1 (signup-to-paid gap)."
      },
      {
        "label": "Evidence",
        "value": "Unlike Case 1's paywall, nothing in the founder's own account describes a technical block — no feature is locked behind payment mentioned. What's described instead is an absence: no context, no setup step, no demonstrated value before the ask. The founder explicitly names the blind spot: they know the product intimately, so new users \"start completely blind.\""
      },
      {
        "label": "Primary cause",
        "value": "No activation path."
      },
      {
        "label": "Reasoning",
        "value": "This is the case worth contrasting directly against Case 1, because the surface symptom is nearly identical (signup, then a paywall, then no conversion) but the mechanism is different: there's no evidence of a hard technical gate here, only an absence of guidance. Ruling out structural gate specifically because nothing in the account describes an inability to use a core feature — only a lack of orientation toward it. Ruling out wrong-fit acquisition because the traffic source (people who found the product via its own public build-in-public content on Indie Hackers/Reddit) is typically higher-intent, self-selected interest, not cold/misaligned traffic."
      },
      {
        "label": "Confidence",
        "value": "Medium — the founder's own account is behavioral and specific (\"sign up → paywall, that's it\"), but there's no login/usage log confirming exactly where in that flow users actually stopped."
      }
    ],
    "sourceLabel": "indiehackers.com — \"19 users in 4 days. My onboarding is catastrophic.\"",
    "sourceUrl": "https://www.indiehackers.com/post/19-users-in-4-days-my-onboarding-is-catastrophic-c31bc4cb9d",
    "id": "case-5",
    "input": "Content scheduling tool for X/Reddit/Threads. 19 signups in 4 days from build-in-public traffic. Flow is: sign up, then straight to a paywall — no onboarding, no demo, no explanation of what you get.",
    "expected": "No activation path",
    "confidence": "Medium",
    "tier": "Worked diagnosis · source re-verified"
  },
  {
    "id": "case-6",
    "repoCase": 6,
    "name": "Flow Era",
    "heading": "Flow Era (scope-boundary check, not a diagnosis)",
    "input": "AI tool with 35,000+ content views and 1,500+ website visits. Almost nobody reaches the actual signup step.",
    "expected": "OUT OF SCOPE",
    "confidence": null,
    "tier": "Scope-boundary check · source re-verified",
    "output": [
      {
        "label": "Verdict",
        "value": "OUT OF SCOPE"
      },
      {
        "label": "Boundary",
        "value": "pre-signup acquisition failure (\"very few visitors reach the trial\"), not a trial-to-paid conversion failure. See `README.md`'s \"Try it in 60 seconds.\""
      }
    ],
    "sourceLabel": "indiehackers.com — \"35K+ views. 1.5K+ website visits. Still zero paid customers. What am I missing?\"",
    "sourceUrl": "https://www.indiehackers.com/post/35k-views-1-5k-website-visits-still-zero-paid-customers-what-am-i-missing-a404387cbd"
  },
  {
    "id": "case-7",
    "repoCase": 7,
    "name": "PostDew",
    "heading": "PostDew (scope-boundary check, not a diagnosis; live-tool-verified)",
    "input": "Posted on Hacker News: 30-40 visitors, 0 signups. Also sent some cold outreach DMs separately, hit a rate limit.",
    "expected": "OUT OF SCOPE",
    "confidence": null,
    "tier": "Live-tool-verified scope check",
    "output": [
      {
        "label": "Verdict",
        "value": "OUT OF SCOPE"
      },
      {
        "label": "Boundary",
        "value": "30-40 Hacker News visitors, 0 signups; with zero signups there's no trial cohort to diagnose, the same upstream boundary as Case 6 on different, unrelated real source material. Diagnosed live, same as Case 5. See `README.md`'s \"Try it in 60 seconds,\" last case."
      }
    ],
    "sourceLabel": "indiehackers.com — \"I built a SaaS in 10 days. 3 weeks live. 0 paying customers. Here's the data.\"",
    "sourceUrl": "https://www.indiehackers.com/post/i-built-a-saas-in-10-days-3-weeks-live-0-paying-customers-heres-the-data-7cb6b6accf"
  }
];
