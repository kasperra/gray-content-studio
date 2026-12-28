import { DURATION, MOODS, POSTER_AT, SHOTS, type Film, type MoodId, type ShotId } from "./premiere";
import { canEncode, encodeFilm } from "./encode";
import { Renderer } from "./renderer";
import { renderScore } from "./score";

export type PlayerState = "idle" | "loading" | "playing" | "exporting";

export type Exported = { blob: Blob; ext: string; choppy: boolean };

type Events = {
  onTime: (t: number) => void;
  onState: (s: PlayerState) => void;
  onError: (message: string) => void;
};

/** Owns playback. The audio clock is the master — picture follows it — so cuts
    stay on the beat however many frames the machine manages to draw. */
export class Player {
  private renderer: Renderer;
  private film: Film;
  private time = POSTER_AT;
  private state: PlayerState = "idle";
  private audio: AudioContext | null = null;
  private monitor: GainNode | null = null;
  private source: AudioBufferSourceNode | null = null;
  private scores = new Map<MoodId, Promise<AudioBuffer>>();
  private raf = 0;
  /** Bumped by every play/stop, so an await that resumes late knows it lost. */
  private run = 0;
  private muted = false;
  private disposed = false;
  private painted = 0;

  constructor(
    private canvas: HTMLCanvasElement,
    film: Film,
    private events: Events,
    /** Off where the mood can't be changed, so only one score is rendered. */
    private everyMood = true
  ) {
    this.film = film;
    this.renderer = new Renderer(() => {
      if (this.disposed) return;
      this.stop();
      events.onError("Your browser dropped the graphics context. Reload the page to carry on.");
    });
    this.renderer.warm([...SHOTS.map((s) => s.id), "title"]);
    this.draw();
    void this.renderer.ready().then(() => this.draw());
    void this.prepare();
  }

  /** Render scores before they're asked for: offline audio needs no click, and
      Play should mean play. The current mood goes first, then the rest one at a
      time. A failure here is dropped; pressing Play retries and reports it. */
  private async prepare() {
    for (const id of [this.film.mood, ...(this.everyMood ? MOODS.map((m) => m.id) : [])]) {
      if (this.disposed) return;
      await this.score(id).catch(() => {});
    }
  }

  private draw() {
    if (!this.disposed) this.renderer.frame(this.canvas, this.film, this.time);
  }

  private setState(s: PlayerState) {
    this.state = s;
    this.events.onState(s);
  }

  thumbnail(target: HTMLCanvasElement, shot: ShotId, mood: MoodId) {
    this.renderer.thumbnail(target, shot, MOODS.find((m) => m.id === mood)!);
  }

  setFilm(film: Film) {
    const rescore = film.mood !== this.film.mood;
    this.film = film;
    if (rescore && (this.state === "playing" || this.state === "loading")) void this.play();
    else if (this.state !== "playing") this.draw();
  }

  setMuted(muted: boolean) {
    this.muted = muted;
    if (this.monitor) this.monitor.gain.value = muted ? 0 : 1;
  }

  seek(t: number) {
    const resume = this.state === "playing";
    if (resume) this.stop();
    this.time = Math.min(Math.max(t, 0), DURATION);
    this.events.onTime(this.time);
    this.draw();
    if (resume) void this.play();
  }

  stop() {
    this.run++;
    cancelAnimationFrame(this.raf);
    try {
      this.source?.stop();
    } catch {
      /* never started */
    }
    this.source = null;
    if (this.state !== "idle") this.setState("idle");
  }

  private score(mood: MoodId): Promise<AudioBuffer> {
    let s = this.scores.get(mood);
    if (!s) {
      s = renderScore(MOODS.find((m) => m.id === mood)!);
      this.scores.set(mood, s);
      s.catch(() => this.scores.delete(mood));
    }
    return s;
  }

  /** Resolves true if the film ran to the end, false if it was interrupted. */
  async play(recordTo?: MediaStreamAudioDestinationNode): Promise<boolean> {
    if (!recordTo) this.stop();
    const run = ++this.run;
    if (!recordTo) this.setState("loading");
    // Created inside the click, or browsers keep it suspended.
    const audio = this.context();
    const [buffer] = await Promise.all([this.score(this.film.mood), audio.resume()]);
    if (run !== this.run || this.disposed) return false;

    if (this.time >= DURATION - 0.05 || this.time === POSTER_AT) this.time = 0;
    const source = audio.createBufferSource();
    source.buffer = buffer;
    source.connect(this.monitor!);
    if (recordTo) source.connect(recordTo);
    const zero = audio.currentTime - this.time;
    source.start(0, this.time);
    this.source = source;
    if (!recordTo) this.setState("playing");

    return new Promise((resolve) => {
      const tick = () => {
        if (run !== this.run) return resolve(false);
        this.time = Math.min(audio.currentTime - zero, DURATION);
        this.draw();
        this.painted++;
        this.events.onTime(this.time);
        if (this.time < DURATION) {
          this.raf = requestAnimationFrame(tick);
          return;
        }
        this.source = null;
        if (!recordTo) this.settle();
        resolve(true);
      };
      this.raf = requestAnimationFrame(tick);
      // stop() cancels the frame above, so release anyone awaiting us too.
      source.onended = () => {
        if (run !== this.run) resolve(false);
      };
    });
  }

  /** Come to rest on the lit title rather than the final black frame. */
  private settle() {
    this.time = POSTER_AT;
    this.events.onTime(this.time);
    this.draw();
    this.setState("idle");
  }

  private context(): AudioContext {
    if (!this.audio) {
      this.audio = new AudioContext();
      this.monitor = this.audio.createGain();
      this.monitor.gain.value = this.muted ? 0 : 1;
      this.monitor.connect(this.audio.destination);
    }
    return this.audio;
  }

  /** Null if it was cancelled. */
  async export(): Promise<Exported | null> {
    this.stop();
    this.setState("exporting");
    // Only the fallback needs live audio, but the click won't count by then.
    void this.context().resume();
    const run = this.run;
    const cancelled = () => run !== this.run || this.disposed;
    try {
      const score = await this.score(this.film.mood);
      if (cancelled()) return null;
      // Sizes the canvas to the film's format before the encoder reads it.
      this.time = 0;
      this.draw();
      if (await canEncode(this.canvas.width, this.canvas.height, score.sampleRate)) {
        const blob = await encodeFilm(this.canvas, score, DURATION, (t) => {
          this.time = t;
          this.draw();
          this.events.onTime(t);
        }, cancelled);
        if (!blob) return null;
        this.settle();
        return { blob, ext: "mp4", choppy: false };
      }
    } catch (e) {
      if (cancelled()) return null;
      console.warn("Offline export failed, recording instead", e);
    }
    if (cancelled()) return null;
    return this.record();
  }

  /** For browsers without their own encoders (AAC is missing from some):
      records one real-time playthrough. `choppy` means the browser painted too
      rarely to look like film — it throttles a covered window without ever
      reporting it as hidden. */
  private async record(): Promise<Exported | null> {
    if (typeof MediaRecorder === "undefined" || !this.canvas.captureStream) {
      this.stop();
      throw new Error("This browser cannot save video");
    }
    const audio = this.context();
    const tap = audio.createMediaStreamDestination();
    // A hidden tab stops painting, which would freeze the picture mid-export.
    const onHide = () => {
      if (!document.hidden) return;
      this.stop();
      this.events.onError("The export stopped because this tab was hidden. Keep it in view and try again.");
    };
    document.addEventListener("visibilitychange", onHide);
    let stream: MediaStream | null = null;
    try {
      this.time = 0;
      this.draw();
      stream = this.canvas.captureStream(30);
      tap.stream.getAudioTracks().forEach((t) => stream!.addTrack(t));
      const mimeType = [
        "video/mp4;codecs=avc1.640028,mp4a.40.2",
        "video/mp4",
        "video/webm;codecs=vp9,opus",
        "video/webm",
      ].find((m) => MediaRecorder.isTypeSupported(m));
      const recorder = new MediaRecorder(stream, { mimeType, videoBitsPerSecond: 10_000_000 });
      const chunks: Blob[] = [];
      recorder.ondataavailable = (e) => {
        if (e.data.size) chunks.push(e.data);
      };
      const stopped = new Promise<void>((r) => {
        recorder.onstop = () => r();
      });
      // Have the score ready first, or the file opens on a frozen frame.
      const run = this.run;
      await Promise.all([this.score(this.film.mood), audio.resume()]);
      if (run !== this.run) return null;
      this.painted = 0;
      recorder.start(1000);
      const finished = await this.play(tap);
      if (recorder.state !== "inactive") recorder.stop();
      await stopped;
      if (!finished) return null;
      const type = recorder.mimeType || mimeType || "video/webm";
      this.settle();
      return {
        blob: new Blob(chunks, { type }),
        ext: type.includes("mp4") ? "mp4" : "webm",
        choppy: this.painted < DURATION * 20,
      };
    } catch (e) {
      this.stop();
      throw e;
    } finally {
      document.removeEventListener("visibilitychange", onHide);
      stream?.getTracks().forEach((t) => t.stop());
    }
  }

  dispose() {
    this.disposed = true;
    this.run++;
    cancelAnimationFrame(this.raf);
    void this.audio?.close();
    this.renderer.dispose();
  }
}
