import { PHASES, phaseIndex } from "@/modules/projects/stages";

/** Where a project stands, as one strip of six. */
export function PhaseTrack({ stage, large = false }: { stage: string; large?: boolean }) {
  const at = phaseIndex(stage);
  const done = stage === "completed";
  return (
    <ol aria-label="Production progress" className="flex gap-1">
      {PHASES.map((p, i) => {
        const state = done || i < at ? "past" : i === at ? "now" : "next";
        return (
          <li key={p.label} aria-current={state === "now" ? "step" : undefined} className={`min-w-0 ${state === "now" ? "flex-[1.8]" : "flex-1"}`}>
            <span
              aria-hidden="true"
              className={`block rounded-sm ${large ? "h-3" : "h-2"} ${
                state === "now" ? "bg-accent" : state === "past" ? "bg-accent/45" : "bg-surface-2"
              }`}
            />
            {/* On a phone only the current phase has room for its name. */}
            <span
              className={`mt-2 block truncate ${large ? "text-[0.98rem]" : "text-[0.86rem]"} ${
                state === "now" ? "font-semibold text-ink" : "text-muted max-sm:sr-only"
              }`}
            >
              {p.label}
            </span>
          </li>
        );
      })}
    </ol>
  );
}
