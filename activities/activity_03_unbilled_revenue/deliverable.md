# Deliver & Debrief

> Build the CFO briefing, present it, then see how the activity was designed. (~7 minutes)

## research_mode
Executive Communication | Packaging billing gap analysis into a board-ready briefing that names the root cause, sizes each factor, and sets out a recovery action

## context

Your output is a one-page CFO briefing. Write it for someone presenting at a board in ten days, not for someone who wants to understand your methodology. The CFO needs to know where the gap came from, what the largest contributing factor is, and what changes immediately.

The format is fixed:

**FINDING** — One sentence. What is the primary root cause of the £2.1M gap?

**EVIDENCE** — Three bullet points. Each must reference a specific number from the billing data or the amendment log.

**SO WHAT** — One sentence. What does this mean for MetLife UK financially and operationally?

**RECOMMENDATION** — One sentence. What specifically should change first to close the gap and prevent recurrence?

## do_this

1. Brief your AI tool with your three insights, the audience, and the fixed format above. Say explicitly: "Do not add any claims or numbers beyond what I have given you."
2. Review the first draft as a group. Check every number traces back to the billing reconciliation data or the amendment log. Tighten the language. Cut anything you cannot support.
3. Choose a presenter and share the deliverable with the group.

Discuss as a group:
- Which source did you trust most? What earned that trust?
- Where did AI change your thinking? Where did you overrule it?
- If you had one more hour, what would you verify first?

## prompting_guideline

Brief the AI the way you would brief a junior analyst: give it the audience, the decision being supported, your three insights with evidence, and the fixed format. Say explicitly: "Do not add any claims or numbers beyond what I have given you." Then iterate with specific instructions rather than starting over. Your name goes on this briefing, not the AI's. Everyone in the group should read the final version once before it is presented.

## checkpoint

Could the CFO present this at the quarterly board without asking you a single clarifying question? That is the standard.

## reveal_distractors

**Finance Month-End Commentary:** The commentary states that the billing gap is "primarily attributable to the Q3 billing system migration, which resulted in duplicate suppression and delayed invoice generation for affected schemes." This is partially true — the system migration caused billing delays for 31 schemes, accounting for approximately £250k of the gap. But the commentary presents a partial cause as the full explanation. The Finance team identified the migration because it was visible and recent. If your pod accepted this explanation, you accounted for 12% of the gap and left 88% unexplained.

**New Business Pipeline:** The pipeline report shows £18.3M of new group protection business in progress, with projected completions over the next two quarters. This document is entirely about future business — it has no bearing on premiums that have already gone uncollected from active schemes. If your pod spent time on this document, you were researching revenue that does not yet exist rather than revenue that already should have been collected.

## reveal_quirks

**68% of gap schemes had a mid-term amendment logged in the 90 days before the billing date.** When the billing reconciliation data is cross-referenced with the policy amendment log, a clear pattern emerges: the schemes with the largest billing gaps are disproportionately those that processed a mid-term change — a membership addition, a membership removal, or a benefit change — in the preceding quarter. This is the tell. If your pod did not cross-reference the two data sources, you would have seen a spread of gaps across schemes without finding the common factor.

**The billing system requires a manual update within 30 days of a policy amendment being processed.** The amendment log shows an average of 47 days between amendment processing and billing update — 17 days over the required window. For schemes with large membership changes, the update typically arrives after the quarterly billing run, causing the amendment to miss the invoice cycle entirely.

## reveal_insight_path

The gap breaks into three components. The largest — £1.4M, representing 67% of the total — comes from member count changes that were processed in the amendment log but not reflected in the billing system before the quarterly invoice run. The required 30-day update window is being missed by an average of 17 days. For schemes with more than 500 members, where membership movements are frequent and complex, the miss rate is 83%.

The second component — £250k, representing 12% — is the Q3 system migration issue the Finance commentary identified. This is real but minor, and it is non-recurring.

The third component — £280k, representing 13% — comes from benefit uplifts and policy design changes processed in the amendment log that were not reflected in the premium rates at renewal. These require manual pricing adjustments that the renewal team missed for 14 schemes.

The remaining £170k is a combination of data quality errors and timing differences across a number of small schemes.

The process fix is straightforward: automate the billing update trigger to fire when an amendment is processed, eliminating the manual 30-day window dependency. For the current gap, the priority is the high-amendment, high-gap schemes — a manual retrospective billing run for the top 40 schemes by gap value recovers approximately £1.1M within 30 days.

The Finance commentary is not wrong. It is just incomplete. The system migration caused the most visible delay, but the amendment process gap is the structural cause.

## reveal_takeaway

Within the next week, identify one reconciliation in your own work — two systems that should agree — and ask your AI tool to find where they diverge and what the diverging records have in common. The pattern that connects the gap records is almost always more informative than the size of the gap itself.
