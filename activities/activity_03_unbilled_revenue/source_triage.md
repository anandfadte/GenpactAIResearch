# Source Triage

> Audit every file in your pack before trusting any of it. (~5 minutes)

## research_mode
Source Auditing | Evaluating data provenance, recency, scope, and whether a narrative explanation is supported by the underlying data

## context

Four files. The billing reconciliation data is your primary source. The other three will each suggest a different explanation for the gap — only one of them will hold up when you test it against the numbers. Know what each file is and who made it before you decide which explanation to investigate first.

## files

- Billing_Reconciliation_Report.csv
- Policy_Amendment_Log.txt
- Finance_Month_End_Commentary.txt
- New_Business_Pipeline.txt

## do_this

1. Open each file and write one line about it: what it is, who produced it, what it is trying to show, and whether it covers the right period and scope.
2. For each file, ask three questions: Is the data current and does it cover the full quarter? Does it cover all 280 group schemes or only a subset? Does the author have an interest in attributing the gap to a particular cause?
3. As a group, decide which files provide primary evidence and which are offering an interpretation — before you start building your analysis.

## prompting_guideline

For each file, ask your AI: "What is this source, who produced it, and is there any reason the author might favour a particular explanation for the billing gap? What is the strongest reason to doubt this source?" Do this for all four files before drawing any conclusions.

## checkpoint

Has your pod identified which file is most likely to offer a narrative explanation without full supporting data? The Finance commentary and the Operations log both suggest a cause. Only one of them is backed by scheme-level evidence. Which is which?
