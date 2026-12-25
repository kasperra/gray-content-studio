/* A minimal MP4 writer: one H.264 track, one AAC track, constant frame rate,
   index at the front so the file starts playing before it has fully loaded.
   Browsers can encode both streams but offer no way to put them in a file.
   Box layout follows ISO/IEC 14496-12, -14 (esds) and -15 (avcC). */

export type Sample = { data: Uint8Array; key: boolean };

export type Movie = {
  width: number;
  height: number;
  fps: number;
  /** AVCDecoderConfigurationRecord from the video encoder. */
  avcC: Uint8Array;
  video: Sample[];
  sampleRate: number;
  channels: number;
  /** AudioSpecificConfig from the audio encoder. */
  asc: Uint8Array;
  audio: Sample[];
};

type Part = Uint8Array | number[];

const u16 = (n: number) => [(n >>> 8) & 255, n & 255];
const u32 = (n: number) => [(n >>> 24) & 255, (n >>> 16) & 255, (n >>> 8) & 255, n & 255];
const ascii = (s: string) => Array.from(s, (c) => c.charCodeAt(0));
const zeros = (n: number) => new Array<number>(n).fill(0);

function join(parts: Part[]): Uint8Array<ArrayBuffer> {
  const out = new Uint8Array(parts.reduce((n, p) => n + p.length, 0));
  let at = 0;
  for (const p of parts) {
    out.set(p, at);
    at += p.length;
  }
  return out;
}

function box(type: string, ...parts: Part[]): Uint8Array {
  const body = join(parts);
  return join([u32(body.length + 8), ascii(type), body]);
}

const table = (values: number[]) => join(values.map(u32));
/** Identity transform, in the format's mixed 16.16 and 2.30 fixed point. */
const MATRIX = [0x10000, 0, 0, 0, 0x10000, 0, 0, 0, 0x40000000].flatMap(u32);
const AAC_FRAME = 1024;
/** Movie clock, in ticks per second. */
const CLOCK = 1000;

type Track = {
  id: number;
  samples: Sample[];
  scale: number;
  delta: number;
  handler: "vide" | "soun";
  header: Uint8Array;
  entry: Uint8Array;
  size: [number, number];
};

function trak(t: Track, offset: number): Uint8Array {
  const length = t.samples.length * t.delta;
  const sync = t.samples.flatMap((s, i) => (s.key ? [i + 1] : []));
  const stbl = box(
    "stbl",
    box("stsd", u32(0), u32(1), t.entry),
    box("stts", u32(0), u32(1), u32(t.samples.length), u32(t.delta)),
    ...(sync.length < t.samples.length ? [box("stss", u32(0), u32(sync.length), table(sync))] : []),
    // Each track is one contiguous chunk.
    box("stsc", u32(0), u32(1), u32(1), u32(t.samples.length), u32(1)),
    box("stsz", u32(0), u32(0), u32(t.samples.length), table(t.samples.map((s) => s.data.length))),
    box("stco", u32(0), u32(1), u32(offset))
  );
  return box(
    "trak",
    box(
      "tkhd", u32(3), zeros(8), u32(t.id), zeros(4), u32(Math.round((length / t.scale) * CLOCK)), zeros(8),
      zeros(4), u16(t.handler === "soun" ? 0x0100 : 0), zeros(2), MATRIX,
      u32(t.size[0] * 65536), u32(t.size[1] * 65536)
    ),
    box(
      "mdia",
      // 0x55c4 is the packed language code "und".
      box("mdhd", zeros(12), u32(t.scale), u32(length), u16(0x55c4), zeros(2)),
      box("hdlr", zeros(8), ascii(t.handler), zeros(12), ascii("Premiere\0")),
      box("minf", t.header, box("dinf", box("dref", u32(0), u32(1), box("url ", u32(1)))), stbl)
    )
  );
}

export function writeMp4(m: Movie): Uint8Array<ArrayBuffer> {
  const avc1 = box(
    "avc1", zeros(6), u16(1), zeros(16), u16(m.width), u16(m.height),
    u32(0x480000), u32(0x480000), zeros(4), u16(1), zeros(32), u16(24), [0xff, 0xff],
    box("avcC", m.avcC)
  );
  const descriptor = (tag: number, ...parts: Part[]) => {
    const body = join(parts);
    return join([[tag, body.length], body]);
  };
  const esds = box(
    "esds", u32(0),
    descriptor(3, u16(2), [0],
      descriptor(4, [0x40, 0x15], zeros(3), u32(0), u32(0), descriptor(5, m.asc)),
      descriptor(6, [2]))
  );
  const mp4a = box(
    "mp4a", zeros(6), u16(1), zeros(8), u16(m.channels), u16(16), zeros(4), u32(m.sampleRate * 65536), esds
  );
  const video: Track = {
    id: 1, samples: m.video, scale: m.fps * 1000, delta: 1000, handler: "vide",
    header: box("vmhd", u32(1), zeros(8)), entry: avc1, size: [m.width, m.height],
  };
  const audio: Track = {
    id: 2, samples: m.audio, scale: m.sampleRate, delta: AAC_FRAME, handler: "soun",
    header: box("smhd", zeros(8)), entry: mp4a, size: [0, 0],
  };
  const seconds = Math.max(m.video.length / m.fps, (m.audio.length * AAC_FRAME) / m.sampleRate);
  const videoBytes = m.video.reduce((n, s) => n + s.data.length, 0);

  const ftyp = box("ftyp", ascii("isom"), u32(512), ascii("isomiso2avc1mp41"));
  const moov = (start: number) =>
    box(
      "moov",
      box(
        "mvhd", zeros(12), u32(CLOCK), u32(Math.round(seconds * CLOCK)), u32(0x10000), u16(0x0100),
        zeros(10), MATRIX, zeros(24), u32(3)
      ),
      trak(video, start),
      trak(audio, start + videoBytes)
    );
  // Offsets are fixed-width, so the index is the same size whatever they say.
  const start = ftyp.length + moov(0).length + 8;
  const media = [...m.video, ...m.audio].map((s) => s.data);
  const bytes = media.reduce((n, d) => n + d.length, 0);
  return join([ftyp, moov(start), u32(bytes + 8), ascii("mdat"), ...media]);
}
