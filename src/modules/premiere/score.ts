import { DURATION, SHOT_COUNT, SHOT_SECONDS, TITLE_AT, type Mood } from "./premiere";

/* The score, synthesised from oscillators and noise — nothing sampled, so
   there is nothing to license. Rendered offline to one buffer per mood, which
   makes seeking and exporting trivial: both just play the buffer. */

const BEAT = SHOT_SECONDS / 4;
const RATE = 44100;
const semis = (root: number, n: number) => root * Math.pow(2, n / 12);

export async function renderScore(mood: Mood): Promise<AudioBuffer> {
  const ctx = new OfflineAudioContext(2, Math.ceil(DURATION * RATE), RATE);
  const noise = ctx.createBuffer(1, RATE * 3, RATE);
  const nd = noise.getChannelData(0);
  for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;

  const out = ctx.createDynamicsCompressor();
  out.threshold.value = -14;
  out.ratio.value = 5;
  const master = ctx.createGain();
  master.gain.value = 0.66;
  master.gain.setValueAtTime(0.66, DURATION - 1.6);
  master.gain.linearRampToValueAtTime(0, DURATION - 0.02);
  out.connect(master).connect(ctx.destination);

  // A hall, built from decaying noise. Its length is most of the render cost.
  const hall = ctx.createConvolver();
  const ir = ctx.createBuffer(2, RATE * 1.6, RATE);
  for (let ch = 0; ch < 2; ch++) {
    const d = ir.getChannelData(ch);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 2.2);
  }
  hall.buffer = ir;
  const wet = ctx.createGain();
  wet.gain.value = 0.42;
  hall.connect(wet).connect(out);
  const bus = ctx.createGain();
  bus.connect(out);
  bus.connect(hall);

  /* Everything short is written straight into one buffer: some ninety voices
     that would each cost an oscillator, a filter and a gain as audio nodes. */
  const short = ctx.createBuffer(1, Math.ceil(DURATION * RATE), RATE);
  const sd = short.getChannelData(0);
  const write = (at: number, len: number, sample: (t: number, i: number) => number) => {
    const start = Math.round(at * RATE);
    const n = Math.min(Math.round(len * RATE), sd.length - start);
    for (let i = 0; i < n; i++) sd[start + i] += sample(i / RATE, i);
  };

  const pluck = (freq: number, at: number, peak: number) =>
    write(at, 0.55, (t) => {
      const phase = (t * freq) % 1;
      const triangle = 4 * Math.abs(phase - 0.5) - 1;
      return triangle * peak * Math.min(t / 0.006, 1) * Math.exp(-t * 11);
    });

  // Differencing noise keeps only its top end: a closed hat.
  const hat = (at: number, peak: number) =>
    write(at, 0.05, (t, i) => (nd[i + 1] - nd[i]) * peak * Math.exp(-t * 110));

  // A falling sine for the body, smoothed noise for the air it moves.
  const hit = (at: number, size: number) => {
    let phase = 0;
    let air = 0;
    write(at, 1.1 + size, (t, i) => {
      phase += (2 * Math.PI * Math.max(34, 130 * Math.pow(34 / 130, t / 0.28))) / RATE;
      air += 0.18 * (nd[i % nd.length] - air);
      const body = Math.sin(phase) * 0.75 * Math.exp((-t * 5.5) / (0.6 + size));
      return size * Math.min(t / 0.004, 1) * (body + air * 0.5 * Math.exp((-t * 14) / size));
    });
  };

  // Drone: opens up as the trailer builds, cut dead for the blackout.
  const cut = TITLE_AT - BEAT / 2;
  const drone = ctx.createBiquadFilter();
  drone.type = "lowpass";
  drone.frequency.setValueAtTime(110, 0);
  drone.frequency.exponentialRampToValueAtTime(1500, cut);
  const droneGain = ctx.createGain();
  droneGain.gain.setValueAtTime(0.0001, 0);
  droneGain.gain.exponentialRampToValueAtTime(0.055, 1.6);
  droneGain.gain.setValueAtTime(0.055, cut);
  droneGain.gain.linearRampToValueAtTime(0, cut + 0.04);
  drone.connect(droneGain).connect(bus);
  for (const [n, detune] of [[0, -7], [0, 8], [7, 3], [12, -4]] as const) {
    const osc = ctx.createOscillator();
    osc.type = "sawtooth";
    osc.frequency.value = semis(mood.root, n);
    osc.detune.value = detune;
    osc.connect(drone);
    osc.start(0);
    osc.stop(TITLE_AT);
  }

  // Cuts, and a pulse that doubles in density as they go by.
  for (let shot = 0; shot < SHOT_COUNT; shot++) {
    const bar = shot * SHOT_SECONDS;
    if (shot > 0) hit(bar, 0.55 + 0.12 * shot);
    const steps = [2, 4, 8, 16][shot];
    for (let i = 0; i < steps; i++) {
      const at = bar + (i * SHOT_SECONDS) / steps;
      if (at >= cut - 0.05) break;
      const note = mood.chord[(i * 2 + shot) % mood.chord.length] + 24;
      pluck(semis(mood.root, note), at, 0.045 + 0.018 * shot);
      if (shot > 0) hat(at, 0.02 + 0.02 * shot);
    }
  }

  // Riser into the blackout.
  const rise = ctx.createBufferSource();
  rise.buffer = noise;
  const band = ctx.createBiquadFilter();
  band.type = "bandpass";
  band.Q.value = 1.4;
  const from = TITLE_AT - SHOT_SECONDS;
  const to = TITLE_AT - BEAT / 2;
  band.frequency.setValueAtTime(300, from);
  band.frequency.exponentialRampToValueAtTime(7000, to);
  const rg = ctx.createGain();
  rg.gain.setValueAtTime(0.0001, from);
  rg.gain.exponentialRampToValueAtTime(0.22, to);
  rg.gain.linearRampToValueAtTime(0, to + 0.03);
  rise.connect(band).connect(rg).connect(bus);
  rise.start(from);
  rise.stop(to + 0.05);

  // The name lands.
  hit(TITLE_AT, 1.25);
  const perc = ctx.createBufferSource();
  perc.buffer = short;
  perc.connect(bus);
  perc.start(0);

  // Held, not plucked: the name stays on screen for five seconds.
  const pad = ctx.createBiquadFilter();
  pad.type = "lowpass";
  pad.frequency.setValueAtTime(2800, TITLE_AT);
  pad.frequency.exponentialRampToValueAtTime(420, DURATION);
  const padGain = ctx.createGain();
  padGain.gain.setValueAtTime(0, TITLE_AT);
  padGain.gain.linearRampToValueAtTime(0.06, TITLE_AT + 0.05);
  padGain.gain.setTargetAtTime(0, TITLE_AT + 1.4, 1.5);
  pad.connect(padGain).connect(bus);
  for (const n of mood.chord) {
    for (const detune of [-6, 6]) {
      const osc = ctx.createOscillator();
      osc.type = "sawtooth";
      osc.frequency.value = semis(mood.root, n + 12);
      osc.detune.value = detune;
      osc.connect(pad);
      osc.start(TITLE_AT);
      osc.stop(DURATION);
    }
  }

  return ctx.startRendering();
}
