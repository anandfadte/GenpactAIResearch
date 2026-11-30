"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  Check,
  ChevronRight,
  Download,
  Lock,
  Eye,
  Timer,
  Play,
  Pause,
  RotateCcw,
  FileText,
  FileSpreadsheet,
  AlertTriangle,
  X,
  CircleDot,
  Layers,
  Users,
  Network,
  Target,
  MessageSquare,
  ClipboardCheck,
} from "lucide-react";

// ─── Types ───────────────────────────────────────────────────────────────────

interface PhaseContent {
  scenario?: string;
  context?: string;
  files?: string[];
  doThis?: string;
  promptingGuideline?: string;
  promptingGuideline2?: string;
  humanDecision?: string;
  checkpoint?: string;
  revealDistractors?: string;
  revealQuirks?: string;
  revealInsightPath?: string;
  revealTakeaway?: string;
  tip?: string;
  researchMode?: string;
  marginBridge?: string;
  sourceLens?: string;
}

interface PhaseInfo {
  number: number;
  key: string;
  title: string;
  subtitle: string;
  content: PhaseContent;
}

interface DataFile {
  filename: string;
  display_name: string;
  type: string;
  role: string;
}

interface Props {
  slug: string;
  phases: PhaseInfo[];
  dataFiles: DataFile[];
  basePath: string;
  folderName: string;
  durationMinutes: number;
}

type PhaseStatus = "locked" | "active" | "complete";
type VerdictType = "primary" | "caution" | "distractor" | null;

const RESEARCH_APPROACHES = [
  {
    id: "single-session",
    label: "Single-Session Deep Dive",
    tag: "Contained question · well-defined scope · clear brief",
    description: "One focused conversation per problem. Best for most research tasks where the scope is bounded.",
    icon: Target,
    recommended: true,
  },
  {
    id: "decomposed",
    label: "Decomposed Inquiry",
    tag: "Multi-dimensional problem · complex or layered scope",
    description: "Break into sub-questions. Research each separately. You synthesise the findings — not AI.",
    icon: Layers,
    recommended: false,
  },
  {
    id: "red-blue",
    label: "Red Team + Blue Team",
    tag: "High-stakes recommendation · board paper · client pitch",
    description: "AI builds the strongest possible case for your conclusion, then argues against it. You resolve the gap.",
    icon: Users,
    recommended: false,
  },
  {
    id: "ai-council",
    label: "AI Council",
    tag: "Strategic decision · divergence reveals blind spots",
    description: "Same question, multiple framings. Where outputs agree — high confidence. Where they diverge — that is where your judgment is needed.",
    icon: Network,
    recommended: false,
  },
];

const BEFORE_IT_LEAVES_CHECKLIST = [
  "Can I trace every statistic to a named, primary source?",
  "Did I explicitly ask AI to challenge its own conclusion?",
  "Am I answering the question asked — not the one AI answered?",
  "Is every gap in the data visible — not smoothed over?",
  "Have I applied my own business judgment to this output?",
];

// ─── Helpers ─────────────────────────────────────────────────────────────────

function fileIcon(filename: string) {
  const ext = filename.split(".").pop()?.toLowerCase();
  if (ext === "csv" || ext === "xlsx") return FileSpreadsheet;
  return FileText;
}

function fileExt(filename: string) {
  return (filename.split(".").pop() ?? "").toUpperCase();
}

function roleLabel(role: string): { label: string; color: string } {
  if (role === "distractor") return { label: "DISTRACTOR", color: "text-red-400 bg-red-500/10" };
  if (role === "supporting_source") return { label: "SUPPORTING", color: "text-amber-400 bg-amber-500/10" };
  return { label: "PRIMARY DATA", color: "text-emerald-400 bg-emerald-500/10" };
}

// ─── Main component ───────────────────────────────────────────────────────────

export function ActivityPhases({
  slug,
  phases,
  dataFiles,
  basePath,
  folderName,
  durationMinutes,
}: Props) {
  // Phase progress
  const [phaseStates, setPhaseStates] = useState<PhaseStatus[]>(() =>
    phases.map((_, i) => (i === 0 ? "active" : "locked"))
  );

  // Brief
  const [researchQuestion, setResearchQuestion] = useState("");

  // Source Triage
  const [fileVerdicts, setFileVerdicts] = useState<Record<string, VerdictType>>({});
  const [sourceRevealOpen, setSourceRevealOpen] = useState(false);

  // Deep Research
  const [researchApproach, setResearchApproach] = useState<string | null>(null);
  const [challengeDone, setChallengeDone] = useState(false);

  // Insight Framing
  const [gapText, setGapText] = useState("");

  // Deliverable
  const [checklist, setChecklist] = useState<boolean[]>(Array(5).fill(false));
  const [revealOpen, setRevealOpen] = useState(false);

  // Timer
  const [timerSeconds, setTimerSeconds] = useState(durationMinutes * 60);
  const [timerRunning, setTimerRunning] = useState(false);
  const [timerStarted, setTimerStarted] = useState(false);

  const phaseRefs = useRef<(HTMLDivElement | null)[]>([]);

  // ── Persist to localStorage ──
  useEffect(() => {
    try {
      const saved = localStorage.getItem(`activity-state-${slug}`);
      if (!saved) return;
      const s = JSON.parse(saved);
      if (Array.isArray(s.phaseStates) && s.phaseStates.length === phases.length)
        setPhaseStates(s.phaseStates);
      if (s.researchQuestion) setResearchQuestion(s.researchQuestion);
      if (s.fileVerdicts) setFileVerdicts(s.fileVerdicts);
      if (s.sourceRevealOpen) setSourceRevealOpen(s.sourceRevealOpen);
      if (s.researchApproach) setResearchApproach(s.researchApproach);
      if (s.challengeDone) setChallengeDone(s.challengeDone);
      if (s.gapText) setGapText(s.gapText);
      if (Array.isArray(s.checklist) && s.checklist.length === 5) setChecklist(s.checklist);
      if (s.revealOpen) setRevealOpen(s.revealOpen);
      if (s.timerSeconds != null) setTimerSeconds(s.timerSeconds);
      if (s.timerStarted) setTimerStarted(s.timerStarted);
    } catch {}
  }, [slug, phases.length]);

  useEffect(() => {
    try {
      localStorage.setItem(
        `activity-state-${slug}`,
        JSON.stringify({
          phaseStates,
          researchQuestion,
          fileVerdicts,
          sourceRevealOpen,
          researchApproach,
          challengeDone,
          gapText,
          checklist,
          revealOpen,
          timerSeconds,
          timerStarted,
        })
      );
    } catch {}
  }, [
    slug, phaseStates, researchQuestion, fileVerdicts, sourceRevealOpen,
    researchApproach, challengeDone, gapText, checklist, revealOpen,
    timerSeconds, timerStarted,
  ]);

  // ── Timer ──
  useEffect(() => {
    if (!timerRunning) return;
    const id = setInterval(() => setTimerSeconds((s) => s - 1), 1000);
    return () => clearInterval(id);
  }, [timerRunning]);

  function startTimer() { setTimerRunning(true); setTimerStarted(true); }
  function pauseTimer() { setTimerRunning(false); }
  function resetTimer() {
    setTimerRunning(false);
    setTimerStarted(false);
    setTimerSeconds(durationMinutes * 60);
  }

  // ── Unlock logic ──
  function canUnlock(phaseKey: string): boolean {
    switch (phaseKey) {
      case "brief":
        return researchQuestion.trim().length > 0;
      case "source_triage":
        return dataFiles.length > 0 && dataFiles.every((f) => fileVerdicts[f.filename] != null);
      case "deep_research":
        return researchApproach !== null && challengeDone;
      case "insight_framing":
        return gapText.trim().length > 0;
      default:
        return true;
    }
  }

  function unlockNext(currentIndex: number) {
    setPhaseStates((prev) => {
      const next = [...prev];
      next[currentIndex] = "complete";
      if (currentIndex + 1 < next.length) next[currentIndex + 1] = "active";
      return next;
    });
    if (currentIndex + 1 < phases.length) {
      setTimeout(() => {
        phaseRefs.current[currentIndex + 1]?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
    }
  }

  function resetAll() {
    setPhaseStates(phases.map((_, i) => (i === 0 ? "active" : "locked")));
    setResearchQuestion("");
    setFileVerdicts({});
    setSourceRevealOpen(false);
    setResearchApproach(null);
    setChallengeDone(false);
    setGapText("");
    setChecklist(Array(5).fill(false));
    setRevealOpen(false);
    resetTimer();
    try { localStorage.removeItem(`activity-state-${slug}`); } catch {}
    phaseRefs.current[0]?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  const mins = Math.floor(Math.abs(timerSeconds) / 60);
  const secs = Math.abs(timerSeconds) % 60;
  const isOvertime = timerSeconds < 0;

  return (
    <div className="space-y-4">

      {/* ── DATA FILES BAR ── */}
      <div className="rounded-xl border border-amber-500/30 bg-amber-950/5 dark:bg-amber-950/10 p-4">
        <div className="flex items-center gap-2 mb-3">
          <Download size={15} className="text-amber-500" />
          <span className="text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
            Data files — download &amp; attach to your AI tool before you start
          </span>
        </div>
        <div className="flex flex-wrap gap-2">
          {dataFiles.map((df) => {
            const Icon = fileIcon(df.filename);
            const ext = fileExt(df.filename);
            return (
              <a
                key={df.filename}
                href={`${basePath}/activity-files/${folderName}/${df.filename}`}
                download={df.filename}
                className="inline-flex items-center gap-2 rounded-lg border border-amber-400/30 bg-amber-950/10 dark:bg-amber-950/20 px-3 py-2 text-sm font-medium text-text-primary hover:border-accent/50 hover:bg-accent/5 transition-colors"
              >
                <Icon size={14} className="text-amber-500 shrink-0" />
                <span className="inline-block rounded bg-amber-500/20 px-1.5 py-0.5 text-[10px] font-bold tracking-wide text-amber-600 dark:text-amber-400">
                  {ext}
                </span>
                <span className="text-sm">{df.display_name}</span>
                <Download size={12} className="text-text-muted ml-0.5" />
              </a>
            );
          })}
        </div>
      </div>

      {/* ── TIMER BAR ── */}
      <div
        className={`sticky top-14 z-40 flex items-center justify-between rounded-xl border px-5 py-3 backdrop-blur-sm ${
          isOvertime
            ? "border-red-500/40 bg-red-900/20"
            : timerSeconds < 300
            ? "border-amber-500/40 bg-amber-900/10"
            : "border-border bg-surface/90"
        }`}
      >
        <div className="flex items-center gap-3">
          <Timer size={18} className={isOvertime ? "text-red-400" : "text-accent"} />
          <span
            className={`font-mono text-xl font-bold tabular-nums ${
              isOvertime ? "text-red-400" : timerSeconds < 300 ? "text-amber-400" : "text-text-primary"
            }`}
          >
            {isOvertime && "−"}{String(mins).padStart(2, "0")}:{String(secs).padStart(2, "0")}
          </span>
          {isOvertime && <span className="text-xs font-medium text-red-400">OVERTIME</span>}
          {!isOvertime && timerSeconds < 300 && timerStarted && (
            <span className="text-xs font-medium text-amber-400">WRAPPING UP</span>
          )}
        </div>
        <div className="flex items-center gap-2">
          {!timerStarted ? (
            <button
              onClick={startTimer}
              className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-white hover:bg-accent/90 transition-colors"
            >
              <Play size={14} /> Start Timer
            </button>
          ) : (
            <>
              <button
                onClick={timerRunning ? pauseTimer : startTimer}
                className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-2 text-sm text-text-primary hover:bg-surface-alt transition-colors"
              >
                {timerRunning ? <Pause size={14} /> : <Play size={14} />}
                {timerRunning ? "Pause" : "Resume"}
              </button>
              <button
                onClick={resetTimer}
                className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-2 text-sm text-text-muted hover:text-text-primary hover:bg-surface-alt transition-colors"
              >
                <RotateCcw size={14} />
              </button>
            </>
          )}
        </div>
      </div>

      {/* ── PHASE PROGRESS STEPPER ── */}
      <div className="flex items-center gap-0 overflow-x-auto pb-1">
        {phases.map((phase, idx) => {
          const status = phaseStates[idx];
          const isLast = idx === phases.length - 1;
          return (
            <div key={phase.key} className="flex items-center shrink-0">
              <div className="flex flex-col items-center gap-1">
                <div
                  className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold transition-all ${
                    status === "complete"
                      ? "bg-green-500 text-white"
                      : status === "active"
                      ? "bg-accent text-white"
                      : "bg-text-muted/20 text-text-muted"
                  }`}
                >
                  {status === "complete" ? <Check size={13} /> : phase.number}
                </div>
                <span
                  className={`text-[11px] font-medium whitespace-nowrap ${
                    status === "locked" ? "text-text-muted" : status === "active" ? "text-accent" : "text-text-secondary"
                  }`}
                >
                  {phase.title}
                </span>
              </div>
              {!isLast && (
                <div
                  className={`mx-2 mt-[-14px] h-px w-10 shrink-0 transition-colors ${
                    status === "complete" ? "bg-green-500/40" : "bg-border"
                  }`}
                />
              )}
            </div>
          );
        })}
      </div>

      {/* ── PHASE CARDS ── */}
      {phases.map((phase, idx) => {
        const status = phaseStates[idx];
        const isLast = idx === phases.length - 1;

        return (
          <div
            key={phase.key}
            ref={(el) => { phaseRefs.current[idx] = el; }}
            className={`rounded-xl border transition-all ${
              status === "locked"
                ? "border-border/50 bg-surface/50 opacity-50"
                : status === "active"
                ? "border-accent/40 bg-surface shadow-sm"
                : "border-green-500/20 bg-surface"
            }`}
          >
            {/* Phase header */}
            <div className={`flex items-center gap-4 p-5 ${status !== "locked" ? "pb-3" : ""}`}>
              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white ${
                  status === "complete" ? "bg-green-500" : status === "active" ? "bg-accent" : "bg-text-muted/30"
                }`}
              >
                {status === "complete" ? <Check size={18} /> : phase.number}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className={`text-lg font-semibold ${status === "locked" ? "text-text-muted" : "text-text-primary"}`}>
                  {phase.title}
                </h3>
                {phase.subtitle && (
                  <p className="text-sm text-text-muted mt-0.5">{phase.subtitle}</p>
                )}
              </div>
              <StatusBadge status={status} />
            </div>

            {/* Phase content */}
            {status !== "locked" && (
              <div className="px-5 pb-6 space-y-5">

                {/* ── BRIEF ── */}
                {phase.key === "brief" && (
                  <BriefPhase
                    content={phase.content}
                    researchQuestion={researchQuestion}
                    setResearchQuestion={setResearchQuestion}
                  />
                )}

                {/* ── SOURCE TRIAGE ── */}
                {phase.key === "source_triage" && (
                  <SourceTriagePhase
                    content={phase.content}
                    dataFiles={dataFiles}
                    fileVerdicts={fileVerdicts}
                    setFileVerdicts={setFileVerdicts}
                    sourceRevealOpen={sourceRevealOpen}
                    setSourceRevealOpen={setSourceRevealOpen}
                  />
                )}

                {/* ── DEEP RESEARCH ── */}
                {phase.key === "deep_research" && (
                  <DeepResearchPhase
                    content={phase.content}
                    researchApproach={researchApproach}
                    setResearchApproach={setResearchApproach}
                    challengeDone={challengeDone}
                    setChallengeDone={setChallengeDone}
                  />
                )}

                {/* ── INSIGHT FRAMING ── */}
                {phase.key === "insight_framing" && (
                  <InsightFramingPhase
                    content={phase.content}
                    gapText={gapText}
                    setGapText={setGapText}
                  />
                )}

                {/* ── DELIVERABLE ── */}
                {phase.key === "deliverable" && (
                  <DeliverablePhase
                    content={phase.content}
                    checklist={checklist}
                    setChecklist={setChecklist}
                    revealOpen={revealOpen}
                    setRevealOpen={setRevealOpen}
                  />
                )}

                {/* Unlock / Complete button */}
                {status === "active" && (
                  <div className="pt-2">
                    {isLast ? (
                      <button
                        onClick={() => unlockNext(idx)}
                        className="rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-white hover:bg-accent/90 transition-colors"
                      >
                        Sprint complete
                      </button>
                    ) : (
                      <>
                        <button
                          onClick={() => unlockNext(idx)}
                          disabled={!canUnlock(phase.key)}
                          className={`rounded-lg px-6 py-3 text-sm font-semibold transition-colors ${
                            canUnlock(phase.key)
                              ? "bg-accent text-white hover:bg-accent/90"
                              : "bg-text-muted/20 text-text-muted cursor-not-allowed"
                          }`}
                        >
                          {unlockButtonLabel(phase.key)} →
                        </button>
                        {!canUnlock(phase.key) && (
                          <p className="mt-2 text-xs text-text-muted">
                            {unlockHint(phase.key)}
                          </p>
                        )}
                      </>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        );
      })}

      {/* Reset */}
      {phaseStates.some((s) => s === "complete") && (
        <div className="pt-4 text-center">
          <button
            onClick={resetAll}
            className="text-sm text-text-muted hover:text-text-primary transition-colors underline underline-offset-2"
          >
            Reset progress
          </button>
        </div>
      )}
    </div>
  );
}

// ─── Phase-specific content components ───────────────────────────────────────

function BriefPhase({
  content,
  researchQuestion,
  setResearchQuestion,
}: {
  content: PhaseContent;
  researchQuestion: string;
  setResearchQuestion: (v: string) => void;
}) {
  return (
    <div className="space-y-5">
      {/* Scenario */}
      {content.scenario && (
        <div className="rounded-lg bg-slate-100 dark:bg-[#1a1a2e] border-l-4 border-l-accent p-5">
          <div
            className="prose text-slate-700 dark:text-gray-200 text-[15px] leading-relaxed"
            dangerouslySetInnerHTML={{ __html: content.scenario }}
          />
        </div>
      )}

      {/* Research question input */}
      <div className="rounded-lg border border-accent/30 bg-accent/5 p-4">
        <div className="flex items-center gap-2 mb-1">
          <span className="inline-flex items-center gap-1.5 rounded bg-accent/20 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-accent">
            Non-negotiable #1
          </span>
        </div>
        <label className="block text-sm font-semibold text-text-primary mb-2">
          Define the question before you prompt
        </label>
        <p className="text-xs text-text-muted mb-3">
          Write it in one sentence — not what you think the answer is, but what you are trying to find out.
        </p>
        <textarea
          value={researchQuestion}
          onChange={(e) => setResearchQuestion(e.target.value)}
          rows={2}
          placeholder="e.g. What is causing the near-tripling of claims processing time since September?"
          className="w-full rounded-lg border border-border bg-surface px-3 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus:border-accent focus:outline-none resize-none"
        />
      </div>
    </div>
  );
}

function SourceTriagePhase({
  content,
  dataFiles,
  fileVerdicts,
  setFileVerdicts,
  sourceRevealOpen,
  setSourceRevealOpen,
}: {
  content: PhaseContent;
  dataFiles: DataFile[];
  fileVerdicts: Record<string, VerdictType>;
  setFileVerdicts: (v: Record<string, VerdictType>) => void;
  sourceRevealOpen: boolean;
  setSourceRevealOpen: (v: boolean) => void;
}) {
  const allJudged = dataFiles.length > 0 && dataFiles.every((f) => fileVerdicts[f.filename] != null);

  function setVerdict(filename: string, verdict: VerdictType) {
    setFileVerdicts({ ...fileVerdicts, [filename]: verdict });
  }

  return (
    <div className="space-y-5">
      {/* Framework label */}
      <div className="flex items-center gap-2">
        <span className="inline-flex items-center gap-1.5 rounded bg-amber-500/20 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
          Non-negotiable #2
        </span>
        <span className="text-sm font-semibold text-text-primary">Trace every claim to its primary source</span>
      </div>

      {/* Context */}
      {content.context && (
        <div
          className="prose text-text-secondary text-sm"
          dangerouslySetInnerHTML={{ __html: content.context }}
        />
      )}

      {/* File verdict cards */}
      <div className="space-y-3">
        <p className="text-xs font-semibold uppercase tracking-wider text-text-muted">
          Judge each file before reading deeply
        </p>
        {dataFiles.map((df) => {
          const verdict = fileVerdicts[df.filename] ?? null;
          const Icon = fileIcon(df.filename);
          const ext = fileExt(df.filename);
          return (
            <div
              key={df.filename}
              className={`rounded-lg border p-4 transition-colors ${
                verdict ? "border-accent/30 bg-accent/5" : "border-border bg-surface-alt"
              }`}
            >
              <div className="flex items-center gap-2 mb-3">
                <Icon size={16} className="text-amber-500 shrink-0" />
                <span className="inline-block rounded bg-amber-500/15 px-1.5 py-0.5 text-[10px] font-bold tracking-wide text-amber-600 dark:text-amber-400">
                  {ext}
                </span>
                <span className="text-sm font-medium text-text-primary">{df.display_name}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {(
                  [
                    { v: "primary" as VerdictType, label: "Primary source", color: "emerald" },
                    { v: "caution" as VerdictType, label: "Use with caution", color: "amber" },
                    { v: "distractor" as VerdictType, label: "Likely distractor", color: "red" },
                  ] as const
                ).map(({ v, label, color }) => (
                  <button
                    key={v}
                    onClick={() => setVerdict(df.filename, verdict === v ? null : v)}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors ${
                      verdict === v
                        ? color === "emerald"
                          ? "border-emerald-500/50 bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                          : color === "amber"
                          ? "border-amber-500/50 bg-amber-500/15 text-amber-600 dark:text-amber-400"
                          : "border-red-500/50 bg-red-500/15 text-red-600 dark:text-red-400"
                        : "border-border bg-surface text-text-muted hover:border-accent/30"
                    }`}
                  >
                    {verdict === v && <Check size={11} />}
                    {label}
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Prompting guideline */}
      {content.promptingGuideline && (
        <PromptingGuidelineBox html={content.promptingGuideline} />
      )}

      {/* Checkpoint */}
      {content.checkpoint && (
        <CheckpointBox html={content.checkpoint} />
      )}

      {/* Reveal — only after all judged */}
      {allJudged && (
        <div className="space-y-3">
          <button
            onClick={() => setSourceRevealOpen(!sourceRevealOpen)}
            className="inline-flex items-center gap-2 rounded-lg border-2 border-accent/40 px-4 py-2.5 text-sm font-semibold text-accent hover:bg-accent/5 transition-colors"
          >
            <Eye size={15} />
            {sourceRevealOpen ? "Hide source analysis" : "Reveal: how were these files designed?"}
            <ChevronRight size={15} className={`transition-transform ${sourceRevealOpen ? "rotate-90" : ""}`} />
          </button>

          {sourceRevealOpen && (
            <div className="rounded-lg border border-accent/20 bg-accent/5 p-4 space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-text-muted">
                File roles in this activity
              </p>
              {dataFiles.map((df) => {
                const { label, color } = roleLabel(df.role);
                const Icon = fileIcon(df.filename);
                return (
                  <div key={df.filename} className="flex items-start gap-3">
                    <Icon size={15} className="text-text-muted shrink-0 mt-0.5" />
                    <div>
                      <span className="text-sm font-medium text-text-primary">{df.display_name}</span>
                      <span className={`ml-2 inline-block rounded px-1.5 py-0.5 text-[10px] font-bold tracking-wide ${color}`}>
                        {label}
                      </span>
                      {df.role === "distractor" && (
                        <p className="text-xs text-text-muted mt-0.5">
                          This file was included to mislead — full distractor analysis in the final reveal.
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function DeepResearchPhase({
  content,
  researchApproach,
  setResearchApproach,
  challengeDone,
  setChallengeDone,
}: {
  content: PhaseContent;
  researchApproach: string | null;
  setResearchApproach: (v: string) => void;
  challengeDone: boolean;
  setChallengeDone: React.Dispatch<React.SetStateAction<boolean>>;
}) {
  return (
    <div className="space-y-5">
      {/* Research design approach selector */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <span className="text-xs font-bold uppercase tracking-wider text-text-muted">
            Step 1 — Choose your research architecture
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {RESEARCH_APPROACHES.map((approach) => {
            const Icon = approach.icon;
            const selected = researchApproach === approach.id;
            return (
              <button
                key={approach.id}
                onClick={() => setResearchApproach(approach.id)}
                className={`text-left rounded-lg border p-3 transition-all ${
                  selected
                    ? "border-accent/60 bg-accent/10 shadow-sm"
                    : "border-border bg-surface-alt hover:border-accent/30"
                }`}
              >
                <div className="flex items-center gap-2 mb-1">
                  <Icon size={14} className={selected ? "text-accent" : "text-text-muted"} />
                  <span className={`text-sm font-semibold ${selected ? "text-accent" : "text-text-primary"}`}>
                    {approach.label}
                  </span>
                  {approach.recommended && (
                    <span className="rounded bg-accent/15 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide text-accent">
                      Default
                    </span>
                  )}
                </div>
                <p className="text-[11px] text-text-muted leading-relaxed">{approach.tag}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Activity-specific research mode */}
      {content.researchMode && (
        <div className="rounded-lg border border-border bg-surface-alt px-4 py-3">
          <p className="text-xs text-text-muted">
            <span className="font-semibold text-text-secondary">This activity: </span>
            {content.researchMode.replace("|", "—")}
          </p>
        </div>
      )}

      {/* Context */}
      {content.context && (
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-text-muted mb-2">Step 2 — Research brief</p>
          <div
            className="prose text-text-secondary text-sm"
            dangerouslySetInnerHTML={{ __html: content.context }}
          />
        </div>
      )}

      {/* Do this */}
      {content.doThis && (
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-text-muted mb-2">Step 3 — Run these prompts</p>
          <div
            className="prose text-text-secondary"
            dangerouslySetInnerHTML={{ __html: content.doThis }}
          />
        </div>
      )}

      {/* Prompting guideline */}
      {content.promptingGuideline && (
        <PromptingGuidelineBox html={content.promptingGuideline} />
      )}

      {/* Challenge the output — Non-negotiable #3 */}
      <div className="rounded-lg border-2 border-accent/30 bg-accent/5 p-4">
        <div className="flex items-center gap-2 mb-1">
          <span className="inline-flex items-center gap-1.5 rounded bg-accent/20 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-accent">
            Non-negotiable #3
          </span>
        </div>
        <p className="text-sm font-semibold text-text-primary mb-1">Challenge the output, not just the question</p>
        <p className="text-xs text-text-muted mb-3">
          After your synthesis, ask AI to argue against its own conclusion. Counterarguments must be deliberately surfaced — not assumed.
        </p>
        <label className="flex items-start gap-3 cursor-pointer">
          <div
            onClick={() => setChallengeDone(prev => !prev)}
            className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border-2 transition-colors ${
              challengeDone ? "border-accent bg-accent" : "border-border bg-surface"
            }`}
          >
            {challengeDone && <Check size={12} className="text-white" />}
          </div>
          <span className="text-sm text-text-secondary">
            Done — I asked AI to argue against its conclusion and noted the strongest counterargument.
          </span>
        </label>
      </div>

      {/* Checkpoint */}
      {content.checkpoint && (
        <CheckpointBox html={content.checkpoint} />
      )}
    </div>
  );
}

function InsightFramingPhase({
  content,
  gapText,
  setGapText,
}: {
  content: PhaseContent;
  gapText: string;
  setGapText: (v: string) => void;
}) {
  return (
    <div className="space-y-5">
      {/* Context — the 4-part output format */}
      {content.context && (
        <div className="rounded-lg bg-slate-100 dark:bg-[#1a1a2e] border-l-4 border-l-accent p-5">
          <div
            className="prose text-slate-700 dark:text-gray-200 text-[15px] leading-relaxed"
            dangerouslySetInnerHTML={{ __html: content.context }}
          />
        </div>
      )}

      {/* Do this */}
      {content.doThis && (
        <div>
          <div
            className="prose text-text-secondary"
            dangerouslySetInnerHTML={{ __html: content.doThis }}
          />
        </div>
      )}

      {/* Prompting guideline */}
      {content.promptingGuideline && (
        <PromptingGuidelineBox html={content.promptingGuideline} />
      )}

      {/* Flag what is missing — Non-negotiable #4 */}
      <div className="rounded-lg border-2 border-amber-400/40 bg-amber-950/5 dark:bg-amber-950/10 p-4">
        <div className="flex items-center gap-2 mb-1">
          <span className="inline-flex items-center gap-1.5 rounded bg-amber-500/20 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
            Non-negotiable #4
          </span>
        </div>
        <p className="text-sm font-semibold text-text-primary mb-1">Flag what is missing. Never fill gaps silently.</p>
        <p className="text-xs text-text-muted mb-3">
          A conclusion that conceals missing information is a liability, not an insight. All gaps must be explicitly flagged.
        </p>
        <textarea
          value={gapText}
          onChange={(e) => setGapText(e.target.value)}
          rows={3}
          placeholder="What does your data NOT tell you? What would you need to be more confident? What is the biggest gap in your analysis?"
          className="w-full rounded-lg border border-border bg-surface px-3 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus:border-accent focus:outline-none resize-none"
        />
      </div>

      {/* Checkpoint */}
      {content.checkpoint && (
        <CheckpointBox html={content.checkpoint} />
      )}
    </div>
  );
}

function DeliverablePhase({
  content,
  checklist,
  setChecklist,
  revealOpen,
  setRevealOpen,
}: {
  content: PhaseContent;
  checklist: boolean[];
  setChecklist: React.Dispatch<React.SetStateAction<boolean[]>>;
  revealOpen: boolean;
  setRevealOpen: (v: boolean) => void;
}) {
  const allChecked = checklist.every(Boolean);

  function toggle(i: number) {
    setChecklist(prev => {
      const next = [...prev];
      next[i] = !next[i];
      return next;
    });
  }

  return (
    <div className="space-y-5">
      {/* Context — output format */}
      {content.context && (
        <div className="rounded-lg bg-slate-100 dark:bg-[#1a1a2e] border-l-4 border-l-accent p-5">
          <div
            className="prose text-slate-700 dark:text-gray-200 text-[15px] leading-relaxed"
            dangerouslySetInnerHTML={{ __html: content.context }}
          />
        </div>
      )}

      {/* Do this */}
      {content.doThis && (
        <div>
          <div
            className="prose text-text-secondary"
            dangerouslySetInnerHTML={{ __html: content.doThis }}
          />
        </div>
      )}

      {/* Prompting guideline */}
      {content.promptingGuideline && (
        <PromptingGuidelineBox html={content.promptingGuideline} />
      )}

      {/* Checkpoint */}
      {content.checkpoint && (
        <CheckpointBox html={content.checkpoint} />
      )}

      {/* Before it leaves the room — Non-negotiable #5 */}
      <div className="rounded-lg border-2 border-blue-400/30 bg-blue-950/5 dark:bg-blue-950/10 p-4">
        <div className="flex items-center gap-2 mb-1">
          <ClipboardCheck size={15} className="text-blue-500" />
          <span className="text-sm font-bold text-text-primary">Before it leaves the room</span>
        </div>
        <p className="text-xs text-text-muted mb-4">
          Five questions before any AI-assisted output reaches a decision-maker. Check all five to unlock the reveal.
        </p>
        <div className="space-y-3">
          {BEFORE_IT_LEAVES_CHECKLIST.map((item, i) => (
            <label key={i} className="flex items-start gap-3 cursor-pointer">
              <div
                onClick={() => toggle(i)}
                className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border-2 transition-colors ${
                  checklist[i] ? "border-blue-500 bg-blue-500" : "border-border bg-surface"
                }`}
              >
                {checklist[i] && <Check size={12} className="text-white" />}
              </div>
              <span className={`text-sm leading-snug transition-colors ${checklist[i] ? "text-text-muted line-through" : "text-text-secondary"}`}>
                {item}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Reveal — gated by checklist */}
      <div className="space-y-3">
        {!allChecked && (
          <p className="text-xs text-text-muted">
            Complete the checklist above to unlock the activity design reveal.
          </p>
        )}
        <button
          disabled={!allChecked}
          onClick={() => setRevealOpen(!revealOpen)}
          className={`inline-flex items-center gap-2 rounded-lg border-2 px-4 py-2.5 text-sm font-semibold transition-colors ${
            allChecked
              ? "border-accent/50 text-accent hover:bg-accent/5"
              : "border-border text-text-muted cursor-not-allowed opacity-50"
          }`}
        >
          <Eye size={15} />
          {revealOpen ? "Hide design reveal" : "Reveal: how this activity was designed"}
          <ChevronRight size={15} className={`transition-transform ${revealOpen ? "rotate-90" : ""}`} />
        </button>

        {revealOpen && allChecked && (
          <div className="space-y-5 rounded-lg border border-accent/20 bg-accent/5 p-5">
            {content.revealDistractors && (
              <RevealSection
                title="Why the distractor files mislead"
                html={content.revealDistractors}
              />
            )}
            {content.revealQuirks && (
              <RevealSection
                title="Data patterns you were meant to find"
                html={content.revealQuirks}
              />
            )}
            {content.revealInsightPath && (
              <RevealSection
                title="The intended insight path"
                html={content.revealInsightPath}
              />
            )}
            {content.revealTakeaway && (
              <div className="rounded-lg bg-accent/10 border border-accent/20 p-4">
                <h4 className="text-sm font-semibold text-accent mb-2">Apply it this week</h4>
                <div
                  className="prose text-text-secondary text-sm"
                  dangerouslySetInnerHTML={{ __html: content.revealTakeaway }}
                />
              </div>
            )}
            <p className="text-xs text-text-muted border-t border-border/50 pt-4">
              <span className="font-semibold text-text-secondary">AI produces analysis.</span> You produce judgment. — Non-negotiable #5
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Shared sub-components ────────────────────────────────────────────────────

function StatusBadge({ status }: { status: PhaseStatus }) {
  if (status === "locked")
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-text-muted/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-text-muted">
        <Lock size={12} /> Locked
      </span>
    );
  if (status === "active")
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-accent">
        In Progress
      </span>
    );
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-green-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-green-600 dark:text-green-400">
      <Check size={12} /> Complete
    </span>
  );
}

function PromptingGuidelineBox({ html }: { html: string }) {
  return (
    <div className="rounded-lg border-l-4 border-l-amber-500 bg-amber-50/50 dark:bg-amber-950/15 p-4">
      <div className="flex items-center gap-1.5 mb-2">
        <MessageSquare size={13} className="text-amber-500" />
        <span className="text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
          Prompting guideline
        </span>
      </div>
      <div
        className="prose text-slate-800 dark:prose-invert dark:text-gray-300 text-[14px] leading-relaxed"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
  );
}

function CheckpointBox({ html }: { html: string }) {
  return (
    <div className="rounded-lg border-2 border-blue-300 bg-blue-50 dark:border-blue-500/30 dark:bg-blue-950/20 p-4">
      <div className="text-xs font-bold uppercase tracking-wider text-blue-700 dark:text-blue-400 mb-2">
        Before you move on
      </div>
      <div
        className="prose text-blue-900 dark:text-blue-100 text-sm"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
  );
}

function RevealSection({ title, html }: { title: string; html: string }) {
  return (
    <div>
      <h4 className="text-base font-semibold text-text-primary mb-3">{title}</h4>
      <div
        className="prose text-text-secondary text-sm"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
  );
}

function unlockButtonLabel(phaseKey: string): string {
  switch (phaseKey) {
    case "brief": return "I have my question — start the triage";
    case "source_triage": return "Sources audited — start deep research";
    case "deep_research": return "Research complete — frame the insight";
    case "insight_framing": return "Insight framed — build the deliverable";
    default: return "Continue";
  }
}

function unlockHint(phaseKey: string): string {
  switch (phaseKey) {
    case "brief": return "Write your research question to continue.";
    case "source_triage": return "Give a verdict on every file to continue.";
    case "deep_research": return "Select a research approach and confirm you challenged the output.";
    case "insight_framing": return "Flag at least one gap in your data to continue.";
    default: return "";
  }
}
