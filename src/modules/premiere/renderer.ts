import {
  DURATION,
  FORMATS,
  MOODS,
  PLACEHOLDER_BRAND,
  SHOT_COUNT,
  TITLE_AT,
  cueAt,
  type Film,
  type Mood,
  type ShotId,
} from "./premiere";
import { VERTEX, fragmentFor } from "./shaders";

type Scene = ShotId | "title";
type Program = { program: WebGLProgram; u: Record<string, WebGLUniformLocation | null> };
const UNIFORMS = ["uRes", "uT", "uP", "uFade", "uFrame", "uShadow", "uMid", "uLight"];

const clamp01 = (n: number) => Math.min(Math.max(n, 0), 1);
const ease = (n: number) => 1 - Math.pow(1 - clamp01(n), 3);

/** Scripts whose letters join or reorder. Drawn as whole lines, because
    placing them one glyph at a time would break the word. */
const JOINED = /[\u0590-\u08ff\u0900-\u0dff\u0e00-\u0eff\u1000-\u109f\u1780-\u17ff]/;

/** Paints any moment of a film onto a 2D canvas: shader picture underneath,
    type on top. One WebGL context serves both the player and the thumbnails. */
export class Renderer {
  private glCanvas = document.createElement("canvas");
  private gl: WebGLRenderingContext;
  private programs = new Map<Scene, Program>();
  private font: string;

  constructor(onLost: () => void) {
    const gl = this.glCanvas.getContext("webgl", {
      antialias: false,
      // Read back by drawImage after the draw call returns.
      preserveDrawingBuffer: true,
    });
    if (!gl) throw new Error("WebGL is unavailable");
    this.gl = gl;
    this.glCanvas.addEventListener("webglcontextlost", onLost);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    this.font =
      getComputedStyle(document.body).getPropertyValue("--font-archivo").trim() || "sans-serif";
  }

  /** Canvas text falls back silently if the face hasn't loaded yet. */
  async ready(): Promise<void> {
    await Promise.all(
      ["500", "700"].map((w) => document.fonts.load(`${w} 40px ${this.font}`))
    ).catch(() => {});
  }

  private use(scene: Scene): Program {
    const cached = this.programs.get(scene);
    if (cached) return cached;
    const gl = this.gl;
    const program = gl.createProgram()!;
    for (const [type, src] of [
      [gl.VERTEX_SHADER, VERTEX],
      [gl.FRAGMENT_SHADER, fragmentFor(scene)],
    ] as const) {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, src);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS) && !gl.isContextLost()) {
        throw new Error(`${scene}: ${gl.getShaderInfoLog(shader)}`);
      }
    }
    gl.bindAttribLocation(program, 0, "a");
    gl.linkProgram(program);
    const u = Object.fromEntries(UNIFORMS.map((n) => [n, gl.getUniformLocation(program, n)]));
    const entry = { program, u };
    this.programs.set(scene, entry);
    return entry;
  }

  /** Compile everything up front so the first playthrough never stalls on a cut. */
  warm(scenes: Scene[]): void {
    scenes.forEach((s) => this.use(s));
  }

  private paint(
    target: HTMLCanvasElement,
    scene: Scene,
    mood: Mood,
    local: number,
    progress: number,
    fade: number
  ): CanvasRenderingContext2D {
    const { width: w, height: h } = target;
    if (this.glCanvas.width !== w || this.glCanvas.height !== h) {
      this.glCanvas.width = w;
      this.glCanvas.height = h;
    }
    const gl = this.gl;
    const { program, u } = this.use(scene);
    gl.viewport(0, 0, w, h);
    gl.useProgram(program);
    gl.uniform2f(u.uRes, w, h);
    gl.uniform1f(u.uT, local);
    gl.uniform1f(u.uP, progress);
    gl.uniform1f(u.uFade, fade);
    gl.uniform1f(u.uFrame, Math.floor(local * 24) + 1);
    gl.uniform3fv(u.uShadow, mood.shadow);
    gl.uniform3fv(u.uMid, mood.mid);
    gl.uniform3fv(u.uLight, mood.light);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    const ctx = target.getContext("2d")!;
    ctx.globalAlpha = 1;
    ctx.drawImage(this.glCanvas, 0, 0);
    return ctx;
  }

  thumbnail(target: HTMLCanvasElement, scene: Scene, mood: Mood): void {
    this.paint(target, scene, mood, 2, 0.8, 1);
  }

  frame(target: HTMLCanvasElement, film: Film, time: number): void {
    const format = FORMATS.find((f) => f.id === film.format)!;
    if (target.width !== format.w || target.height !== format.h) {
      target.width = format.w;
      target.height = format.h;
    }
    const mood = MOODS.find((m) => m.id === film.mood)!;
    const { index, local, progress } = cueAt(time);
    const scene: Scene = index === SHOT_COUNT ? "title" : film.shots[index];
    const fade = Math.min(clamp01(time / 0.9), clamp01((DURATION - time) / 1.1));
    // Half a beat of black before the title, so the name lands on the hit.
    const blackout = time < TITLE_AT && time > TITLE_AT - 0.375 ? 0 : 1;
    const ctx = this.paint(target, scene, mood, local, progress, fade * blackout);
    if (!blackout) return;

    const w = target.width;
    const h = target.height;
    const unit = Math.min(w, h);
    if (index === 0) {
      this.type(ctx, "Gray Content Studio presents", {
        size: unit * 0.034, weight: 500, tracking: 0.3 + 0.06 * progress, y: h * 0.5,
        maxLines: 2, alpha: fade * window_(local, 0.7, 2.75), local: local - 0.7,
      });
    } else if (index === 2 && film.line.trim()) {
      this.type(ctx, film.line.trim(), {
        size: unit * 0.082, weight: 500, tracking: 0.01 + 0.015 * progress, y: h * 0.5,
        maxLines: 3, alpha: window_(local, 0.15, 2.85), local: local - 0.15,
      });
    } else if (index === SHOT_COUNT) {
      this.type(ctx, film.brand.trim() || PLACEHOLDER_BRAND, {
        size: unit * 0.2, weight: 700, tracking: 0.015 + 0.05 * ease(local / 5), y: h * 0.5 - unit * 0.01,
        maxLines: w > h ? 2 : 3, alpha: fade, local, glow: mood.light, upper: true,
      });
    }
  }

  private type(
    ctx: CanvasRenderingContext2D,
    raw: string,
    o: {
      size: number; weight: number; tracking: number; y: number; maxLines: number;
      alpha: number; local: number; glow?: readonly [number, number, number]; upper?: boolean;
    }
  ): void {
    const w = ctx.canvas.width;
    const text = o.upper || o.size < 40 ? raw.toLocaleUpperCase() : raw;
    const joined = JOINED.test(text);
    // Fit against the widest tracking the animation reaches, or lines would
    // re-break halfway through the shot.
    const reach = joined ? 0 : o.tracking + 0.06;
    let size = o.size;
    let lines: string[] = [];
    const width = (s: string) => ctx.measureText(s).width + Array.from(s).length * size * reach;
    for (; size > 10; size *= 0.94) {
      ctx.font = `${o.weight} ${size}px ${this.font}`;
      lines = [];
      for (const word of text.split(" ")) {
        const joinedLine = lines.length ? `${lines[lines.length - 1]} ${word}` : word;
        if (lines.length && width(joinedLine) <= w * 0.84) lines[lines.length - 1] = joinedLine;
        else lines.push(word);
      }
      if (lines.length <= o.maxLines && lines.every((l) => width(l) <= w * 0.84)) break;
    }

    ctx.save();
    ctx.textBaseline = "middle";
    ctx.textAlign = "left";
    const lead = size * 1.06;
    const track = joined ? 0 : size * o.tracking;
    // Long lines type on faster, so there is always time left to read them.
    const stagger = Math.min(0.028, 0.7 / Array.from(text).length);
    let n = 0;
    lines.forEach((line, row) => {
      const y = o.y + (row - (lines.length - 1) / 2) * lead;
      const glyphs = joined ? [line] : Array.from(line);
      // Offsets come from the shaped prefix, so kerning pairs survive.
      const total = ctx.measureText(line).width + track * (glyphs.length - 1);
      let prefix = "";
      glyphs.forEach((g, i) => {
        const x = (w - total) / 2 + ctx.measureText(prefix).width + track * i;
        prefix += g;
        const inn = ease((o.local - n * stagger) / 0.6);
        n++;
        if (inn <= 0) return;
        ctx.globalAlpha = o.alpha * inn;
        ctx.shadowColor = o.glow
          ? `rgba(${o.glow.map((c) => Math.round(c * 255)).join(",")},0.55)`
          : "rgba(0,0,0,0.65)";
        ctx.shadowBlur = o.glow ? size * (0.16 + 0.7 * (1 - inn)) : size * 0.5;
        ctx.fillStyle = "#f8f5ef";
        ctx.fillText(g, x, y + (1 - inn) * size * 0.16);
      });
    });
    ctx.restore();
  }

  dispose(): void {
    this.gl.getExtension("WEBGL_lose_context")?.loseContext();
  }
}

/** Fades in over 0.5s from `from`, out over 0.35s before `to`. */
function window_(t: number, from: number, to: number): number {
  return Math.min(clamp01((t - from) / 0.5), clamp01((to - t) / 0.35));
}
