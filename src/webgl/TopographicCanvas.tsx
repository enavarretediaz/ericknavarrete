import { useEffect, useRef } from 'react';
import type { Theme } from '../data/portfolioData';

interface TopographicCanvasProps {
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
  precision highp float;

  uniform vec2 u_resolution;
  uniform float u_time;
  uniform vec2 u_mouse;
  uniform vec3 u_bg;
  uniform vec3 u_violet;
  uniform vec3 u_yellow;
  uniform float u_opacity;

  float hash(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = rot * p * 2.02;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = gl_FragCoord.xy / u_resolution.xy;
    float aspect = u_resolution.x / max(u_resolution.y, 1.0);
    vec2 p = vec2((uv.x - 0.5) * aspect, uv.y - 0.5) * 2.4;

    vec2 mouseScaled = vec2((u_mouse.x - 0.5) * aspect, u_mouse.y - 0.5) * 2.4;
    float distToMouse = length(p - mouseScaled);
    float pointerInfluence = exp(-distToMouse * 1.45) * 0.24;

    float t = u_time * 0.085;
    vec2 q = vec2(
      fbm(p + vec2(t, t * 0.45)),
      fbm(p + vec2(-t * 0.35, t * 0.6) + vec2(3.1, 1.7))
    );

    float elevation = fbm(p + q * 1.35 + pointerInfluence * normalize(p - mouseScaled + 0.001));

    // Topographic contour lines
    float bands = elevation * 13.5;
    float contour = abs(fract(bands - 0.5) - 0.5);
    float lineMask = 1.0 - smoothstep(0.012, 0.055, contour);

    // Secondary accent ridge tinted softly in brand yellow
    float majorBands = elevation * 2.7;
    float majorContour = abs(fract(majorBands - 0.5) - 0.5);
    float majorMask = 1.0 - smoothstep(0.014, 0.058, majorContour);

    float edgeFade = 1.0 - smoothstep(0.35, 1.15, length((uv - 0.5) * vec2(1.1, 1.0)));

    vec3 col = u_bg;
    col = mix(col, u_violet, lineMask * u_opacity * edgeFade);
    col = mix(col, u_yellow, majorMask * (u_opacity * 0.72) * (0.35 + pointerInfluence * 1.8) * edgeFade);

    gl_FragColor = vec4(col, 1.0);
  }
`;

export function TopographicCanvas({ theme, reducedMotion }: TopographicCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const themeRef = useRef<Theme>(theme);
  const reducedMotionRef = useRef<boolean>(reducedMotion);

  themeRef.current = theme;
  reducedMotionRef.current = reducedMotion;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl', {
      alpha: false,
      antialias: true,
      powerPreference: 'low-power',
    });

    if (!gl) return;

    const compileShader = (type: number, source: string): WebGLShader | null => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vs = compileShader(gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compileShader(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      return;
    }

    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(program, 'a_position');
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const resLoc = gl.getUniformLocation(program, 'u_resolution');
    const timeLoc = gl.getUniformLocation(program, 'u_time');
    const mouseLoc = gl.getUniformLocation(program, 'u_mouse');
    const bgLoc = gl.getUniformLocation(program, 'u_bg');
    const violetLoc = gl.getUniformLocation(program, 'u_violet');
    const yellowLoc = gl.getUniformLocation(program, 'u_yellow');
    const opacityLoc = gl.getUniformLocation(program, 'u_opacity');

    let targetMouseX = 0.65;
    let targetMouseY = 0.45;
    let currentMouseX = 0.65;
    let currentMouseY = 0.45;

    const handlePointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      targetMouseX = Math.min(Math.max((e.clientX - rect.left) / rect.width, 0), 1);
      targetMouseY = 1.0 - Math.min(Math.max((e.clientY - rect.top) / rect.height, 0), 1);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = Math.max(1, Math.floor(canvas.clientWidth * dpr));
      const height = Math.max(1, Math.floor(canvas.clientHeight * dpr));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
        gl.viewport(0, 0, width, height);
      }
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    resize();

    let rafId = 0;
    const startTime = performance.now();

    const renderFrame = (now: number) => {
      resize();
      const elapsed = reducedMotionRef.current ? 0 : (now - startTime) * 0.001;

      currentMouseX += (targetMouseX - currentMouseX) * 0.045;
      currentMouseY += (targetMouseY - currentMouseY) * 0.045;

      const isDark = themeRef.current === 'dark';
      // Light: #FFFFFF bg, #663785 violet, #FFEC66 yellow
      // Dark: #212121 bg, #8652A8 violet, #FFEC66 yellow
      const bg = isDark ? [33 / 255, 33 / 255, 33 / 255] : [1.0, 1.0, 1.0];
      const violet = isDark ? [134 / 255, 82 / 255, 168 / 255] : [102 / 255, 55 / 255, 133 / 255];
      const yellow = isDark ? [1.0, 236 / 255, 102 / 255] : [224 / 255, 198 / 255, 42 / 255];
      const opacity = isDark ? 0.30 : 0.16;

      gl.uniform2f(resLoc, canvas.width, canvas.height);
      gl.uniform1f(timeLoc, elapsed);
      gl.uniform2f(mouseLoc, currentMouseX, currentMouseY);
      gl.uniform3f(bgLoc, bg[0], bg[1], bg[2]);
      gl.uniform3f(violetLoc, violet[0], violet[1], violet[2]);
      gl.uniform3f(yellowLoc, yellow[0], yellow[1], yellow[2]);
      gl.uniform1f(opacityLoc, opacity);

      gl.drawArrays(gl.TRIANGLES, 0, 6);

      if (!reducedMotionRef.current) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    rafId = requestAnimationFrame(renderFrame);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [theme, reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
