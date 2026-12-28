import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { userDb } from "@/lib/db";
import { longDay } from "@/modules/projects/dates";
import { phaseNow } from "@/modules/projects/stages";
import { PhaseTrack } from "../../PhaseTrack";
import { PortalHeader } from "../../PortalHeader";
import { Updates, type Update } from "../../Updates";
import { DeliverableList } from "./DeliverableList";

export const metadata: Metadata = {
  title: "Project — Client Portal",
  robots: { index: false, follow: false },
};

export default async function PortalProjectPage({ params }: { params: Promise<{ id: string }> }) {
  const session = await requireUser();
  const { id } = await params;
  const db = await userDb();

  // RLS scopes this query to the client's own projects (admins see all)
  const { data: project } = await db.from("projects").select("*").eq("id", id).single();
  if (!project) notFound();

  const [{ data: deliverables }, { data: activities }] = await Promise.all([
    db
      .from("deliverables")
      .select("id, title, status, storage_path, review_versions(version, status)")
      .eq("project_id", id)
      .order("created_at", { ascending: false }),
    db.from("activities").select("body, created_at").eq("project_id", id).order("created_at", { ascending: false }).limit(15),
  ]);

  return (
    <main className="min-h-svh">
      <PortalHeader email={session.email} isAdmin={session.role === "admin"} />

      <div className="w-[min(1200px,92vw)] mx-auto pt-12 pb-24">
        <Link href="/portal" className="text-muted text-[0.95rem] underline decoration-rule underline-offset-4 hover:text-accent transition-colors">
          All projects
        </Link>
        <h1 className="font-display font-semibold tracking-[-0.03em] leading-[1.04] text-balance text-[clamp(2.3rem,5.4vw,4.2rem)] mt-4">
          {project.title}
        </h1>
        {project.description && <p className="text-muted text-[1.05rem] mt-5 max-w-[62ch] leading-relaxed">{project.description}</p>}

        <section className="mt-12">
          <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1 mb-5">
            <h2 className="font-display text-[1.35rem] font-semibold tracking-[-0.015em]">{phaseNow(project.stage)}</h2>
            {project.due_date && <p className="text-muted text-[0.98rem]">Target delivery {longDay(project.due_date)}</p>}
          </div>
          <PhaseTrack stage={project.stage} large />
        </section>

        <div className="grid lg:grid-cols-[1.7fr_1fr] gap-x-16 gap-y-14 mt-16 items-start">
          <section>
            <h2 className="font-display text-[1.7rem] font-semibold tracking-[-0.02em] mb-5">Deliverables</h2>
            <DeliverableList
              deliverables={(deliverables ?? []).map((d) => {
                const latest = [...((d.review_versions as unknown as { version: number; status: string }[]) ?? [])].sort(
                  (a, b) => b.version - a.version
                )[0];
                return {
                  id: d.id,
                  title: d.title,
                  status: d.status,
                  storagePath: d.storage_path,
                  version: latest?.version ?? null,
                  changesRequested: latest?.status === "changes_requested",
                };
              })}
            />
          </section>

          <section>
            <h2 className="font-display text-[1.35rem] font-semibold tracking-[-0.015em] mb-4">Project updates</h2>
            <Updates items={activities as Update[] | null} empty="No updates yet." />
          </section>
        </div>
      </div>
    </main>
  );
}
