import type { Metadata } from "next";
import { requireUser } from "@/lib/auth";
import { userDb } from "@/lib/db";
import { PortalHeader } from "../PortalHeader";
import { SocialWorkspace } from "@/components/SocialWorkspace";
import type { PostStatus } from "@/modules/social/platforms";

export const metadata: Metadata = {
  title: "Social Workspace — Client Portal",
  robots: { index: false, follow: false },
};

export default async function PortalSocialPage() {
  const session = await requireUser();
  const db = await userDb();

  // RLS scopes everything to the client's own rows (templates include studio-wide)
  const [{ data: posts }, { data: templates }, { data: assets }] = await Promise.all([
    db.from("social_posts").select("*").order("created_at", { ascending: false }).limit(200),
    db.from("content_templates").select("id, kind, name, body").order("name"),
    db.from("assets").select("name, storage_path").order("created_at", { ascending: false }).limit(100),
  ]);

  return (
    <main className="min-h-svh">
      <PortalHeader email={session.email} />

      <div className="w-[min(1200px,92vw)] mx-auto py-12">
        <h1 className="font-display font-semibold tracking-[-0.025em] text-[clamp(2.1rem,4.8vw,3.4rem)] mb-8">
          Social workspace
        </h1>

        <SocialWorkspace
          clientId={session.clientId ?? ""}
          posts={(posts ?? []).map((p) => ({
            id: p.id,
            platforms: p.platforms ?? [],
            caption: p.caption ?? "",
            hashtags: p.hashtags ?? "",
            mediaPaths: p.media_paths ?? [],
            scheduledFor: p.scheduled_for,
            status: p.status as PostStatus,
            createdAt: p.created_at,
          }))}
          templates={(templates ?? []).map((t) => ({ id: t.id, kind: t.kind, name: t.name, body: t.body }))}
          assets={(assets ?? []).map((a) => ({ name: a.name, storagePath: a.storage_path }))}
        />
      </div>
    </main>
  );
}
