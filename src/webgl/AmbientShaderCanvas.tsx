import { useEffect, useRef } from 'react';
import type { Theme } from '../data/portfolioData';

interface AmbientShaderCanvasProps {
  theme: Theme;
  reducedMotion: boolean;
}

const VERTEX_SHADER = `
  attribute vec2 a_position;
  void main() {
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision mediump float;

  uniform vec2 u_resolution;
  uniform float u_time;
  uniform vec3 u_base;
  uniform vec3 u_violet;
  uniform vec3 u_yellow;

  void main() {
    vec2 uv = gl_FragCoord.xy / u_resolution.xy;
    float t = u_time * 0.22;

    float wave1 = sin(uv.x * 4.2 + t + sin(uv.y * 2.5 - t * 0.6));
    float wave2 = cos(uv.y * 3.8 - t * 0.8 + cos(uv.x * 3.1 + t * 0.5));
    float field = (wave1 + wave2) * 0.25 + 0.5;

    float glowViolet = smoothstep(0.36, 0.95, field) * (1.0 - length(uv - vec2(0.84, 0.25)) * 0.85);
    float glowYellow = smoothstep(0.65, 1.0, field) * (1.0 - length(uv - vec2(0.88, 0.18)) * 1.1);

    vec3 col = mix(u_base, u_violet, clamp(glowViolet * 0.24, 0.0, 0.26));
    col = mix(col, u_yellow, clamp(glowYellow * 0.12, 0.0, 0.15));
    gl_FragColor = vec4(col, 1.0);
  }
`;

export function AmbientShaderCanvas({ theme, reducedMotion }: AmbientShaderCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const themeRef = useRef<Theme>(theme);
  const reducedRef = useRef<boolean>(reducedMotion);

  themeRef.current = theme;
  reducedRef.current = reducedMotion;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'low-power' });
    if (!gl) return;

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type);
      if (!s) return null;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
        gl.deleteShader(s);
        return null;
      }
      return s;
    };

    const vs = compile(gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compile(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) return;

    const prog = gl.createProgram();
    if (!prog) return;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      gl.deleteProgram(prog);
      return;
    }

    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(prog, 'a_position');
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const resLoc = gl.getUniformLocation(prog, 'u_resolution');
    const timeLoc = gl.getUniformLocation(prog, 'u_time');
    const baseLoc = gl.getUniformLocation(prog, 'u_base');
    const violetLoc = gl.getUniformLocation(prog, 'u_violet');
    const yellowLoc = gl.getUniformLocation(prog, 'u_yellow');

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.max(1, Math.floor(canvas.clientWidth * dpr));
      const h = Math.max(1, Math.floor(canvas.clientHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
    };

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();

    let rafId = 0;
    const start = performance.now();

    const draw = (now: number) => {
      resize();
      const t = reducedRef.current ? 1.2 : (now - start) * 0.001;
      const isDark = themeRef.current === 'dark';

      const base = isDark ? [42 / 255, 39 / 255, 46 / 255] : [247 / 255, 245 / 255, 249 / 255];
      const violet = isDark ? [134 / 255, 82 / 255, 168 / 255] : [102 / 255, 55 / 255, 133 / 255];
      const yellow = [1.0, 236 / 255, 102 / 255];

      gl.uniform2f(resLoc, canvas.width, canvas.height);
      gl.uniform1f(timeLoc, t);
      gl.uniform3f(baseLoc, base[0], base[1], base[2]);
      gl.uniform3f(violetLoc, violet[0], violet[1], violet[2]);
      gl.uniform3f(yellowLoc, yellow[0], yellow[1], yellow[2]);

      gl.drawArrays(gl.TRIANGLES, 0, 6);

      if (!reducedRef.current) {
        rafId = requestAnimationFrame(draw);
      }
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [theme, reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-90"
    />
  );
}
