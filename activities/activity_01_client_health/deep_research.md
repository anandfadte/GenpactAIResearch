# Deep Research

> Interrogate the pipeline data and triangulate against supporting sources. (~8 minutes)

## research_mode
Analytical Deep-Dive | Cross-referencing stage-level processing times with capacity and provider data to isolate the root cause of the backlog

## context

Your pod now has its triaged sources and two priority hypotheses. Interrogate the claims pipeline data systematically: profile it first, then test your hypotheses stage by stage. Where the data and the supporting sources agree, you have a finding. Where they conflict, you have your most important question.

## do_this

1. Profile the data before analysing it. Know what claim types, time periods, and stages you have — and where there are gaps — before you interpret any processing times.
2. Test your top 2 hypotheses against the stage-level data. For each hypothesis, ask: which stage shows the biggest increase in processing time, and is the increase consistent across claim types or concentrated in one?
3. Bring in the supporting source. Where does the capacity data align with the pipeline finding, and where does it conflict? A conflict is not a problem — it is information.

## prompting_guideline

Ask your AI to show its working, not just conclusions. Have it calculate average processing time per stage for the first three months versus the last three months of the data, broken down by claim type. If it gives you a single bottleneck stage, push back: ask what the data looks like for the second-largest delay contributor, and have it quantify what share of total processing time each stage accounts for in the problem period.

## checkpoint

Can your pod name the specific stage that is driving the backlog, the claim type most affected, and the approximate size of the increase — in numbers, not adjectives? "Claims are slower in medical assessment, especially for complex cases, which went from 3 days to 15 days" is a finding. "The process seems slow in assessment" is not.
