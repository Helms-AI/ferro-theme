import { reducedMotion } from './motion';

const vertex = `#version 300 es
in vec2 at; out vec2 uv;
void main() { uv = at * .5 + .5; uv.y = 1. - uv.y; gl_Position = vec4(at, 0., 1.); }`;

/* The steel is a photograph. `flow` says how far each drop is from the cup, so the front runs along the channels. */
const fragment = `#version 300 es
precision highp float;
in vec2 uv; out vec4 color;
uniform sampler2D steel, flow;
uniform vec2 texel, lamp;
uniform vec3 before, after, canvas;
uniform float front, filled, light, stir;
float tone(vec2 p) { return dot(texture(steel, p).rgb, vec3(.33)); }
vec3 metal(vec3 c, float glow) {
  vec3 deep = c * .34;
  return glow < .62 ? mix(deep, c, glow / .62) : mix(c, mix(c, vec3(1.), .72), (glow - .62) / .38);
}
void main() {
  float here = tone(uv);
  vec2 slope = vec2(here - tone(uv + vec2(texel.x * 1.5, 0.)), here - tone(uv + vec2(0., texel.y * 1.5)));
  vec2 away = (lamp - uv) * vec2(1., texel.x / texel.y);
  float near = exp(-dot(away, away) * 7.);
  float shine = max(0., dot(normalize(vec3(slope * 9., .5)), normalize(vec3(away, .35))));
  float lit = here * (.82 + near * 1.05 * shine) + near * .035;
  vec3 dark = lit * vec3(.94, .98, 1.08);
  vec3 pale = mix(vec3(.42, .46, .53), vec3(1.), smoothstep(.02, .62, pow(lit, .72)));
  vec3 base = mix(dark, pale, light);
  vec2 drift = vec2(sin(uv.y * 31. + stir * 3.), cos(uv.x * 27. - stir * 2.4)) * .0035 * smoothstep(0., .4, stir);
  vec3 f = texture(flow, uv).rgb;
  float glow = texture(flow, uv + drift * step(.9, f.b)).r;
  glow = mix(f.r, glow, step(.5, texture(flow, uv + drift).b));
  float reached = smoothstep(f.g - .006, f.g + .02, front);
  float edge = exp(-abs(front - f.g) * 42.) * step(front, 1.02);
  vec3 liquid = mix(metal(before, glow) * filled, metal(after, min(1., glow + edge * .6)), reached);
  float wet = f.b * max(filled, reached);
  color = vec4(mix(base, liquid, wet), 1.);
}`;

type Color = readonly [number, number, number];
const SECONDS = 2.6;

function parse(hex: string): Color {
  const n = Number.parseInt(hex.trim().slice(1), 16);
  return [(n >> 16 & 255) / 255, (n >> 8 & 255) / 255, (n & 255) / 255];
}

function load(src: string): Promise<HTMLImageElement> {
  const image = new Image();
  image.src = src;
  return image.decode().then(() => image);
}

export interface Pour { pour(color: string, light: boolean): void }

/** Draws the mould. Without WebGL the photograph of the filled mould stays instead. */
export function startPour(box: HTMLElement): Pour {
  const canvas = box.querySelector('canvas')!, upright = matchMedia('(max-width: 600px)');
  const gl = canvas.getContext('webgl2', { antialias: false });
  if (!gl) { box.dataset['state'] = 'still'; return { pour() {} }; }

  const program = gl.createProgram();
  for (const [kind, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
    const shader = gl.createShader(kind)!;
    gl.shaderSource(shader, source); gl.compileShader(shader); gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) { box.dataset['state'] = 'still'; return { pour() {} }; }
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(gl.getAttribLocation(program, 'at'));
  gl.vertexAttribPointer(gl.getAttribLocation(program, 'at'), 2, gl.FLOAT, false, 0, 0);
  const at = (name: string): WebGLUniformLocation | null => gl.getUniformLocation(program, name);
  const set = { front: at('front'), filled: at('filled'), before: at('before'), after: at('after'), light: at('light'), lamp: at('lamp'), stir: at('stir'), texel: at('texel') };
  gl.uniform1i(at('steel'), 0); gl.uniform1i(at('flow'), 1);

  let ready = false, filled = 0, started = -1e9, queued = 0;
  let before: Color = [0, 0, 0], after: Color = [0, 0, 0], waiting: readonly [string, boolean] | null = null;
  let light = 0, lightFrom = 0, lightTo = 0;
  const lamp = { x: .3, y: .2 }, aim = { x: .3, y: .2 };

  const draw = (now: number): void => {
    queued = 0;
    if (!ready) return;
    const t = reducedMotion.matches ? 1 : Math.min(1, (now - started) / 1000 / SECONDS);
    const front = (t < 1 ? 1 - (1 - t) ** 1.7 : 1) * 1.1;
    lamp.x += (aim.x - lamp.x) * .14; lamp.y += (aim.y - lamp.y) * .14;
    light = lightFrom + (lightTo - lightFrom) * Math.min(1, t * 2.4);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform1f(set.front, front); gl.uniform1f(set.filled, filled); gl.uniform1f(set.light, light);
    gl.uniform3f(set.before, ...before); gl.uniform3f(set.after, ...after);
    gl.uniform2f(set.lamp, lamp.x, lamp.y); gl.uniform1f(set.stir, (1 - t) * 2.2);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    box.dataset['state'] = t < 1 ? 'pouring' : 'full';
    if (t < 1 || Math.abs(aim.x - lamp.x) + Math.abs(aim.y - lamp.y) > .002) ask();
  };
  const ask = (): void => { queued ||= requestAnimationFrame(draw); };

  const size = (): void => {
    const scale = Math.min(devicePixelRatio, 2), wide = upright.matches ? 936 : 1664;
    canvas.width = Math.min(wide, Math.round(canvas.clientWidth * scale));
    canvas.height = Math.round(canvas.width * canvas.clientHeight / Math.max(1, canvas.clientWidth));
    ask();
  };
  const show = async (): Promise<void> => {
    const name = upright.matches ? 'mould-tall' : 'mould', root = `${import.meta.env.BASE_URL}images/${name}`;
    const pictures = await Promise.all([load(`${root}.avif`), load(`${root}-flow.webp`)]);
    pictures.forEach((picture, unit) => {
      gl.activeTexture(gl.TEXTURE0 + unit);
      gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, picture);
      for (const [key, value] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]] as const) gl.texParameteri(gl.TEXTURE_2D, key, value);
    });
    gl.uniform2f(set.texel, 1 / pictures[0]!.naturalWidth, 1 / pictures[0]!.naturalHeight);
    ready = true;
    size();
    if (waiting) { start(...waiting); waiting = null; }
  };
  const start = (color: string, isLight: boolean): void => {
    const first = filled === 0 && started < 0;
    before = after; filled = first ? 0 : 1; after = parse(color);
    lightFrom = first ? Number(isLight) : light; lightTo = Number(isLight);
    started = performance.now();
    ask();
  };

  new ResizeObserver(size).observe(canvas);
  upright.addEventListener('change', () => void show());
  addEventListener('pointermove', event => {
    if (reducedMotion.matches || event.pointerType === 'touch') return;
    const area = canvas.getBoundingClientRect();
    if (area.bottom < 0) return;
    aim.x = (event.clientX - area.left) / area.width; aim.y = (event.clientY - area.top) / area.height;
    ask();
  }, { passive: true });
  show().catch(() => { box.dataset['state'] = 'still'; });
  return { pour(color, isLight) { if (ready) start(color, isLight); else waiting = [color, isLight]; } };
}
