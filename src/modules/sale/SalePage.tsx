"use client";

import { useState } from "react";
import Link from "next/link";
import { Container } from "@/components/sections";
import { BUNDLES } from "@/modules/pricing/bundles";
import { PRICING_CATEGORIES } from "@/modules/pricing/data";
import { SaleLockInForm } from "./SaleLockInForm";
import { useSaleClock } from "./useSaleClock";
import { CUSTOM_SERVICE } from "./services";
import {
  costOfWaiting,
  countdownParts,
  dayLabel,
  discounted,
  dollars,
  saleLadder,
  saleLine,
  saved,
  type SaleSettings,
  type SaleState,
} from "./sale";

/* The declining-discount sale page.

   ── The urgency, and why it's built this way ──────────────────────────────
   Every tactic here is one a visitor can verify, because the research on this
   is consistent on one point: manufactured urgency is now the thing people
   notice, and a looping timer or an invented "3 spots left!" costs more trust
   than the sale earns. So:

   • The deadline is real and it is midnight. The timer counts to an actual
     event — the percentage on this page changing — not to a reset.
   • The whole schedule is published (The ladder, below). A visitor can read
     what every remaining day of the year costs. Showing the future is what
     makes "today is the best day" a fact instead of a claim, and it is the
     strongest thing on the page.
   • Loss is framed in dollars, not adjectives: each package says what one
     day's delay costs on its own price, which is arithmetic against the
     published ladder.
   • Anchoring is done with the real published "from" price struck through,
     never an inflated one.
   • The objection is answered instead of pressured. "We're not ready to start
     in December" is the real reason a December sale loses a deal, so the
     mechanism is a lock-in: the rate is held for the honour window, so acting
     today and starting in March are compatible.
   • Risk is removed at the button: locking is a quote request, it costs
     nothing and books nothing, and the copy says so right under the CTA.
   • Scarcity is only claimed if the studio actually set a capacity note. The
     field is blank by default (see sale.ts) and nothing invents one.
   • One action, repeated. Hero, every card, the sticky bar and the closer all
     point at the same form.

   Rendered on the client so the percentage, the countdown and every price on
   the page come from one clock and roll over together at midnight without a
   reload. The server still renders the HTML, so the page is complete for
   crawlers and before hydration. */

const FOCUS =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg";

const GROUND =
  "radial-gradient(90% 70% at 50% 0%, var(--color-accent-soft), transparent 62%), radial-gradient(70% 60% at 85% 20%, var(--color-mahogany-soft), transparent 70%)";

function Cta({
  children,
  href = "#lock-in",
  onClick,
  tone = "gold",
  className = "",
}: {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  tone?: "gold" | "ghost";
  className?: string;
}) {
  const skin =
    tone === "gold"
      ? "bg-accent text-bg border-accent hover:bg-transparent hover:text-accent"
      : "bg-transparent text-ink border-rule hover:border-accent hover:text-accent";
  return (
    <a
      href={href}
      onClick={onClick}
      className={`inline-block rounded-full border font-semibold uppercase text-[0.84rem] sm:text-[0.88rem] tracking-[0.08em] px-[1.7em] sm:px-[1.9em] py-[0.85em] text-center transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 ${skin} ${FOCUS} ${className}`}
    >
      {children}
    </a>
  );
}

function Unit({ value, label }: { value: number; label: string }) {
  return (
    <div className="text-center">
      <span className="block font-display text-[clamp(1.9rem,6vw,2.9rem)] font-semibold leading-none tabular-nums">
        {String(value).padStart(2, "0")}
      </span>
      <span className="mt-1.5 block text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-muted">
        {label}
      </span>
    </div>
  );
}

/** The countdown itself. What it is counting to is in `state.deadlineKind`, so
    the sentence above it is never a guess: it says "drops to 49%" only while
    something actually drops. */
function Countdown({ state, now }: { state: SaleState; now: number }) {
  const { hours, minutes, seconds } = countdownParts(state.deadline, now);
  const heading =
    state.deadlineKind === "drop"
      ? `Drops to ${state.nextPct}% in`
      : state.deadlineKind === "start"
        ? "Opens in"
        : "Sale ends in";

  // How much of the window has already gone. A bar reads faster than digits,
  // and it is the same real number — not a decorative animation.
  const span = state.deadlineKind === "drop" ? 86_400_000 : Math.max(1, state.deadline - state.startsAt);
  const left = Math.max(0, Math.min(1, (state.deadline - now) / span));

  return (
    <div className="rounded-lg border border-rule bg-surface/70 p-5 sm:p-6">
      <p className="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-accent">{heading}</p>
      <div className="mt-3.5 flex items-start gap-5 sm:gap-7">
        <Unit value={hours} label="Hours" />
        <span aria-hidden="true" className="font-display text-[clamp(1.6rem,5vw,2.4rem)] leading-none text-muted/50">
          :
        </span>
        <Unit value={minutes} label="Minutes" />
        <span aria-hidden="true" className="font-display text-[clamp(1.6rem,5vw,2.4rem)] leading-none text-muted/50">
          :
        </span>
        <Unit value={seconds} label="Seconds" />
      </div>
      <div className="mt-5 h-1 rounded-full bg-surface-2 overflow-hidden" aria-hidden="true">
        <div
          className="h-full rounded-full bg-accent transition-[width] duration-1000 ease-linear"
          style={{ width: `${left * 100}%` }}
        />
      </div>
      <p className="mt-3 text-muted text-[0.8rem]">
        {state.deadlineKind === "drop"
          ? `At midnight ${weekday(state.today)} this page will say ${state.nextPct}%. It does not go back up.`
          : state.deadlineKind === "start"
            ? "The discount starts at its highest and falls from there."
            : "After that, rates return to the published card."}
      </p>
    </div>
  );
}

/** Day-of-week for an ISO day, so "midnight Tuesday" reads as a real moment
    rather than an abstraction. Formatted at UTC noon, like dayLabel, so the day
    can't slide either side of a timezone. */
function weekday(iso: string): string {
  const d = new Date(`${iso}T12:00:00Z`);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-US", { weekday: "long", timeZone: "UTC" });
}

/** How many services the discount actually applies to — counted from the rate
    card rather than written down, so the sentence can't go stale. */
const SERVICE_COUNT = PRICING_CATEGORIES.reduce((n, c) => n + c.services.length, 0);

/* ------------------------------------------------------------------ ladder -- */

/** The published schedule — the honesty that makes the rest believable. Past
    days are struck through, today is lit, and every future day shows exactly
    what waiting for it costs. */
function Ladder({ settings, state }: { settings: SaleSettings; state: SaleState }) {
  const days = saleLadder(settings);
  const todayIndex = state.phase === "live" ? state.dayOf - 1 : state.phase === "before" ? -1 : days.length;

  return (
    <ol className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-2">
      {days.map((d) => {
        const past = d.index < todayIndex;
        const today = d.index === todayIndex;
        return (
          <li
            key={d.iso}
            aria-current={today ? "date" : undefined}
            className={`rounded-md border px-3 py-2.5 text-center transition-colors ${
              today
                ? "border-accent bg-accent-soft"
                : past
                  ? "border-rule/60 bg-transparent opacity-45"
                  : "border-rule bg-surface"
            }`}
          >
            <span className="block text-[0.68rem] font-medium uppercase tracking-[0.12em] text-muted">
              {dayLabel(d.iso, { month: "short" })}
            </span>
            <span
              className={`block font-display text-[1.15rem] font-semibold tabular-nums ${
                today ? "text-accent" : past ? "line-through" : ""
              }`}
            >
              {d.pct}%
            </span>
            {today && (
              <span className="block text-[0.6rem] font-semibold uppercase tracking-[0.14em] text-accent">
                Today
              </span>
            )}
          </li>
        );
      })}
    </ol>
  );
}

/* ----------------------------------------------------------------- packages -- */

function PackageCard({
  bundle,
  state,
  settings,
  onPick,
}: {
  bundle: (typeof BUNDLES)[number];
  state: SaleState;
  settings: SaleSettings;
  onPick: (id: string) => void;
}) {
  const today = discounted(bundle.floor, state.pct);
  const savedNow = saved(bundle.floor, state.pct);
  const perDay = costOfWaiting(bundle.floor, settings, state);

  return (
    <div className="flex flex-col rounded-lg border border-rule bg-surface p-6 sm:p-7">
      <h3 className="font-display text-[1.25rem] font-semibold">{bundle.name}</h3>
      <p className="text-muted text-[0.9rem] leading-relaxed mt-1.5">{bundle.tagline}</p>

      <div className="mt-6">
        {/* Anchor first, in the real published figure — then the number that
            replaces it today. */}
        <p className="text-[0.82rem] text-muted">
          <span className="line-through">{bundle.from.replace("from ", "")}</span>
          <span className="ml-2 rounded-full bg-accent-soft px-2 py-0.5 text-[0.72rem] font-semibold tracking-[0.04em] text-accent tabular-nums">
            −{state.pct}%
          </span>
        </p>
        <p className="font-display text-[clamp(2rem,5vw,2.5rem)] font-semibold leading-none tracking-[-0.02em] mt-1.5 tabular-nums">
          from {dollars(today)}
        </p>
        <p className="text-[0.86rem] text-accent mt-2 tabular-nums">
          You save {dollars(savedNow)} today
        </p>
        {perDay > 0 && (
          <p className="text-muted text-[0.82rem] mt-0.5 tabular-nums">
            Waiting until tomorrow costs {dollars(perDay)} of that.
          </p>
        )}
      </div>

      <Cta onClick={() => onPick(bundle.id)} className="mt-6 w-full" tone="ghost">
        Lock {state.pct}% on {bundle.name}
      </Cta>
    </div>
  );
}

/* --------------------------------------------------------------------- page -- */

export function SalePage({
  settings,
  serverNow,
}: {
  settings: SaleSettings;
  /** The studio's clock at render time — see useSaleClock. */
  serverNow: number;
}) {
  const { state, now } = useSaleClock(settings, serverNow);
  const [service, setService] = useState<string>(CUSTOM_SERVICE);

  const pick = (id: string) => setService(id);
  const windowLabel = `${dayLabel(settings.startDate)} – ${dayLabel(settings.endDate, {
    year: "numeric",
  })}`;

  /* Once the last day has passed the offer is gone, and the page says so
     plainly rather than leaving a dead countdown on screen. Rates already
     locked are unaffected, which is the sentence someone who locked one needs
     to read here. */
  if (state.phase === "ended" || !settings.enabled) {
    return (
      <section className="pt-[clamp(8rem,16vh,11rem)] pb-[clamp(5rem,10vh,8rem)]">
        <Container className="max-w-150 text-center">
          <p className="font-body text-[0.72rem] font-semibold uppercase tracking-[0.28em] text-accent">
            {settings.eyebrow}
          </p>
          <h1 className="font-display font-semibold leading-[1.04] tracking-[-0.02em] text-[clamp(2.1rem,6vw,3.4rem)] mt-4">
            {settings.endedTitle}
          </h1>
          <p className="text-muted text-[1.04rem] leading-relaxed mt-5">{settings.endedBody}</p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Cta href="/#contact">Tell us what you&apos;re planning</Cta>
            <Cta href="/pricing" tone="ghost">
              See the rate card
            </Cta>
          </div>
        </Container>
      </section>
    );
  }

  const production = BUNDLES.filter((b) => b.family === "production");
  const events = BUNDLES.filter((b) => b.family === "event");

  return (
    <>
      {/* ---------------------------------------------------------- hero -- */}
      <section className="relative overflow-hidden pt-[clamp(7rem,14vh,10rem)] pb-[clamp(3.5rem,7vh,5.5rem)]">
        <div aria-hidden="true" className="absolute inset-0 -z-10" style={{ background: GROUND }} />
        <Container>
          <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-10 lg:gap-14 items-start">
            <div>
              <p className="font-body text-[0.72rem] sm:text-[0.78rem] font-semibold uppercase tracking-[0.28em] text-accent">
                {settings.eyebrow}
                <span className="text-muted">
                  {" · "}
                  {state.phase === "live" ? `Day ${state.dayOf} of ${state.totalDays}` : windowLabel}
                </span>
              </p>

              {/* The number is the headline. Everything else on the page
                  explains it. */}
              {/* Number, word, scope — in that order and on their own lines, so
                  nothing orphans at an awkward width. */}
              <p className="mt-5 flex items-end gap-3">
                <span className="font-display font-semibold leading-[0.82] tracking-[-0.04em] text-[clamp(5rem,19vw,11rem)] text-accent tabular-nums">
                  {state.pct}%
                </span>
                <span className="font-display font-semibold uppercase leading-none tracking-[0.04em] text-[clamp(1.4rem,4.5vw,2.4rem)] pb-[0.3em]">
                  off
                </span>
              </p>
              <p className="text-muted text-[0.95rem] mt-1.5">
                every service in the studio, today only at this number
              </p>

              <h1 className="font-display font-semibold leading-[1.06] tracking-[-0.02em] text-[clamp(1.7rem,4.6vw,2.8rem)] mt-4">
                {saleLine(settings.title, state, settings)}
              </h1>
              <p className="text-muted text-[1.02rem] sm:text-[1.08rem] leading-relaxed mt-5 max-w-144">
                {settings.lede}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Cta onClick={() => pick(service)}>{settings.ctaLabel}</Cta>
                <Cta href="/pricing" tone="ghost">
                  Price an exact scope
                </Cta>
              </div>

              {settings.capacityNote && (
                <p className="mt-5 text-[0.88rem] text-ink/80">{settings.capacityNote}</p>
              )}
              <p className="mt-4 text-muted text-[0.84rem]">
                Locking a rate is a quote request — it costs nothing and books nothing.
              </p>
            </div>

            <div className="lg:pt-[3.5rem]">
              <Countdown state={state} now={now} />
            </div>
          </div>
        </Container>
      </section>

      {/* -------------------------------------------------------- ladder -- */}
      <section className="py-[clamp(3.5rem,8vh,6rem)] border-y border-rule">
        <Container>
          <div className="max-w-152">
            <p className="font-body text-[0.78rem] font-medium uppercase tracking-[0.32em] text-accent">
              The schedule
            </p>
            <h2 className="font-display font-semibold leading-[1.08] tracking-[-0.015em] text-[clamp(1.8rem,4vw,2.8rem)] mt-2">
              Published in full, so you can check it.
            </h2>
            <p className="text-muted text-[1.02rem] leading-relaxed mt-4">
              Every day of the sale and the discount it carries. The number falls by{" "}
              {settings.stepPct}
              {settings.stepPct === 1 ? " point" : " points"} at midnight and never climbs back —
              there is no reset, no extension and no secret better price later. Today is the lowest
              this page will ever price your project.
            </p>
          </div>
          <div className="mt-9">
            <Ladder settings={settings} state={state} />
          </div>
        </Container>
      </section>

      {/* ------------------------------------------------------ packages -- */}
      <section className="py-[clamp(4rem,9vh,6.5rem)]">
        <Container>
          <div className="max-w-152">
            <p className="font-body text-[0.78rem] font-medium uppercase tracking-[0.32em] text-accent">
              At today&apos;s rate
            </p>
            <h2 className="font-display font-semibold leading-[1.08] tracking-[-0.015em] text-[clamp(1.8rem,4vw,2.8rem)] mt-2">
              What {state.pct}% does to the price list.
            </h2>
            <p className="text-muted text-[1.02rem] leading-relaxed mt-4">
              The struck-through figures are the studio&apos;s published starting prices — the same
              ones on the{" "}
              <Link href="/pricing" className="text-accent hover:underline underline-offset-4">
                rate card
              </Link>
              . The discount applies to all {SERVICE_COUNT} services on it, not only these
              packages.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-4 sm:gap-5 mt-10">
            {production.map((b) => (
              <PackageCard key={b.id} bundle={b} state={state} settings={settings} onPick={pick} />
            ))}
          </div>

          <h3 className="font-display text-[1.1rem] font-semibold mt-12 mb-4">
            Event coverage, same discount
          </h3>
          <div className="grid md:grid-cols-3 gap-4 sm:gap-5">
            {events.map((b) => (
              <PackageCard key={b.id} bundle={b} state={state} settings={settings} onPick={pick} />
            ))}
          </div>

          <div className="mt-10 rounded-lg border border-rule bg-surface p-6 sm:p-7 flex flex-wrap items-center justify-between gap-5">
            <p className="text-[0.98rem] max-w-128">
              <span className="font-semibold">Something else in mind?</span>{" "}
              <span className="text-muted">
                Build the exact scope in the calculator and bring it back here — the estimate
                attaches to your lock-in, priced at today&apos;s {state.pct}%.
              </span>
            </p>
            <Cta href="/pricing" tone="ghost">
              Open the calculator
            </Cta>
          </div>
        </Container>
      </section>

      {/* --------------------------------------------------- how it works -- */}
      <section className="py-[clamp(3.5rem,8vh,6rem)] border-y border-rule">
        <Container>
          <div className="max-w-152">
            <p className="font-body text-[0.78rem] font-medium uppercase tracking-[0.32em] text-accent">
              How locking works
            </p>
            <h2 className="font-display font-semibold leading-[1.08] tracking-[-0.015em] text-[clamp(1.8rem,4vw,2.8rem)] mt-2">
              You don&apos;t have to be ready to start.
            </h2>
            <p className="text-muted text-[1.02rem] leading-relaxed mt-4">
              That&apos;s the point of a lock-in. Today&apos;s percentage gets attached to your name
              and held for {settings.honorDays} days, so a project that begins in the new year is
              still priced at the number you can see right now.
            </p>
          </div>

          <ol className="grid sm:grid-cols-3 gap-4 sm:gap-5 mt-10">
            {[
              {
                t: "Lock the rate",
                d: `One short form. You get a code and a written percentage — today's ${state.pct}%, whatever the page says by the time we speak.`,
              },
              {
                t: "We quote at that rate",
                d: "A personal reply within one business day, with the scope and the discounted total laid out. No obligation attached to it.",
              },
              {
                t: "Start when it suits you",
                d: `Book now or in the new year. The rate holds for ${settings.honorDays} days from the day you locked it.`,
              },
            ].map((s, i) => (
              <li key={s.t} className="rounded-lg border border-rule bg-surface p-6">
                <span className="font-display text-[0.9rem] font-semibold text-accent tabular-nums">
                  0{i + 1}
                </span>
                <h3 className="font-display text-[1.1rem] font-semibold mt-2">{s.t}</h3>
                <p className="text-muted text-[0.92rem] leading-relaxed mt-2">{s.d}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* ----------------------------------------------------------- form -- */}
      <section id="lock-in" className="py-[clamp(4rem,9vh,6.5rem)] scroll-mt-24">
        <Container>
          <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-10 lg:gap-14 items-start">
            <div className="lg:sticky lg:top-28">
              <p className="font-body text-[0.78rem] font-medium uppercase tracking-[0.32em] text-accent">
                {state.phase === "before" ? "Opens soon" : `Locking ${state.pct}%`}
              </p>
              <h2 className="font-display font-semibold leading-[1.08] tracking-[-0.015em] text-[clamp(1.8rem,4vw,2.8rem)] mt-2">
                {settings.lockTitle}
              </h2>
              <p className="text-muted text-[1.02rem] leading-relaxed mt-4">{settings.lockLede}</p>

              {state.phase === "live" && (
                <div className="mt-7">
                  <Countdown state={state} now={now} />
                </div>
              )}

              <dl className="mt-7 grid gap-2.5 text-[0.9rem]">
                {[
                  ["Today's discount", `${state.pct}% off every service`],
                  ["Rate held for", `${settings.honorDays} days from locking`],
                  ["Costs", "Nothing — it's a quote request"],
                  ["Reply", "Personally, within one business day"],
                ].map(([k, v]) => (
                  <div key={k} className="flex items-baseline justify-between gap-4 border-b border-rule pb-2.5">
                    <dt className="text-muted">{k}</dt>
                    <dd className="font-medium text-right">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="rounded-lg border border-rule bg-surface p-6 sm:p-8">
              {state.phase === "before" ? (
                <div className="text-center py-6">
                  <p className="font-display text-[1.4rem] font-semibold">
                    The sale opens {weekday(settings.startDate)}, {dayLabel(settings.startDate)}.
                  </p>
                  <p className="text-muted text-[0.98rem] leading-relaxed mt-3 max-w-100 mx-auto">
                    It starts at {settings.startPct}% and falls from there. If you&apos;d rather not
                    wait, tell us what you&apos;re planning and we&apos;ll have the quote ready for
                    day one.
                  </p>
                  <Cta href="/#contact" className="mt-7">
                    Start the conversation
                  </Cta>
                </div>
              ) : (
                <SaleLockInForm
                  settings={settings}
                  pct={state.pct}
                  service={service}
                  onServiceChange={setService}
                />
              )}
            </div>
          </div>
        </Container>
      </section>

      {/* -------------------------------------------------------- answers -- */}
      <section className="py-[clamp(3.5rem,8vh,6rem)] border-t border-rule">
        <Container>
          <h2 className="font-display font-semibold leading-[1.08] tracking-[-0.015em] text-[clamp(1.8rem,4vw,2.6rem)] max-w-152">
            The fair questions.
          </h2>
          <div className="grid md:grid-cols-2 gap-x-10 gap-y-7 mt-9 max-w-200">
            {[
              {
                q: "Is this a real discount or an inflated list price?",
                a: `The struck-through figures are the studio's own published prices, on the rate card all year. Nothing was raised for December. You can check any of them on the pricing page.`,
              },
              {
                q: "What if I'm not ready to start a project yet?",
                a: `Then lock the rate and start later. That's what the ${settings.honorDays}-day window is for — the discount is tied to when you lock it, not when you shoot.`,
              },
              {
                q: "Does the discount really drop every day?",
                a: `Yes, by ${settings.stepPct} point${settings.stepPct === 1 ? "" : "s"} at midnight, on the schedule published above. It is the same arithmetic whether or not anyone is watching, and it isn't extended afterwards.`,
              },
              {
                q: "What happens after the sale?",
                a: "Rates return to the published card. Anything locked while the sale was live stays honoured for its full window — including into the new year.",
              },
              {
                q: "Can I combine it with another offer?",
                a: "No — one discount per project, and it applies to new work rather than anything already booked. The full rules are under the form.",
              },
              {
                q: "What do I actually get by locking?",
                a: "A code, a written percentage, and a quote built at that percentage. No deposit, no contract, and no obligation to proceed.",
              },
            ].map((item) => (
              <div key={item.q}>
                <h3 className="font-display text-[1.04rem] font-semibold">{item.q}</h3>
                <p className="text-muted text-[0.94rem] leading-relaxed mt-2">{item.a}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* -------------------------------------------------------- closing -- */}
      <section className="relative overflow-hidden py-[clamp(4rem,10vh,7rem)]">
        <div aria-hidden="true" className="absolute inset-0 -z-10" style={{ background: GROUND }} />
        <Container className="max-w-152 text-center">
          <h2 className="font-display font-semibold leading-[1.06] tracking-[-0.02em] text-[clamp(1.9rem,5vw,3rem)]">
            {saleLine(settings.closingTitle, state, settings)}
          </h2>
          <p className="text-muted text-[1.04rem] leading-relaxed mt-5">{settings.closingLede}</p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Cta>
              {settings.ctaLabel} — {state.pct}%
            </Cta>
            <Cta href="/work" tone="ghost">
              See the work first
            </Cta>
          </div>
        </Container>
      </section>

      {/* The one action, always within reach on a phone, where the form is a
          long scroll away. Carries the live number so it stays honest. */}
      <div className="lg:hidden sticky bottom-0 z-40 border-t border-rule bg-bg/95 backdrop-blur-xl px-[4vw] py-3">
        <div className="flex items-center gap-3">
          <div className="min-w-0">
            <p className="font-display text-[1.05rem] font-semibold leading-none tabular-nums">
              {state.pct}% off
            </p>
            <p className="text-muted text-[0.72rem] mt-1 tabular-nums">
              {state.deadlineKind === "drop" ? `${state.nextPct}% in ` : "Ends in "}
              {hm(state.deadline, now)}
            </p>
          </div>
          <Cta className="ml-auto shrink-0 !px-[1.3em] !py-[0.7em] !text-[0.76rem]">Lock it in</Cta>
        </div>
      </div>
    </>
  );
}

/** Compact "11h 24m" for the sticky bar, where three units don't fit. */
function hm(deadline: number, now: number): string {
  const { hours, minutes, seconds } = countdownParts(deadline, now);
  if (hours > 0) return `${hours}h ${String(minutes).padStart(2, "0")}m`;
  if (minutes > 0) return `${minutes}m ${String(seconds).padStart(2, "0")}s`;
  return `${seconds}s`;
}
