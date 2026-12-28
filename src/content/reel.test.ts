import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { CASE_STUDIES } from "./case-studies";
import { INDUSTRY_WORK, pageMedia } from "./page-media";
import { ALL_LANDING_PAGES } from "./pages";
import { HUB_GROUPS } from "./pages/groups";
import { FILMS, HOME_WORK, REEL, SERVICE_MEDIA, VERTICAL_FILMS } from "./reel";
import { INDUSTRIES, SERVICES } from "./site";

/* A renamed case study or a missing cut would otherwise show up as a blank
   screen on the home page, which nothing else would catch. */
const onDisk = (p: string) => assert.ok(existsSync(join(process.cwd(), "public", p)), `missing file ${p}`);
const isCase = (slug: string) =>
  assert.ok(CASE_STUDIES.some((c) => c.slug === slug), `no case study "${slug}"`);

REEL.forEach((clip, i) => {
  isCase(clip.slug);
  onDisk(`/img/reel/clip-${i}.jpg`);
});
["/video/reel.mp4", "/video/reel-sm.mp4", "/img/reel/poster.jpg"].forEach(onDisk);

for (const slug of FILMS) {
  isCase(slug);
  onDisk(`/video/${slug}.mp4`);
  onDisk(`/video/preview/${slug}.mp4`);
}
for (const slug of VERTICAL_FILMS) assert.ok(FILMS.has(slug));
HOME_WORK.forEach(isCase);

for (const s of SERVICES) {
  const media = SERVICE_MEDIA[s.href];
  assert.ok(media, `no screen for service ${s.href}`);
  onDisk(media.still);
  if (media.video) onDisk(media.video);
}

// Every page that opens on a frame has one that exists.
const pages = [
  ...ALL_LANDING_PAGES.map((p) => pageMedia(p.slug, p.relatedWork)),
  ...INDUSTRIES.map((i) => {
    assert.ok(INDUSTRY_WORK[i.slug], `no work for industry ${i.slug}`);
    INDUSTRY_WORK[i.slug].forEach(isCase);
    return pageMedia(i.slug, INDUSTRY_WORK[i.slug]);
  }),
];
for (const media of pages) {
  onDisk(media.still);
  if (media.video) onDisk(media.video);
}

// Within one section of a hub, no two rows show the same footage.
const distinct = (section: string, rows: { slug: string; still: string }[]) => {
  const seen = new Map<string, string>();
  for (const { slug, still } of rows) {
    assert.ok(!seen.has(still), `"${section}": ${slug} repeats the footage of ${seen.get(still)}`);
    seen.set(still, slug);
  }
};
for (const [kind, groups] of Object.entries(HUB_GROUPS)) {
  for (const g of groups) {
    distinct(
      `${kind}: ${g.title}`,
      g.slugs.map((slug) => {
        const page = ALL_LANDING_PAGES.find((p) => p.slug === slug);
        return { slug, still: pageMedia(slug, page?.relatedWork).still };
      })
    );
  }
}
distinct("industries", INDUSTRIES.map((i) => ({ slug: i.slug, still: pageMedia(i.slug, INDUSTRY_WORK[i.slug]).still })));

console.log("reel: all checks passed");
