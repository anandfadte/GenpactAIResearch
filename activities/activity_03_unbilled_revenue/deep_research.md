# Deep Research

> Interrogate the billing data and find where the gap is concentrated. (~8 minutes)

## research_mode
Analytical Deep-Dive | Analysing scheme-level billing discrepancies to identify the root cause pattern and size each contributing factor

## context

Your pod now has its triaged sources and two priority hypotheses. Interrogate the billing reconciliation data systematically: profile it first, then test your hypotheses scheme by scheme. The goal is not to confirm the £2.1M total — that is known. The goal is to find which schemes have the gap, what they have in common, and which process or system failure that pattern points to.

## do_this

1. Profile the data before analysing it. Know what schemes are covered, what the expected versus collected values are, and where the largest discrepancies appear — before you interpret any patterns.
2. Test your top 2 hypotheses against the data. For each hypothesis, ask: does the gap concentrate in schemes with a particular characteristic — scheme size, amendment history, billing method, or age of scheme? A pattern across scheme type is evidence of a systemic cause, not a one-off error.
3. Bring in the policy amendment log. Do the schemes with the largest billing gaps correspond to schemes that had mid-term amendments? If the answer is yes, that is your most important finding.

## prompting_guideline

Ask your AI to show its working, not just conclusions. Have it sort the billing reconciliation data by gap size and identify what the top 20 schemes by gap value have in common. If it gives you a general explanation, push back: ask it to identify the specific characteristic shared by the highest-gap schemes, quantify how much of the total £2.1M that group represents, and name the process step that most likely failed.

## checkpoint

Can your pod state which scheme characteristic is most strongly correlated with billing gaps, what share of the £2.1M that group accounts for, and what specific process step was most likely missed? If your answer is "gaps are spread across many schemes for different reasons," you have not found the pattern yet.
