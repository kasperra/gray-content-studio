import assert from "node:assert/strict";
import { writeMp4 } from "./mp4";

const sample = (fill: number, length: number, key: boolean) => ({ data: new Uint8Array(length).fill(fill), key });
const file = writeMp4({
  width: 1280, height: 720, fps: 30,
  avcC: new Uint8Array([1, 100, 0, 31]),
  video: [sample(0xa1, 50, true), sample(0xa2, 20, false), sample(0xa3, 30, false)],
  sampleRate: 44100, channels: 2,
  asc: new Uint8Array([0x12, 0x10]),
  audio: [sample(0xb1, 11, true), sample(0xb2, 12, true)],
});
const view = new DataView(file.buffer);

const CONTAINERS = new Set(["moov", "trak", "mdia", "minf", "stbl", "dinf"]);
const found: Record<string, number[]> = {};
function walk(from: number, to: number) {
  let at = from;
  while (at < to) {
    const size = view.getUint32(at);
    const type = String.fromCharCode(...file.subarray(at + 4, at + 8));
    assert.ok(size >= 8 && at + size <= to, `${type} overruns its parent`);
    (found[type] ??= []).push(at);
    if (CONTAINERS.has(type)) walk(at + 8, at + size);
    at += size;
  }
  assert.equal(at, to);
}
// Every box fits exactly inside its parent, with no slack at any level.
walk(0, file.length);

// The index precedes the media, and each track points at its own first byte.
assert.ok(found.moov[0] < found.mdat[0]);
const [videoAt, audioAt] = found.stco.map((at) => view.getUint32(at + 16));
assert.equal(videoAt, found.mdat[0] + 8);
assert.equal(file[videoAt], 0xa1);
assert.equal(file[audioAt], 0xb1);
assert.equal(audioAt - videoAt, 100);

// Only video needs a keyframe table, since every audio frame stands alone.
assert.equal(found.stss.length, 1);
assert.equal(view.getUint32(found.stss[0] + 12), 1);

console.log("mp4: all checks passed");
