"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { uploadClientFile, getDownloadUrl } from "@/lib/storage";
import {
  addReviewVersion,
  addReviewComment,
  toggleCommentResolved,
  setVersionStatus,
} from "@/modules/review/actions";

type Version = {
  id: string;
  version: number;
  storagePath: string;
  status: "in_review" | "changes_requested" | "approved";
  createdAt: string;
};

type Comment = {
  id: string;
  body: string;
  timestampSeconds: number | null;
  resolved: boolean;
  authorName: string;
  createdAt: string;
};

const statusChip: Record<Version["status"], { label: string; cls: string }> = {
  in_review: { label: "in review", cls: "text-[#8db4d9]" },
  changes_requested: { label: "changes requested", cls: "text-[#d98a7a]" },
  approved: { label: "approved", cls: "text-[#8ec98e]" },
};

function fmtTime(s: number): string {
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);
  return `${m}:${String(sec).padStart(2, "0")}`;
}

export function ReviewRoom({
  isAdmin,
  deliverable,
  versions,
  activeVersionId,
  comments,
}: {
  isAdmin: boolean;
  deliverable: { id: string; title: string; clientId: string };
  versions: Version[];
  activeVersionId: string | null;
  comments: Comment[];
}) {
  const router = useRouter();
  const videoRef = useRef<HTMLVideoElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const draftRef = useRef<HTMLTextAreaElement>(null);
  const [playback, setPlayback] = useState<{
    versionId: string;
    url: string | null;
    error: string;
  } | null>(null);
  const [draft, setDraft] = useState("");
  const [atTime, setAtTime] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [msg, setMsg] = useState("");
  const [pending, startTransition] = useTransition();

  const active = versions.find((x) => x.id === activeVersionId) ?? null;

  // Playback is tagged with the version it was signed for, so switching versions
  // drops the previous URL by derivation. Resetting it with a setState at the top
  // of the effect below would let the old video paint once under the new version.
  const shown = playback && playback.versionId === active?.id ? playback : null;
  const videoUrl = shown?.url ?? null;
  const videoError = shown?.error ?? "";

  // Signed playback URL (4h) — only issued if the viewer may read this file
  useEffect(() => {
    if (!active) return;
    let cancelled = false;
    const versionId = active.id;
    const storagePath = active.storagePath;
    (async () => {
      const url = await getDownloadUrl("deliverables", storagePath, 60 * 60 * 4);
      if (cancelled) return;
      setPlayback(
        !url
          ? {
              versionId,
              url: null,
              error: "Could not load the video — please refresh or contact the studio.",
            }
          : { versionId, url, error: "" }
      );
    })();
    return () => {
      cancelled = true;
    };
  }, [active?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  const seek = (t: number) => {
    if (videoRef.current) {
      videoRef.current.currentTime = t;
      videoRef.current.play().catch(() => {});
    }
  };

  // Space plays, arrows step, C starts a comment. Typing and focused controls
  // keep their own keys, including the video's.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const v = videoRef.current;
      if (!v || e.metaKey || e.ctrlKey || e.altKey) return;
      if ((e.target as HTMLElement).closest("input, textarea, select, button, a, summary, video")) return;
      if (e.key === " ") {
        if (v.paused) v.play().catch(() => {});
        else v.pause();
      } else if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
        v.currentTime = Math.max(0, v.currentTime + (e.key === "ArrowLeft" ? -1 : 1) * (e.shiftKey ? 5 : 1));
      } else if (e.key.toLowerCase() === "c") {
        draftRef.current?.focus();
      } else return;
      e.preventDefault();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const postComment = () => {
    if (!active || !draft.trim()) return;
    startTransition(async () => {
      const res = await addReviewComment({
        versionId: active.id,
        deliverableId: deliverable.id,
        body: draft,
        timestampSeconds: atTime ? Math.round(currentTime * 100) / 100 : null,
      });
      setMsg(res.message);
      if (res.ok) {
        setDraft("");
        router.refresh();
      }
    });
  };

  const uploadVersion = () => {
    const file = fileRef.current?.files?.[0];
    if (!file) {
      setMsg("Choose a video file first.");
      return;
    }
    startTransition(async () => {
      setMsg("Uploading video — this can take a minute…");
      const { path, error } = await uploadClientFile("deliverables", deliverable.clientId, file, `review/${deliverable.id}`);
      if (error || !path) {
        setMsg(`Upload failed: ${error}`);
        return;
      }
      const res = await addReviewVersion({ deliverableId: deliverable.id, storagePath: path });
      setMsg(res.message);
      if (res.ok) {
        if (fileRef.current) fileRef.current.value = "";
        router.refresh();
      }
    });
  };

  const decide = (status: "approved" | "changes_requested") => {
    if (!active) return;
    if (status === "approved" && !confirm("Approve this version? The studio will move to final delivery.")) return;
    startTransition(async () => {
      const res = await setVersionStatus({ versionId: active.id, deliverableId: deliverable.id, status });
      setMsg(res.message);
      router.refresh();
    });
  };

  const openComments = comments.filter((c) => !c.resolved);
  const resolvedComments = comments.filter((c) => c.resolved);
  // The note about what's on screen now: the last one passed, for three seconds.
  const near = openComments.findLast(
    (c) => c.timestampSeconds !== null && currentTime >= c.timestampSeconds - 0.25 && currentTime < c.timestampSeconds + 3
  )?.id;

  return (
    <>
      <div className="flex items-center justify-between gap-4 flex-wrap mt-2 mb-6">
        <div>
          <h1 className="font-display text-[clamp(1.9rem,3.6vw,2.8rem)] font-semibold tracking-[-0.025em] leading-[1.08]">{deliverable.title}</h1>
          {active && (
            <span className="block mt-2 text-[1rem] text-muted">
              Version {active.version}, <span className={statusChip[active.status].cls}>{statusChip[active.status].label}</span>
            </span>
          )}
        </div>
        {versions.length > 1 && (
          <select
            value={active?.version ?? ""}
            onChange={(e) => router.push(`/review/${deliverable.id}?v=${e.target.value}`)}
            aria-label="Switch version"
            className="font-body text-[0.9rem] text-ink bg-surface border border-rule rounded px-3.5 py-2 cursor-pointer focus:outline-none focus:border-accent"
          >
            {versions.map((x) => (
              <option key={x.id} value={x.version}>
                Version {x.version} · {statusChip[x.status].label}
              </option>
            ))}
          </select>
        )}
      </div>

      {!active ? (
        <div className="bg-surface border border-rule rounded-lg p-10 text-center">
          <p className="text-muted">
            {isAdmin
              ? "No review versions yet — upload the first cut below."
              : "The first cut isn't ready yet. You'll see it here (and get an update) the moment it is."}
          </p>
        </div>
      ) : (
        <div className="grid lg:grid-cols-[1.6fr_1fr] gap-6 items-start">
          {/* Player */}
          <div>
            <div className="bg-black rounded-lg overflow-hidden border border-rule">
              {videoError ? (
                <div className="aspect-video flex items-center justify-center text-[#d98a7a] text-[0.9rem] px-6">{videoError}</div>
              ) : !videoUrl ? (
                <div className="aspect-video flex items-center justify-center text-muted text-[0.9rem]">Loading video…</div>
              ) : (
                <video
                  ref={videoRef}
                  src={videoUrl}
                  controls
                  playsInline
                  className="w-full aspect-video"
                  onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
                  onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
                />
              )}
            </div>

            {/* Every timed note, laid along the film. */}
            {duration > 0 && (
              <div className="mt-3">
                <div className="relative h-11 rounded-md bg-surface">
                  <div aria-hidden="true" className="absolute inset-y-0 left-0 rounded-l-md bg-surface-2" style={{ width: `${(currentTime / duration) * 100}%` }} />
                  <input
                    type="range"
                    min={0}
                    max={duration}
                    step={0.05}
                    value={currentTime}
                    onChange={(e) => {
                      const t = Number(e.target.value);
                      setCurrentTime(t);
                      if (videoRef.current) videoRef.current.currentTime = t;
                    }}
                    aria-label="Scrub the film"
                    aria-valuetext={`${fmtTime(currentTime)} of ${fmtTime(duration)}`}
                    className="reel-range peer absolute inset-0 h-full w-full opacity-0 cursor-ew-resize"
                  />
                  <div aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-md outline-accent peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2" />
                  <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-ink" style={{ left: `${(currentTime / duration) * 100}%` }} />
                  {comments.map(
                    (c) =>
                      c.timestampSeconds !== null && (
                        <button
                          key={c.id}
                          type="button"
                          onClick={() => seek(c.timestampSeconds!)}
                          title={`${fmtTime(c.timestampSeconds)} ${c.authorName}: ${c.body}`}
                          aria-label={`Jump to the note at ${fmtTime(c.timestampSeconds)}: ${c.body}`}
                          style={{ left: `${Math.min(100, (c.timestampSeconds / duration) * 100)}%` }}
                          className="group absolute top-1/2 grid h-11 w-6 -translate-x-1/2 -translate-y-1/2 place-items-center cursor-pointer rounded-sm focus-visible:outline-2 focus-visible:outline-accent"
                        >
                          <span
                            className={`block h-3.5 w-3.5 rounded-full border-2 border-bg transition-transform group-hover:scale-150 ${
                              c.resolved ? "bg-muted" : "bg-accent"
                            } ${near === c.id ? "scale-150" : ""}`}
                          />
                        </button>
                      )
                  )}
                </div>
                <p className="flex flex-wrap justify-between gap-x-6 mt-2 text-[0.88rem] text-muted">
                  <span className="tabular-nums">
                    {fmtTime(currentTime)} of {fmtTime(duration)}
                  </span>
                  <span className="max-lg:hidden">Space plays, arrows step a second, C adds a note</span>
                </p>
              </div>
            )}

            {/* Decision bar */}
            <div className="flex items-center gap-3 flex-wrap mt-6">
              {active.status !== "approved" && (
                <button
                  disabled={pending}
                  onClick={() => decide("approved")}
                  className="rounded-full bg-[#8ec98e] text-bg border border-[#8ec98e] font-semibold text-[0.98rem] px-6 py-3 hover:bg-transparent hover:text-[#8ec98e] transition-all disabled:opacity-60 cursor-pointer"
                >
                  Approve this version
                </button>
              )}
              {active.status === "in_review" && (
                <button
                  disabled={pending}
                  onClick={() => decide("changes_requested")}
                  className="rounded-full border border-rule text-ink font-semibold text-[0.98rem] px-6 py-3 hover:border-[#d98a7a] hover:text-[#d98a7a] transition-colors disabled:opacity-60 cursor-pointer"
                >
                  Request changes
                </button>
              )}
              {msg && <p className="text-muted text-[0.85rem]" role="status">{msg}</p>}
            </div>

            {/* Admin: upload next version */}
            {isAdmin && (
              <div className="mt-6 bg-surface border border-rule rounded-lg p-5">
                <h2 className="font-display text-[1.05rem] font-semibold mb-3">Upload New Version</h2>
                <div className="flex items-center gap-3 flex-wrap">
                  <input
                    ref={fileRef}
                    type="file"
                    accept="video/*"
                    aria-label="New version video file"
                    className="text-[0.85rem] text-muted file:mr-3 file:rounded-full file:border file:border-rule file:bg-transparent file:text-muted file:px-4 file:py-1.5 file:text-[0.78rem] file:cursor-pointer"
                  />
                  <button
                    disabled={pending}
                    onClick={uploadVersion}
                    className="rounded-full bg-accent text-bg border border-accent font-semibold uppercase text-[0.78rem] tracking-[0.08em] px-5 py-2 hover:bg-transparent hover:text-accent transition-all disabled:opacity-60 cursor-pointer"
                  >
                    {pending ? "Working…" : `Upload Version ${(versions[0]?.version ?? 0) + 1}`}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Comment rail */}
          <aside className="bg-surface border border-rule rounded-lg p-5 lg:sticky lg:top-6">
            <h2 className="font-display text-[1.15rem] font-semibold mb-4">
              Notes {openComments.length > 0 && <span className="text-muted font-normal">{openComments.length} open</span>}
            </h2>

            <div className="grid gap-2.5 mb-5">
              <textarea
                ref={draftRef}
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                /* Hold the frame being written about, so the pin stays on it. */
                onFocus={() => atTime && videoRef.current?.pause()}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) postComment();
                }}
                rows={3}
                aria-label="Your note"
                placeholder="What should change here?"
                className="w-full font-body text-base text-ink bg-bg border border-rule rounded-md px-3.5 py-2.5 placeholder:text-muted resize-y focus:outline-none focus:border-accent"
              />
              <label className="flex items-center gap-2 text-[0.92rem] text-muted cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={atTime}
                  onChange={(e) => setAtTime(e.target.checked)}
                  className="accent-[var(--color-accent)] w-4 h-4"
                />
                Pin to this moment, {fmtTime(currentTime)}
              </label>
              <button
                disabled={pending || !draft.trim()}
                onClick={postComment}
                className="rounded-full bg-accent text-bg border border-accent font-semibold text-[0.95rem] px-5 py-2.5 hover:bg-transparent hover:text-accent transition-all disabled:opacity-50 cursor-pointer justify-self-start"
              >
                Add note
              </button>
            </div>

            {comments.length === 0 && (
              <p className="text-muted text-[0.88rem]">No notes on this version yet.</p>
            )}

            <ul className="space-y-3">
              {openComments.map((c) => (
                <CommentCard key={c.id} c={c} lit={near === c.id} isAdmin={isAdmin} deliverableId={deliverable.id} onSeek={seek} pending={pending} startTransition={startTransition} router={router} />
              ))}
            </ul>

            {resolvedComments.length > 0 && (
              <details className="mt-5">
                <summary className="text-muted text-[0.82rem] cursor-pointer">
                  {resolvedComments.length} resolved
                </summary>
                <ul className="space-y-3 mt-3 opacity-60">
                  {resolvedComments.map((c) => (
                    <CommentCard key={c.id} c={c} isAdmin={isAdmin} deliverableId={deliverable.id} onSeek={seek} pending={pending} startTransition={startTransition} router={router} />
                  ))}
                </ul>
              </details>
            )}
          </aside>
        </div>
      )}
    </>
  );
}

function CommentCard({
  c,
  lit = false,
  isAdmin,
  deliverableId,
  onSeek,
  pending,
  startTransition,
  router,
}: {
  c: Comment;
  /** The film is at this note's moment. */
  lit?: boolean;
  isAdmin: boolean;
  deliverableId: string;
  onSeek: (t: number) => void;
  pending: boolean;
  startTransition: (fn: () => Promise<void>) => void;
  router: { refresh: () => void };
}) {
  return (
    <li className={`border rounded-md p-4 transition-colors ${lit ? "border-accent bg-accent-soft" : "border-rule"}`}>
      <div className="flex items-center justify-between gap-3">
        <span className="text-[0.92rem] font-semibold">{c.authorName}</span>
        {c.timestampSeconds != null && (
          <button
            onClick={() => onSeek(c.timestampSeconds!)}
            className="rounded bg-accent-soft text-accent text-[0.78rem] font-semibold px-2 py-0.5 tabular-nums hover:bg-accent hover:text-bg transition-colors cursor-pointer"
            aria-label={`Jump to ${fmtTime(c.timestampSeconds)}`}
          >
            {fmtTime(c.timestampSeconds)}
          </button>
        )}
      </div>
      <p className="text-[0.98rem] leading-relaxed text-ink/90 mt-1.5 whitespace-pre-wrap">{c.body}</p>
      <div className="flex items-center justify-between gap-3 mt-2">
        <span className="text-[0.86rem] text-muted">
          {new Date(c.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
        </span>
        {isAdmin && (
          <button
            disabled={pending}
            onClick={() =>
              startTransition(async () => {
                await toggleCommentResolved(c.id, deliverableId, !c.resolved);
                router.refresh();
              })
            }
            className="text-[0.88rem] text-muted hover:text-accent transition-colors cursor-pointer"
          >
            {c.resolved ? "Reopen" : "Mark resolved"}
          </button>
        )}
      </div>
    </li>
  );
}
