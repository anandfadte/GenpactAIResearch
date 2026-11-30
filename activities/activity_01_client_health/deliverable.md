# Deliver & Debrief

> Build the COO briefing, present it, then see how the activity was designed. (~7 minutes)

## research_mode
Executive Communication | Packaging claims process analysis into a board-ready briefing with a named root cause and a specific action

## context

Your output is a one-page COO briefing. Write it for someone heading into a board meeting in four days, not for someone who wants to understand your methodology. The COO needs to know which stage is broken, what is causing the delay, and what to do first.

The format is fixed:

**FINDING** — One sentence. What is the root cause of the backlog?

**EVIDENCE** — Three bullet points. Each must reference a specific number from the data.

**SO WHAT** — One sentence. What does this mean for MetLife UK operationally or commercially?

**RECOMMENDATION** — One sentence. What specifically should the COO do first, and by when?

## do_this

1. Brief your AI tool with your three insights, the audience, and the fixed format above. Say explicitly: "Do not add any claims or numbers beyond what I have given you."
2. Review the first draft as a group. Check every number traces back to the pipeline data. Tighten the language. Cut anything you cannot support.
3. Choose a presenter and share the deliverable with the group.

Discuss as a group:
- Which source did you trust most? What earned that trust?
- Where did AI change your thinking? Where did you overrule it?
- If you had one more hour, what would you verify first?

## prompting_guideline

Brief the AI the way you would brief a junior analyst: give it the audience, the decision being supported, your three insights with evidence, and the fixed format. Say explicitly: "Do not add any claims or numbers beyond what I have given you." Then iterate with specific instructions rather than starting over. Your name goes on this briefing, not the AI's. Everyone in the group should read the final version once before it is presented.

## checkpoint

Could the COO take this into a board meeting and present it without asking you a single clarifying question? That is the standard.

## reveal_distractors

**Medical Provider SLA Report:** The report shows 94% SLA compliance from medical providers — which looks reassuring. What it does not report is the form rejection rate. Medical providers are processing their responses within SLA, but they are rejecting claim forms that do not meet new NHS standardisation requirements introduced in January. The SLA metric measures response time, not first-time acceptance. If your pod concluded that the external providers were compliant and looked elsewhere for the bottleneck, the SLA metric sent you in the wrong direction.

**Staff Survey Highlights:** The survey shows an 18-point drop in morale scores for the claims assessment team over six months. This is real and worth noting — but it is a symptom, not a cause. The team's morale dropped because they are spending the majority of their time managing form rejections and re-submissions rather than doing assessment work. If your pod identified morale as a driver of the slowdown, you measured the effect, not the cause.

## reveal_quirks

**Re-submission codes appear from January onwards.** The pipeline data includes a process code column. From January, a new code — "RJ-29b" — appears with increasing frequency on complex claims in the Medical Assessment stage. This code indicates a form rejection requiring re-submission. If your pod did not examine the code column, you would have seen the stage time increase but missed the specific mechanism causing it.

**Complex claims (£50k+) account for 80% of the stage-time increase but only 35% of claim volume.** The aggregate average processing time of 26 days is pulled up by a concentration in one claim type. Simple claims under £25k have barely changed. If your pod worked with average processing times across all claim types, the dilution effect hid the concentration.

## reveal_insight_path

The backlog is not a capacity problem. It is a form compliance problem. The Medical Assessment stage increased from an average of 3 days to 15 days for complex claims — but only after January, when NHS standardisation requirements for Form ML-29b came into effect. Medical providers began rejecting claim forms that did not meet the new format requirements. Each rejection creates a re-submission loop: the assessor must correct and resubmit the form, the provider re-reviews, the assessor re-chases. Each loop adds an average of 11 days.

The Assessor Capacity Report shows headcount is stable — no assessors left between September and February. But assessors are spending approximately 60% of their time managing re-submissions rather than doing clinical assessment work. This is why the staff survey shows a morale drop: the team is not under-resourced, it is under-effective because the form is wrong.

The fix: redesign the claim submission form to meet the new NHS ML-29b requirements before submission. Estimated impact: Stage 2 returns from 15 days to approximately 4 days within 30 days of the form change. Total processing time would return to approximately 11 days. The COO does not need more assessors. She needs a different form.

## reveal_takeaway

Within the next week, take one operational metric from your own work that has deteriorated, and run a stage-by-stage decomposition with your AI tool before accepting any explanation. The source triage step — asking who produced each piece of data and what it is designed to show — will reveal which explanation the data actually supports and which is based on assumption.
