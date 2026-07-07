"use client";

import { useEffect, useRef } from "react";

type DitherWaveProps = {
  className?: string;
  waveSpeed?: number;
  waveFrequency?: number;
  waveAmplitude?: number;
  waveColor?: [number, number, number];
  colorNum?: number;
  pixelSize?: number;
  disableAnimation?: boolean;
  enableMouseInteraction?: boolean;
  mouseRadius?: number;
};

const vertexShader = `
  attribute vec2 a_position;
  varying vec2 v_uv;

  void main() {
    v_uv = a_position * 0.5 + 0.5;
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

const fragmentShader = `
  precision highp float;

  varying vec2 v_uv;

  uniform vec2 u_resolution;
  uniform float u_time;
  uniform vec3 u_color;
  uniform vec3 u_bg;
  uniform float u_speed;
  uniform float u_frequency;
  uniform float u_amplitude;
  uniform float u_levels;
  uniform float u_pixel;
  uniform vec2 u_mouse;
  uniform float u_mouse_active;
  uniform float u_mouse_radius;

  float bayer4(vec2 coord) {
    vec2 p = mod(floor(coord), 4.0);
    float index = p.x + p.y * 4.0;

    if (index < 0.5) return 0.0 / 16.0;
    if (index < 1.5) return 8.0 / 16.0;
    if (index < 2.5) return 2.0 / 16.0;
    if (index < 3.5) return 10.0 / 16.0;
    if (index < 4.5) return 12.0 / 16.0;
    if (index < 5.5) return 4.0 / 16.0;
    if (index < 6.5) return 14.0 / 16.0;
    if (index < 7.5) return 6.0 / 16.0;
    if (index < 8.5) return 3.0 / 16.0;
    if (index < 9.5) return 11.0 / 16.0;
    if (index < 10.5) return 1.0 / 16.0;
    if (index < 11.5) return 9.0 / 16.0;
    if (index < 12.5) return 15.0 / 16.0;
    if (index < 13.5) return 7.0 / 16.0;
    if (index < 14.5) return 13.0 / 16.0;
    return 5.0 / 16.0;
  }

  float hash(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);

    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));

    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  float fbm(vec2 p) {
    float value = 0.0;
    float amplitude = 0.5;

    for (int i = 0; i < 5; i++) {
      value += amplitude * noise(p);
      p = p * 2.02 + vec2(7.13, 3.71);
      amplitude *= 0.5;
    }

    return value;
  }

  void main() {
    vec2 frag = gl_FragCoord.xy;
    vec2 uv = frag / u_resolution;
    float aspect = u_resolution.x / max(u_resolution.y, 1.0);
    float time = u_time * u_speed;

    vec2 mouseCenter = mix(
      vec2(0.68 + sin(time * 0.19) * 0.055, 0.44 + cos(time * 0.17) * 0.045),
      u_mouse,
      u_mouse_active
    );

    vec2 p = (uv - 0.5) * vec2(aspect, 1.0);
    vec2 coreP = (uv - mouseCenter) * vec2(aspect, 1.0);
    float coreDistance = length(coreP);
    float coreAngle = atan(coreP.y, coreP.x);
    float orbit = time * 0.34;
    mat2 driftRotation = mat2(cos(orbit), -sin(orbit), sin(orbit), cos(orbit));
    p = driftRotation * p;
    p += vec2(
      sin(uv.y * 9.0 + time * 1.9 + coreAngle) * 0.09,
      cos(uv.x * 7.5 - time * 1.55 + coreDistance * 4.0) * 0.075
    );
    p += normalize(coreP + 0.0001) * sin(coreDistance * 18.0 - time * 2.2) * 0.035;

    vec2 q = vec2(
      fbm(p * u_frequency + vec2(0.0, 0.0) + time * 0.88),
      fbm(p * u_frequency + vec2(5.2, 1.3) - time * 0.72)
    );
    vec2 r = vec2(
      fbm(p * u_frequency + 4.8 * q + vec2(1.7, 9.2) + time * 0.52),
      fbm(p * u_frequency + 4.8 * q + vec2(8.3, 2.8) - time * 0.64)
    );

    float field = fbm(p * u_frequency + 5.2 * r);
    float ridge = abs(sin(field * 15.0 + time * 4.2 + coreAngle * 2.2));
    ridge = pow(ridge, 0.48);

    float vein = length(q - r) * 1.95;
    vein = smoothstep(0.12, 1.35, vein);

    float pull = sin(coreAngle * 5.0 + coreDistance * 22.0 - time * 5.8);
    float ring = 1.0 - smoothstep(0.018, 0.13, abs(coreDistance - (0.18 + pull * 0.03)));
    float pupil = 1.0 - smoothstep(0.0, 0.24 + u_mouse_radius * 0.12, coreDistance);

    float pattern = mix(ridge, vein, 0.45 + sin(time * 0.7) * 0.2);
    pattern += ring * 0.28;
    pattern -= pupil * 0.42;
    pattern = smoothstep(0.1, 0.94, pattern);
    pattern = pow(pattern, 1.1);
    pattern *= u_amplitude * 1.8;

    float levels = max(u_levels, 2.0);
    pattern = floor(clamp(pattern, 0.0, 1.0) * levels) / levels;

    float ditherScale = max(u_pixel, 1.0);
    float threshold = bayer4(floor(frag / ditherScale));
    float ink = step(threshold, pattern);

    vec3 color = mix(u_bg, u_color, ink);
    color = mix(color, u_bg * 0.28, pupil * 0.82);
    color += u_color * ring * 0.18;

    float scan = sin((uv.y + time * 0.42) * u_resolution.y * 0.075);
    color += u_color * max(scan, 0.0) * 0.025;

    float vignette = smoothstep(0.92, 0.22, length((uv - 0.5) * vec2(aspect, 1.0)));
    color *= 0.22 + vignette * 0.54;

    gl_FragColor = vec4(color, 1.0);
  }
`;

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function compileShader(
  gl: WebGLRenderingContext,
  type: number,
  source: string,
) {
  const shader = gl.createShader(type);

  if (!shader) {
    return null;
  }

  gl.shaderSource(shader, source);
  gl.compileShader(shader);

  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    console.error(gl.getShaderInfoLog(shader));
    gl.deleteShader(shader);
    return null;
  }

  return shader;
}

function createProgram(gl: WebGLRenderingContext) {
  const vertex = compileShader(gl, gl.VERTEX_SHADER, vertexShader);
  const fragment = compileShader(gl, gl.FRAGMENT_SHADER, fragmentShader);

  if (!vertex || !fragment) {
    return null;
  }

  const program = gl.createProgram();

  if (!program) {
    return null;
  }

  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.linkProgram(program);

  gl.deleteShader(vertex);
  gl.deleteShader(fragment);

  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    console.error(gl.getProgramInfoLog(program));
    gl.deleteProgram(program);
    return null;
  }

  return program;
}

export function DitherWave({
  className = "",
  waveSpeed = 0.08,
  waveFrequency = 4,
  waveAmplitude = 0.5,
  waveColor = [0.5, 0.52, 0.62],
  colorNum = 5,
  pixelSize = 2,
  disableAnimation = false,
  enableMouseInteraction = true,
  mouseRadius = 0.3,
}: DitherWaveProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const frameRef = useRef(0);
  const mouseRef = useRef({ x: 0.68, y: 0.44, active: false });

  useEffect(() => {
    const canvas = canvasRef.current;

    if (!canvas) {
      return;
    }

    const gl = canvas.getContext("webgl", {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      preserveDrawingBuffer: false,
      powerPreference: "high-performance",
    });

    if (!gl) {
      return;
    }

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const motionScale = disableAnimation ? 0 : prefersReducedMotion ? 0.35 : 1;
    const shouldAnimate = !disableAnimation;
    const program = createProgram(gl);

    if (!program) {
      return;
    }

    const positionLocation = gl.getAttribLocation(program, "a_position");
    const buffer = gl.createBuffer();
    const uniforms = {
      resolution: gl.getUniformLocation(program, "u_resolution"),
      time: gl.getUniformLocation(program, "u_time"),
      color: gl.getUniformLocation(program, "u_color"),
      bg: gl.getUniformLocation(program, "u_bg"),
      speed: gl.getUniformLocation(program, "u_speed"),
      frequency: gl.getUniformLocation(program, "u_frequency"),
      amplitude: gl.getUniformLocation(program, "u_amplitude"),
      levels: gl.getUniformLocation(program, "u_levels"),
      pixel: gl.getUniformLocation(program, "u_pixel"),
      mouse: gl.getUniformLocation(program, "u_mouse"),
      mouseActive: gl.getUniformLocation(program, "u_mouse_active"),
      mouseRadius: gl.getUniformLocation(program, "u_mouse_radius"),
    };

    if (!buffer || positionLocation < 0) {
      gl.deleteProgram(program);
      return;
    }

    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 3, -1, -1, 3]),
      gl.STATIC_DRAW,
    );

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const width = Math.max(1, Math.floor(rect.width * dpr));
      const height = Math.max(1, Math.floor(rect.height * dpr));

      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }

      gl.viewport(0, 0, width, height);
    };

    const render = (timestamp = 0) => {
      resize();

      gl.useProgram(program);
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.enableVertexAttribArray(positionLocation);
      gl.vertexAttribPointer(positionLocation, 2, gl.FLOAT, false, 0, 0);

      gl.uniform2f(uniforms.resolution, canvas.width, canvas.height);
      gl.uniform1f(uniforms.time, timestamp * 0.001);
      gl.uniform3f(uniforms.color, waveColor[0], waveColor[1], waveColor[2]);
      gl.uniform3f(uniforms.bg, 0.015, 0.015, 0.027);
      gl.uniform1f(uniforms.speed, waveSpeed * 14 * motionScale);
      gl.uniform1f(uniforms.frequency, waveFrequency);
      gl.uniform1f(uniforms.amplitude, waveAmplitude);
      gl.uniform1f(uniforms.levels, Math.max(2, colorNum));
      gl.uniform1f(uniforms.pixel, Math.max(1, pixelSize * 1.8));
      gl.uniform2f(uniforms.mouse, mouseRef.current.x, mouseRef.current.y);
      gl.uniform1f(
        uniforms.mouseActive,
        enableMouseInteraction && mouseRef.current.active ? 1 : 0,
      );
      gl.uniform1f(uniforms.mouseRadius, clamp(mouseRadius, 0.05, 1));

      gl.drawArrays(gl.TRIANGLES, 0, 3);

      if (shouldAnimate) {
        frameRef.current = window.requestAnimationFrame(render);
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (!enableMouseInteraction) {
        return;
      }

      const rect = canvas.getBoundingClientRect();
      mouseRef.current = {
        x: clamp((event.clientX - rect.left) / rect.width, 0, 1),
        y: 1 - clamp((event.clientY - rect.top) / rect.height, 0, 1),
        active: true,
      };
    };

    const handlePointerLeave = () => {
      mouseRef.current.active = false;
    };

    resize();
    render(0);
    window.addEventListener("resize", resize);
    canvas.addEventListener("pointermove", handlePointerMove);
    canvas.addEventListener("pointerleave", handlePointerLeave);

    return () => {
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("pointermove", handlePointerMove);
      canvas.removeEventListener("pointerleave", handlePointerLeave);
      window.cancelAnimationFrame(frameRef.current);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    };
  }, [
    colorNum,
    disableAnimation,
    enableMouseInteraction,
    mouseRadius,
    pixelSize,
    waveAmplitude,
    waveColor,
    waveFrequency,
    waveSpeed,
  ]);

  return (
    <canvas
      ref={canvasRef}
      className={`relative h-full w-full ${className}`}
      style={{ display: "block" }}
      aria-hidden="true"
    />
  );
}
