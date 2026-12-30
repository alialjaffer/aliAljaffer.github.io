export type Gradient = { set(on: boolean): void; stop(): void };

/**
 * Draws the gradient, slowly moving, while it is in view. Returns null without
 * WebGL or a graphics chip; the canvas then keeps its CSS gradient.
 *
 * The page has this function as text, to draw before the scripts arrive. So all
 * that it needs is inside of it.
 */
export function createGradient(canvas: HTMLCanvasElement, startLit: boolean): Gradient | null {
  /** Along the gradient, with the light on and off. */
  const DAY = ["#fff2c4", "#ffd873", "#f8a653", "#c5667a", "#5f5593", "#22233d"];
  const NIGHT = ["#1b1c33", "#2f2e55", "#4c4680", "#a85a7a", "#f0964c", "#ffcf5c"];

  const VERTEX = "attribute vec2 p; void main() { gl_Position = vec4(p, 0.0, 1.0); }";

  // Each pixel gets one number, its place in a list of six colors. The surface
  // changes that number, and only then does it turn into a color.
  const FRAGMENT = `
precision highp float;
uniform vec2 size;
uniform float scale;
uniform float foot;
uniform float lamp;
uniform float time;
uniform float lit;
uniform vec3 day[6];
uniform vec3 night[6];

float hash(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}

// From 0 on a phone, where text fills the width, to 1 on a wide screen.
float room() {
  return smoothstep(360.0, 1000.0, size.x / scale);
}

// A wide bowl: low under the text, higher at the sides.
float edge(float x) {
  float side = 2.0 * x - 1.0;
  return 0.62 + mix(0.08, 0.3, room()) * side * side
    + 0.045 * sin(x * 4.2 + time * 0.42)
    + 0.018 * sin(x * 9.0 - time * 0.6);
}

// How far into the bowl, from its edge down.
float bowl(vec2 at) {
  return (edge(at.x) - gl_FragCoord.y / foot) / 0.5;
}

// All of it: a slow fade down to the bowl, then the rest of the colors.
float dusk(vec2 at) {
  float inside = bowl(at);
  if (inside > 0.0) return 0.3 + 0.7 * inside;
  float bottom = edge(at.x) * foot / size.y;
  float down = clamp((1.0 - at.y) / (1.0 - bottom), 0.0, 1.0);
  return 0.3 * down * down * (1.6 - 0.6 * down);
}

// A few specks, and now and then a sparkle, each somewhere in its own square.
float stars(vec2 px) {
  vec2 square = floor(px / 64.0);
  float pick = hash(square + 98.1);
  if (pick > 0.17) return 0.0;
  vec2 place = 0.15 + 0.7 * vec2(hash(square + 17.3), hash(square + 41.9));
  vec2 from = abs(px - (square + place) * 64.0);
  float shine = smoothstep(1.5, 0.4, length(from));
  if (pick < 0.03) {
    float arms = max(1.0 - from.x / 7.0, 0.0) * smoothstep(1.3, 0.2, from.y)
      + max(1.0 - from.y / 7.0, 0.0) * smoothstep(1.3, 0.2, from.x);
    shine = max(shine, arms);
  }
  float blink = 0.7 + 0.3 * sin(time * (0.5 + pick * 5.0) + pick * 400.0);
  return shine * blink * (0.45 + 0.55 * hash(square + 71.7));
}

vec3 stop(int i) {
  if (i <= 0) return mix(night[0], day[0], lit);
  if (i == 1) return mix(night[1], day[1], lit);
  if (i == 2) return mix(night[2], day[2], lit);
  if (i == 3) return mix(night[3], day[3], lit);
  if (i == 4) return mix(night[4], day[4], lit);
  return mix(night[5], day[5], lit);
}

vec3 toSrgb(vec3 lab) {
  vec3 lms = vec3(
    lab.x + 0.3963377774 * lab.y + 0.2158037573 * lab.z,
    lab.x - 0.1055613458 * lab.y - 0.0638541728 * lab.z,
    lab.x - 0.0894841775 * lab.y - 1.2914855480 * lab.z
  );
  lms *= lms * lms;
  vec3 c = clamp(vec3(
    dot(lms, vec3(4.0767416621, -3.3077115913, 0.2309699292)),
    dot(lms, vec3(-1.2684380046, 2.6097574011, -0.3413193965)),
    dot(lms, vec3(-0.0041960863, -0.7034186147, 1.7076147010))
  ), 0.0, 1.0);
  return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
}

void main() {
  vec2 at = gl_FragCoord.xy / size;
  vec2 px = gl_FragCoord.xy / scale;
  float noise = hash(floor(px)) + hash(floor(px) + 71.7) - 1.0;
  float t = dusk(at) + noise * 0.085;

  float s = clamp(t, 0.0, 1.0) * 5.0;
  int i = int(min(floor(s), 4.0));
  vec3 color = mix(stop(i), stop(i + 1), s - float(i));
  color = toSrgb(color);
  // Counted from the top, so a page that grows keeps its stars.
  float down = size.y / scale - px.y;
  float star = stars(vec2(px.x, down)) * (1.0 - lit);
  // None behind the text, which is in the middle, under the lamp.
  if (down > lamp && abs(px.x - 0.5 * size.x / scale) < 290.0) star = 0.0;
  // As grainy as the rest, and gone before the colors begin.
  star *= (0.75 + 0.5 * noise) * smoothstep(0.24, 0.1, t);
  gl_FragColor = vec4(mix(color, vec3(1.0, 0.93, 0.8), clamp(star, 0.0, 1.0)), 1.0);
}`;

  /** "#ffe9a3" in OKLab, where mixed colors stay bright. */
  function toLab(hex: string) {
    const [r, g, b] = [1, 3, 5].map((i) => {
      const c = parseInt(hex.slice(i, i + 2), 16) / 255;
      return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    });
    const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
    const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
    const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
    return [
      0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
      1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
      0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
    ];
  }

  function compile(gl: WebGLRenderingContext) {
    const program = gl.createProgram();
    for (const [type, source] of [
      [gl.VERTEX_SHADER, VERTEX],
      [gl.FRAGMENT_SHADER, FRAGMENT],
    ] as const) {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return null;
      gl.attachShader(program, shader);
    }
    gl.linkProgram(program);
    return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
  }

  /** Without a graphics chip, the processor would draw all of this. */
  function isSoftware(gl: WebGLRenderingContext) {
    const names = gl.getExtension("WEBGL_debug_renderer_info");
    const name = String(gl.getParameter(names ? names.UNMASKED_RENDERER_WEBGL : gl.RENDERER));
    return /swiftshader|llvmpipe|softpipe|software|basic render/i.test(name);
  }

  const gl = canvas.getContext("webgl", { antialias: false, failIfMajorPerformanceCaveat: true });
  if (!gl || isSoftware(gl)) return null;
  const program = compile(gl);
  if (!program) return null;

  const still = matchMedia("(prefers-reduced-motion: reduce)");
  let lit = startLit ? 1 : 0;
  let target = lit;
  let time = 0;
  let last = 0;
  let frame = 0;
  let seen = false;

  canvas.style.background = "none";
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const corner = gl.getAttribLocation(program, "p");
  gl.enableVertexAttribArray(corner);
  gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);
  const at = (name: string) => gl.getUniformLocation(program, name);
  const [size, scale, foot, lamp, clock, light] = [
    "size",
    "scale",
    "foot",
    "lamp",
    "time",
    "lit",
  ].map(at);
  gl.uniform3fv(at("day"), DAY.flatMap(toLab));
  gl.uniform3fv(at("night"), NIGHT.flatMap(toLab));

  /** Reading sizes makes the browser do its layout, so only when they can change. */
  function measure() {
    if (!gl) return;
    // A long page gets fewer pixels, to stay within what a phone can draw.
    const ratio = Math.min(devicePixelRatio, 2, 4096 / canvas.clientHeight);
    const width = Math.round(canvas.clientWidth * ratio);
    const height = Math.round(canvas.clientHeight * ratio);
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
    gl.viewport(0, 0, width, height);
    gl.uniform2f(size, width, height);
    gl.uniform1f(scale, ratio);
    const rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
    // The same as --foot in the styles.
    gl.uniform1f(foot, Math.min(23 * rem, Math.max(14 * rem, innerHeight * 0.38)) * ratio);
    gl.uniform1f(lamp, document.querySelector("header button")?.clientHeight ?? 0);
    draw();
  }

  function draw() {
    if (!gl) return;
    gl.uniform1f(clock, time);
    gl.uniform1f(light, lit);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  function step(now: number) {
    frame = seen ? requestAnimationFrame(step) : 0;
    const passed = now - last;
    // Slow enough for half of the frames.
    if (passed < 30) return;
    last = now;
    const seconds = Math.min(passed, 100) / 1000;
    time += seconds;
    lit += Math.sign(target - lit) * Math.min(Math.abs(target - lit), seconds / 0.35);
    draw();
  }

  const resize = new ResizeObserver(measure);
  addEventListener("resize", measure);
  resize.observe(canvas);
  const view = new IntersectionObserver(([entry]) => {
    seen = entry.isIntersecting && !still.matches;
    if (seen) frame ||= requestAnimationFrame(step);
  });
  view.observe(canvas);
  measure();

  return {
    set(on: boolean) {
      target = on ? 1 : 0;
      if (seen) return;
      lit = target;
      draw();
    },
    stop() {
      cancelAnimationFrame(frame);
      resize.disconnect();
      removeEventListener("resize", measure);
      view.disconnect();
    },
  };
}
