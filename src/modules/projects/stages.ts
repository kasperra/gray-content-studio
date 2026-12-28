/* The production pipeline — order matters (index = progress). */

export const STAGES = [
  { id: "lead", label: "Lead" },
  { id: "proposal", label: "Proposal" },
  { id: "contract", label: "Contract" },
  { id: "deposit", label: "Deposit" },
  { id: "pre_production", label: "Pre-Production" },
  { id: "production", label: "Production" },
  { id: "editing", label: "Editing" },
  { id: "review", label: "Review" },
  { id: "revisions", label: "Revisions" },
  { id: "approval", label: "Approval" },
  { id: "delivery", label: "Delivery" },
  { id: "completed", label: "Completed" },
] as const;

export type StageId = (typeof STAGES)[number]["id"];

export function stageIndex(id: string): number {
  return Math.max(0, STAGES.findIndex((s) => s.id === id));
}

export function stageLabel(id: string): string {
  return STAGES.find((s) => s.id === id)?.label ?? id;
}

/* What a client sees: the twelve steps the studio tracks, as the six they'd
   recognise. "Lead" and "Contract" are our bookkeeping, not their project. */
export const PHASES: { label: string; now: string; stages: StageId[] }[] = [
  { label: "Booking", now: "We're getting the paperwork settled.", stages: ["lead", "proposal", "contract", "deposit"] },
  { label: "Planning", now: "We're planning the shoot.", stages: ["pre_production"] },
  { label: "Filming", now: "We're filming.", stages: ["production"] },
  { label: "Editing", now: "Your footage is in the edit.", stages: ["editing"] },
  { label: "Review", now: "The cut is in review.", stages: ["review", "revisions", "approval"] },
  { label: "Delivered", now: "We're preparing your final files.", stages: ["delivery", "completed"] },
];

export function phaseIndex(stage: string): number {
  return Math.max(0, PHASES.findIndex((p) => (p.stages as string[]).includes(stage)));
}

/** One line on where the project stands. */
export function phaseNow(stage: string): string {
  return stage === "completed" ? "This project is finished." : PHASES[phaseIndex(stage)].now;
}
