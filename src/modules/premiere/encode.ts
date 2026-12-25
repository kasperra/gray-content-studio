import { writeMp4, type Sample } from "./mp4";

const FPS = 30;
const CHANNELS = 2;

function videoConfig(width: number, height: number): VideoEncoderConfig {
  return {
    codec: "avc1.640028", width, height, framerate: FPS, bitrate: 10_000_000, avc: { format: "avc" },
  };
}

function audioConfig(sampleRate: number): AudioEncoderConfig {
  return { codec: "mp4a.40.2", sampleRate, numberOfChannels: CHANNELS, bitrate: 192_000 };
}

/** Whether this browser can encode both halves of an MP4 itself. */
export async function canEncode(width: number, height: number, sampleRate: number): Promise<boolean> {
  if (typeof VideoEncoder === "undefined" || typeof AudioEncoder === "undefined") return false;
  try {
    const [v, a] = await Promise.all([
      VideoEncoder.isConfigSupported(videoConfig(width, height)),
      AudioEncoder.isConfigSupported(audioConfig(sampleRate)),
    ]);
    return !!v.supported && !!a.supported;
  } catch {
    return false;
  }
}

const bytes = (d: AllowSharedBufferSource) =>
  ArrayBuffer.isView(d)
    ? new Uint8Array(d.buffer, d.byteOffset, d.byteLength).slice()
    : new Uint8Array(d).slice();

/** Encodes frame by frame rather than in real time, so a slow machine or a
    covered window makes the export take longer and never makes it worse. */
export async function encodeFilm(
  canvas: HTMLCanvasElement,
  score: AudioBuffer,
  seconds: number,
  paint: (time: number) => void,
  cancelled: () => boolean
): Promise<Blob | null> {
  const video: Sample[] = [];
  const audio: Sample[] = [];
  let avcC: Uint8Array | undefined;
  let asc: Uint8Array | undefined;
  let failure: unknown;
  let last = -1;
  const error = (e: unknown) => {
    failure ??= e;
  };
  const store = (into: Sample[], chunk: EncodedVideoChunk | EncodedAudioChunk) => {
    const data = new Uint8Array(chunk.byteLength);
    chunk.copyTo(data);
    into.push({ data, key: chunk.type === "key" });
  };

  const ve = new VideoEncoder({
    error,
    output: (chunk, meta) => {
      // The file has no reordering table, so frames must arrive in order.
      if (chunk.timestamp <= last) error(new Error("Encoder reordered frames"));
      last = chunk.timestamp;
      if (meta?.decoderConfig?.description) avcC ??= bytes(meta.decoderConfig.description);
      store(video, chunk);
    },
  });
  const ae = new AudioEncoder({
    error,
    output: (chunk, meta) => {
      if (meta?.decoderConfig?.description) asc ??= bytes(meta.decoderConfig.description);
      store(audio, chunk);
    },
  });

  try {
    ve.configure(videoConfig(canvas.width, canvas.height));
    ae.configure(audioConfig(score.sampleRate));

    const block = score.sampleRate;
    for (let at = 0; at < score.length; at += block) {
      const n = Math.min(block, score.length - at);
      const planes = new Float32Array(n * CHANNELS);
      for (let ch = 0; ch < CHANNELS; ch++) {
        planes.set(score.getChannelData(ch).subarray(at, at + n), ch * n);
      }
      const data = new AudioData({
        format: "f32-planar", sampleRate: score.sampleRate, numberOfFrames: n,
        numberOfChannels: CHANNELS, timestamp: Math.round((at / score.sampleRate) * 1e6), data: planes,
      });
      ae.encode(data);
      data.close();
    }

    const total = Math.round(seconds * FPS);
    for (let i = 0; i < total; i++) {
      if (failure) throw failure;
      if (cancelled()) return null;
      paint(i / FPS);
      const frame = new VideoFrame(canvas, {
        timestamp: Math.round((i / FPS) * 1e6), duration: Math.round(1e6 / FPS),
      });
      ve.encode(frame, { keyFrame: i % (FPS * 2) === 0 });
      frame.close();
      // Let the encoder catch up and the page breathe.
      do await breathe(ve);
      while (ve.encodeQueueSize > 3 && !failure);
    }
    await Promise.all([ve.flush(), ae.flush()]);
    if (failure) throw failure;
    if (!avcC || !asc || video.length !== total) throw new Error("Encoder returned an incomplete film");

    return new Blob(
      [writeMp4({
        width: canvas.width, height: canvas.height, fps: FPS, avcC, video,
        sampleRate: score.sampleRate, channels: CHANNELS, asc, audio,
      })],
      { type: "video/mp4" }
    );
  } finally {
    if (ve.state !== "closed") ve.close();
    if (ae.state !== "closed") ae.close();
  }
}

/** Resolves when a frame leaves the queue, or shortly after if none do. */
function breathe(encoder: VideoEncoder): Promise<void> {
  return new Promise((resolve) => {
    const done = () => {
      clearTimeout(timer);
      encoder.removeEventListener("dequeue", done);
      resolve();
    };
    const timer = setTimeout(done, 20);
    encoder.addEventListener("dequeue", done);
  });
}
