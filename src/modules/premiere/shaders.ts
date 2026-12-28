import type { ShotId } from "./premiere";

/* Every frame is computed here; there is no footage. Each shot is a `scene()`
   that paints with the mood's three colours, wrapped in one shared finish
   (hit flare on the cut, vignette, filmic curve, grain).

   `p` is centred and scaled by the SHORT side, so a composition holds together
   in 16:9, 2.39:1 and 9:16 without per-format variants. */

export const VERTEX = `
attribute vec2 a;
void main(){ gl_Position = vec4(a, 0.0, 1.0); }`;

const HEAD = `
precision highp float;
uniform vec2 uRes;
uniform float uT, uP, uFade, uFrame;
uniform vec3 uShadow, uMid, uLight;

// Neighbouring cells hash the same corner, but the GPU may round the two
// differently. Folding the result keeps that error tiny; a plain fract() would
// flip 0 to 1 at the wrap and tear cliffs into the noise.
float hash(vec2 p){
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return abs(2.0*fract((q.x + q.y) * q.z) - 1.0);
}
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p);
  f = f*f*(3.0-2.0*f);
  return mix(mix(hash(i), hash(i+vec2(1,0)), f.x),
             mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y);
}
float fbm(vec2 p){
  float s = 0.0, a = 0.5;
  for(int i=0;i<5;i++){ s += a*noise(p); p = mat2(1.6,1.2,-1.2,1.6)*p + 7.3; a *= 0.5; }
  return s;
}
`;

const TAIL = `
void main(){
  vec2 p = (gl_FragCoord.xy - 0.5*uRes) / min(uRes.x, uRes.y);
  // Slow push-in on every shot, plus a decaying jolt as the cut lands.
  float jolt = exp(-uT*7.0);
  p /= 1.0 + 0.07*uP + 0.03*jolt;
  p += 0.006*jolt*vec2(sin(uT*71.0), cos(uT*53.0));
  vec3 c = scene(p);
  c *= 1.0 + 0.9*exp(-uT*5.0);
  vec2 v = gl_FragCoord.xy/uRes - 0.5;
  c *= 1.0 - 1.15*dot(v, v);
  c = 1.0 - exp(-1.55*c);
  c = mix(c, c*c*(3.0-2.0*c), 0.45);
  float g = hash(gl_FragCoord.xy + fract(uFrame*0.618)*917.0) - 0.5;
  c += g*0.055*(1.0 - 0.5*c);
  gl_FragColor = vec4(c*uFade, 1.0);
}`;

const SCENES: Record<ShotId | "title", string> = {
  ridge: `
vec3 scene(vec2 p){
  vec2 sun = vec2(0.17, 0.07 + 0.17*uP);
  float d = length(p - sun);
  vec3 c = mix(uMid*1.1, uShadow*1.7, smoothstep(-0.15, 0.62, p.y));
  c += uLight*(0.22*exp(-d*3.2) + 0.45*exp(-d*11.0));
  c += uLight*1.7*smoothstep(0.064, 0.06, d);
  c += uMid*0.35*smoothstep(0.45, 0.8, fbm(vec2(p.x*1.6 + uT*0.03, p.y*7.0)))*smoothstep(-0.1,0.3,p.y);
  for(int i=0;i<6;i++){
    float f = float(i)/5.0;
    float x = p.x*(1.3 + 1.3*f) + float(i)*9.7 + uT*(0.012 + 0.075*f);
    float h = 0.10 - 0.44*f + (0.32 - 0.06*f)*(fbm(vec2(x, float(i)*3.1)) - 0.42);
    float m = smoothstep(0.0025, -0.0025, p.y - h);
    vec3 layer = mix(uMid*0.72 + uLight*0.10, uShadow*0.55, pow(f, 0.62));
    layer += (uMid*0.5 + uLight*0.14)*(1.0-f)*smoothstep(0.0, 0.24, h - p.y);
    layer += uLight*0.22*(1.0-f)*exp(-abs(p.x-sun.x)*5.0);
    c = mix(c, layer, m);
  }
  return c;
}`,
  tide: `
vec3 scene(vec2 p){
  float hz = 0.07;
  vec2 moon = vec2(-0.12, 0.25);
  float d = length(p - moon);
  vec3 sky = mix(uMid*0.6, uShadow, smoothstep(hz, 0.55, p.y));
  float cl = fbm(vec2(p.x*2.0 - uT*0.035, p.y*6.0));
  sky += uLight*(0.55*exp(-d*7.0) + 1.5*smoothstep(0.05, 0.046, d));
  sky = mix(sky, uShadow*1.3 + uMid*0.22, 0.75*smoothstep(0.42, 0.75, cl));
  float z = 0.16/max(hz - p.y, 0.0012);
  vec2 w = vec2((p.x - moon.x)*z*3.4, z*3.0 + uT*0.85);
  float a = noise(w*vec2(1.0,2.2)) + 0.5*noise(w*vec2(2.3,4.7) + uT*0.7);
  float b = noise(w*vec2(5.0,11.0) - uT*0.9);
  float far = smoothstep(9.0, 1.0, z);
  float swell = mix(0.72, a, far);
  vec3 sea = mix(uShadow*0.75, uMid*0.55, 0.62*swell*swell);
  float column = exp(-pow((p.x - moon.x)/(0.07 + 0.42*(hz - p.y)), 2.0));
  sea += uLight*column*(1.8*smoothstep(0.62, 0.95, mix(0.72, 0.5*a + 0.6*b, far)) + 0.10);
  sea += uMid*0.35*exp(-(hz - p.y)*24.0);
  return mix(sea, sky, smoothstep(hz - 0.0015, hz + 0.0015, p.y));
}`,
  city: `
vec3 scene(vec2 p){
  // A street below, towers either side: lights gather low and thin out upward.
  float street = -0.16;
  vec3 c = mix(uMid*0.34, uShadow*0.7, smoothstep(-0.25, 0.42, p.y));
  c += uMid*0.30*exp(-abs(p.y - street)*7.0);
  for(int i=0;i<7;i++){
    float f = float(i);
    float s = 3.2 + f*1.15;
    // Each layer is turned a little, so the cells never read as a grid.
    float a = 0.5*sin(f*2.4);
    mat2 m = mat2(cos(a), -sin(a), sin(a), cos(a));
    vec2 u = m*(p + vec2(uT*(0.055 - 0.006*f), 0.0))*s + vec2(f*5.3, f*2.7);
    vec2 k = floor(u);
    float h1 = hash(k + f*17.0), h2 = hash(k + f*31.0 + 4.0), h3 = hash(k + f*7.0 + 8.0);
    float rad = 0.15 + 0.13*h3;
    vec2 o = fract(u) - 0.5 - (0.98 - 2.0*rad)*(vec2(h1, h3) - 0.5);
    float l = length(o);
    float disc = smoothstep(rad, rad*0.86, l)*(0.55 + 0.6*smoothstep(rad*0.4, rad*0.92, l));
    // Measured at the light's centre, so each one fades whole.
    float cy = p.y - (o*m).y/s - street;
    float density = exp(-pow(cy*(cy > 0.0 ? 3.3 : 5.5), 2.0));
    float on = smoothstep(0.0, 0.12, density*0.95 - h2)*(0.78 + 0.22*sin(uT*(1.0 + 3.0*h1) + h3*40.0));
    c += mix(uMid*1.5, uLight*1.1, smoothstep(0.35, 0.9, h1))*disc*on*(0.62 - 0.045*f);
  }
  // Wet asphalt: the glow smears downward.
  float wet = smoothstep(street - 0.1, -0.5, p.y);
  c += mix(uMid, uLight, 0.4)*wet*0.35*pow(noise(vec2(p.x*9.0 + uT*0.3, p.y*1.3)), 2.0);
  return c;
}`,
  ink: `
vec3 scene(vec2 p){
  vec2 u = p*1.75 + vec2(3.0, 1.0);
  float t = uT*0.13 + 2.0;
  vec2 a = vec2(fbm(u + t), fbm(u + vec2(5.2,1.3) - t*0.7));
  vec2 b = vec2(fbm(u + 3.4*a + vec2(1.7,9.2) + t*0.5), fbm(u + 3.4*a + vec2(8.3,2.8)));
  float f = fbm(u + 3.1*b);
  float e = 0.012;
  float dx = fbm(u + vec2(e,0) + 3.1*b) - f, dy = fbm(u + vec2(0,e) + 3.1*b) - f;
  float rim = clamp((dx*0.8 + dy)/e*0.55, 0.0, 1.0);
  vec3 c = mix(uShadow*0.55, uMid*0.95, smoothstep(0.30, 0.78, f));
  c = mix(c, uShadow*0.5, smoothstep(0.42, 0.66, a.y)*0.75);
  c += uLight*(0.85*rim*rim*smoothstep(0.35, 0.7, b.x) + 0.9*pow(clamp(f*b.y*2.1, 0.0, 1.0), 4.0));
  return c;
}`,
  beam: `
vec3 scene(vec2 p){
  vec2 src = vec2(0.58, 0.30);
  vec2 d = p - src;
  float along = dot(d, normalize(vec2(-1.0, -0.34)));
  float side = dot(d, normalize(vec2(0.34, -1.0)));
  float ang = side/max(along, 0.001);
  float flick = 0.9 + 0.1*noise(vec2(uT*15.0, 0.0));
  float cone = smoothstep(0.33, 0.20, abs(ang))*smoothstep(0.0, 0.05, along);
  float shafts = 0.35 + 0.9*noise(vec2(ang*17.0 + uT*0.5, uT*0.7))*noise(vec2(ang*41.0 - uT*0.3, 3.0));
  float haze = 0.45 + 0.9*fbm(p*3.0 + vec2(uT*0.10, -uT*0.05));
  vec3 c = uShadow*0.55 + uMid*0.07*haze;
  float beam = cone*shafts*haze/(0.42 + 1.5*max(along,0.0));
  c += mix(uMid, uLight, clamp(0.35 + beam, 0.0, 1.0))*beam*1.05*flick;
  for(int i=0;i<3;i++){
    float s = 9.0 + 8.0*float(i);
    vec2 u = p*s + vec2(uT*0.35, uT*0.16*(1.0 + float(i)));
    vec2 k = floor(u);
    vec2 o = fract(u) - 0.5 - 0.7*(vec2(hash(k), hash(k + 5.0)) - 0.5);
    c += uLight*smoothstep(0.085, 0.0, length(o))*step(0.6, hash(k + 11.0))*(0.05 + 1.3*cone)*flick;
  }
  float l = length(d);
  c += uLight*flick*(0.030/(l*l*7.0 + 0.012) + 0.5*exp(-abs(d.y)*95.0)*exp(-abs(d.x)*2.4));
  return c;
}`,
  eclipse: `
vec3 scene(vec2 p){
  float l = length(p), R = 0.235;
  vec2 n = p/max(l, 0.001);
  float rays = fbm(n*3.2 + vec2(uT*0.05, 0.0))*0.75 + 0.5*fbm(n*9.0 - uT*0.04);
  float out_ = max(l - R, 0.0);
  vec3 c = uShadow*0.4;
  vec2 k = floor(p*95.0);
  vec2 so = fract(p*95.0) - 0.5;
  c += uLight*step(0.985, hash(k))*smoothstep(0.3, 0.0, length(so))*0.55*smoothstep(0.1, 0.4, out_);
  float corona = exp(-out_*(15.0 - 13.0*rays));
  c += uMid*0.95*corona*rays*1.6 + uLight*exp(-out_*30.0)*0.85;
  c += uLight*exp(-out_*170.0)*0.8;
  c *= smoothstep(R - 0.003, R + 0.002, l);
  vec2 dv = vec2(cos(0.72), sin(0.72))*R;
  float dd = length(p - dv);
  float gem = smoothstep(0.35, 1.0, uP);
  c += uLight*gem*(0.0045/(dd*dd + 0.0011) + 0.75*exp(-abs(p.y - dv.y)*120.0)*exp(-abs(p.x - dv.x)*2.1));
  return c;
}`,
  title: `
vec3 scene(vec2 p){
  float open = 1.0 - exp(-uT*2.6);
  vec3 c = uShadow*0.45;
  float smoke = fbm(vec2(p.x*1.5 - uT*0.05, p.y*2.6 + uT*0.03) + fbm(p*2.0 + uT*0.06));
  c += uMid*0.75*exp(-dot(p*vec2(0.85,2.1), p*vec2(0.85,2.1))*2.6)*(0.25 + smoke);
  float y = p.y + 0.215;
  c += uLight*(1.0*exp(-abs(y)*230.0) + 0.17*exp(-abs(y)*26.0))*exp(-abs(p.x)*(1.9/open));
  for(int i=0;i<3;i++){
    float s = 5.0 + 4.0*float(i);
    vec2 u = p*s + vec2(sin(uT*0.4 + float(i)*2.0)*0.25, -uT*(0.32 + 0.16*float(i)));
    vec2 k = floor(u);
    vec2 o = fract(u) - 0.5 - 0.65*(vec2(hash(k), hash(k + 5.0)) - 0.5);
    float b = 0.5 + 0.5*sin(uT*2.0 + hash(k + 2.0)*30.0);
    c += mix(uMid, uLight, b)*smoothstep(0.07, 0.0, length(o))*step(0.74, hash(k + 11.0))*b;
  }
  return c;
}`,
};

export function fragmentFor(scene: ShotId | "title"): string {
  return HEAD + SCENES[scene] + TAIL;
}
