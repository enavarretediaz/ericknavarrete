import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import type { Theme } from '../data/portfolioData';

interface InternalHeroBackdropProps {
  theme: Theme;
  reducedMotion?: boolean;
}

interface GridPulse {
  axis: 'x' | 'y';
  trackIndex: number;
  progress: number;
  speed: number;
  length: number;
  isYellow: boolean;
}

type PrototypeKind = 'button' | 'header' | 'hero' | 'card';

interface PrototypeSlot {
  colRatio: number;
  rowRatio: number;
  colsSpan: number;
  rowsSpan: number;
  kind: PrototypeKind;
  assembly: number; // 0..1 smooth progressive build
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - Math.min(1, Math.max(0, t)), 3);
}

function clamp01(v: number): number {
  return Math.min(1, Math.max(0, v));
}

function drawWireRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

function drawAssemblingPrototype(
  ctx: CanvasRenderingContext2D,
  slot: PrototypeSlot,
  x: number,
  y: number,
  w: number,
  h: number,
  isDark: boolean
) {
  const p = slot.assembly;
  if (p <= 0.01) return;

  // Ultra-soft ghost opacities so background prototypes never compete with foreground UI
  const globalAlpha = easeOutCubic(p) * (isDark ? 0.23 : 0.16);
  const frameProgress = easeOutCubic(clamp01(p / 0.45));
  const innerProgress = easeOutCubic(clamp01((p - 0.25) / 0.5));
  const detailProgress = easeOutCubic(clamp01((p - 0.55) / 0.45));

  const violetStroke = `rgba(${isDark ? '176, 132, 208' : '102, 55, 133'}, ${globalAlpha * frameProgress})`;
  const subtleFill = `rgba(${isDark ? '134, 82, 168' : '102, 55, 133'}, ${globalAlpha * 0.28 * frameProgress})`;
  const accentColor = isDark
    ? `rgba(255, 236, 102, ${globalAlpha * 1.15 * detailProgress})`
    : `rgba(102, 55, 133, ${globalAlpha * 1.2 * detailProgress})`;
  const innerStroke = `rgba(${isDark ? '255, 255, 255' : '33, 33, 33'}, ${globalAlpha * 0.72 * innerProgress})`;

  ctx.save();

  // Outer blueprint dashed bounding box + corner Figma handles
  ctx.strokeStyle = violetStroke;
  ctx.lineWidth = 1;
  ctx.setLineDash([4, 4]);
  drawWireRoundedRect(ctx, x, y, w, h, 10);
  ctx.stroke();
  ctx.setLineDash([]);

  // Subtle translucent blueprint fill
  ctx.fillStyle = subtleFill;
  drawWireRoundedRect(ctx, x, y, w, h, 10);
  ctx.fill();

  // Tiny corner handles once frame forms
  if (detailProgress > 0.05) {
    const hs = 3.5;
    ctx.fillStyle = accentColor;
    const corners: [number, number][] = [
      [x, y],
      [x + w, y],
      [x, y + h],
      [x + w, y + h],
    ];
    for (const [cx, cy] of corners) {
      ctx.fillRect(cx - hs / 2, cy - hs / 2, hs, hs);
    }
  }

  // Prototype-specific slow inner UI assembly
  if (slot.kind === 'button') {
    const btnW = w * 0.68 * innerProgress;
    const btnH = Math.min(34, h * 0.46);
    const bx = x + (w - btnW) / 2;
    const by = y + (h - btnH) / 2;

    if (btnW > 8) {
      ctx.strokeStyle = accentColor;
      ctx.lineWidth = 1.2;
      drawWireRoundedRect(ctx, bx, by, btnW, btnH, 8);
      ctx.stroke();

      if (detailProgress > 0.1) {
        // Button label bar + mini arrow
        ctx.fillStyle = innerStroke;
        const barW = btnW * 0.48 * detailProgress;
        drawWireRoundedRect(ctx, bx + btnW * 0.18, by + btnH / 2 - 2, barW, 4, 2);
        ctx.fill();

        ctx.beginPath();
        ctx.arc(bx + btnW * 0.78, by + btnH / 2, 2.2 * detailProgress, 0, Math.PI * 2);
        ctx.fillStyle = accentColor;
        ctx.fill();
      }
    }
  } else if (slot.kind === 'header') {
    const pad = 12;
    const barY = y + h * 0.34;
    const barH = Math.max(22, h * 0.36);

    if (innerProgress > 0.05) {
      ctx.strokeStyle = innerStroke;
      ctx.lineWidth = 1;
      drawWireRoundedRect(ctx, x + pad, barY, (w - pad * 2) * innerProgress, barH, 7);
      ctx.stroke();

      // Logo dot
      ctx.fillStyle = accentColor;
      ctx.beginPath();
      ctx.arc(x + pad + 12, barY + barH / 2, 3.2 * innerProgress, 0, Math.PI * 2);
      ctx.fill();
    }

    if (detailProgress > 0.1) {
      // 3 nav links assembling
      ctx.fillStyle = innerStroke;
      for (let i = 0; i < 3; i++) {
        const linkProgress = clamp01((detailProgress - i * 0.18) / 0.6);
        if (linkProgress > 0) {
          const lx = x + w * 0.36 + i * 24;
          drawWireRoundedRect(ctx, lx, barY + barH / 2 - 1.5, 16 * linkProgress, 3, 1.5);
          ctx.fill();
        }
      }
      // Header CTA pill
      const ctaW = 24 * detailProgress;
      ctx.strokeStyle = accentColor;
      drawWireRoundedRect(ctx, x + w - pad - 30, barY + barH / 2 - 6, ctaW, 12, 4);
      ctx.stroke();
    }
  } else if (slot.kind === 'hero') {
    const pad = 14;
    const leftW = (w - pad * 3) * 0.52;
    const rightX = x + pad * 2 + leftW;
    const rightW = w - pad * 3 - leftW;

    if (innerProgress > 0.05) {
      // Eyebrow + 2 headline lines assembling left
      ctx.fillStyle = accentColor;
      drawWireRoundedRect(ctx, x + pad, y + pad + 4, leftW * 0.42 * innerProgress, 3, 1.5);
      ctx.fill();

      ctx.fillStyle = innerStroke;
      drawWireRoundedRect(ctx, x + pad, y + pad + 15, leftW * 0.92 * innerProgress, 7, 3);
      ctx.fill();
      drawWireRoundedRect(ctx, x + pad, y + pad + 27, leftW * 0.72 * innerProgress, 7, 3);
      ctx.fill();

      // Right wireframe preview frame
      ctx.strokeStyle = violetStroke;
      ctx.lineWidth = 1;
      drawWireRoundedRect(
        ctx,
        rightX,
        y + pad,
        rightW * innerProgress,
        (h - pad * 2) * innerProgress,
        7
      );
      ctx.stroke();
    }

    if (detailProgress > 0.1) {
      // Mini CTA button under headline + inner card spark
      ctx.strokeStyle = accentColor;
      drawWireRoundedRect(ctx, x + pad, y + h - pad - 14, 42 * detailProgress, 12, 4);
      ctx.stroke();

      ctx.fillStyle = accentColor;
      drawWireRoundedRect(ctx, rightX + 8, y + pad + 9, (rightW - 16) * 0.5 * detailProgress, 4, 2);
      ctx.fill();
    }
  } else {
    // Wireframe Card Component
    const pad = 13;
    if (innerProgress > 0.05) {
      ctx.fillStyle = accentColor;
      drawWireRoundedRect(ctx, x + pad, y + pad, 14 * innerProgress, 14 * innerProgress, 4);
      ctx.fill();

      ctx.fillStyle = innerStroke;
      drawWireRoundedRect(ctx, x + pad + 22, y + pad + 3, (w - pad * 2 - 26) * 0.75 * innerProgress, 5, 2.5);
      ctx.fill();
    }
    if (detailProgress > 0.1) {
      ctx.fillStyle = innerStroke;
      drawWireRoundedRect(ctx, x + pad, y + pad + 26, (w - pad * 2) * 0.9 * detailProgress, 4, 2);
      ctx.fill();
      drawWireRoundedRect(ctx, x + pad, y + pad + 36, (w - pad * 2) * 0.65 * detailProgress, 4, 2);
      ctx.fill();
      ctx.strokeStyle = accentColor;
      drawWireRoundedRect(ctx, x + pad, y + h - pad - 13, 46 * detailProgress, 11, 4);
      ctx.stroke();
    }
  }

  ctx.restore();
}

export function InternalHeroBackdrop({
  theme,
  reducedMotion = false,
}: InternalHeroBackdropProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const beamOneRef = useRef<HTMLDivElement | null>(null);
  const beamTwoRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);

  const themeRef = useRef<Theme>(theme);
  const reducedRef = useRef<boolean>(reducedMotion);
  themeRef.current = theme;
  reducedRef.current = reducedMotion;

  // Kinetic GSAP diagonal prism light beams + rotating architectural vector ring
  useEffect(() => {
    const container = containerRef.current;
    if (!container || reducedMotion) return;

    const ctx = gsap.context(() => {
      if (beamOneRef.current) {
        gsap.fromTo(
          beamOneRef.current,
          { xPercent: -12, yPercent: -6, opacity: 0.72 },
          {
            xPercent: 14,
            yPercent: 8,
            opacity: 1,
            duration: 8.5,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
          }
        );
      }

      if (beamTwoRef.current) {
        gsap.fromTo(
          beamTwoRef.current,
          { xPercent: 10, yPercent: 6, opacity: 0.65 },
          {
            xPercent: -14,
            yPercent: -8,
            opacity: 0.95,
            duration: 10.5,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
          }
        );
      }

      if (ringRef.current) {
        gsap.to(ringRef.current, {
          rotation: 360,
          duration: 42,
          repeat: -1,
          ease: 'none',
        });
      }
    }, container);

    return () => ctx.revert();
  }, [reducedMotion]);

  // Architectural Grid + Travelling Light Pulses + Soft Self-Assembling UI Prototypes on Hover
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let pointerActive = false;
    let targetMouseX = 0.68;
    let targetMouseY = 0.44;
    let currentMouseX = 0.68;
    let currentMouseY = 0.44;

    const cellSize = 48;

    const pulses: GridPulse[] = [
      { axis: 'x', trackIndex: 3, progress: 0.1, speed: 0.0022, length: 165, isYellow: true },
      { axis: 'x', trackIndex: 7, progress: 0.62, speed: 0.0018, length: 205, isYellow: false },
      { axis: 'x', trackIndex: 11, progress: 0.35, speed: 0.0025, length: 145, isYellow: false },
      { axis: 'y', trackIndex: 5, progress: 0.25, speed: 0.0019, length: 155, isYellow: false },
      { axis: 'y', trackIndex: 12, progress: 0.78, speed: 0.0023, length: 175, isYellow: true },
      { axis: 'y', trackIndex: 19, progress: 0.42, speed: 0.0017, length: 190, isYellow: false },
    ];

    // Whisper-quiet UI prototypes distributed cleanly across the grid
    const prototypeSlots: PrototypeSlot[] = [
      { colRatio: 0.12, rowRatio: 0.22, colsSpan: 3, rowsSpan: 2, kind: 'button', assembly: 0 },
      { colRatio: 0.36, rowRatio: 0.14, colsSpan: 5, rowsSpan: 2, kind: 'header', assembly: 0 },
      { colRatio: 0.64, rowRatio: 0.22, colsSpan: 5, rowsSpan: 3, kind: 'hero', assembly: 0 },
      { colRatio: 0.22, rowRatio: 0.66, colsSpan: 4, rowsSpan: 2, kind: 'card', assembly: 0 },
      { colRatio: 0.56, rowRatio: 0.64, colsSpan: 3, rowsSpan: 2, kind: 'button', assembly: 0 },
      { colRatio: 0.78, rowRatio: 0.56, colsSpan: 4, rowsSpan: 2, kind: 'card', assembly: 0 },
    ];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const insideX = e.clientX >= rect.left && e.clientX <= rect.right;
      const insideY = e.clientY >= rect.top && e.clientY <= rect.bottom;
      pointerActive = insideX && insideY;

      if (pointerActive) {
        targetMouseX = (e.clientX - rect.left) / rect.width;
        targetMouseY = (e.clientY - rect.top) / rect.height;
      }
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    resize();

    const startTime = performance.now();
    let lastTime = startTime;

    const drawFrame = (now: number) => {
      const isDark = themeRef.current === 'dark';
      const isReduced = reducedRef.current;
      const dt = Math.min(0.05, (now - lastTime) * 0.001);
      lastTime = now;
      const t = isReduced ? 0 : (now - startTime) * 0.001;

      currentMouseX += (targetMouseX - currentMouseX) * 0.06;
      currentMouseY += (targetMouseY - currentMouseY) * 0.06;

      ctx.clearRect(0, 0, width, height);

      const driftX = isReduced ? 0 : (t * 7) % cellSize;
      const driftY = isReduced ? 0 : (t * 4) % cellSize;
      const parallaxX = (currentMouseX - 0.5) * -10;
      const parallaxY = (currentMouseY - 0.5) * -8;

      const offsetX = ((driftX + parallaxX) % cellSize + cellSize) % cellSize;
      const offsetY = ((driftY + parallaxY) % cellSize + cellSize) % cellSize;

      const mx = currentMouseX * width;
      const my = currentMouseY * height;

      // 1. Crisp Hairline Architectural Grid Lines
      ctx.lineWidth = 1;
      ctx.strokeStyle = isDark ? 'rgba(255, 255, 255, 0.04)' : 'rgba(102, 55, 133, 0.055)';

      ctx.beginPath();
      for (let x = offsetX; x <= width; x += cellSize) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
      }
      for (let y = offsetY; y <= height; y += cellSize) {
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
      }
      ctx.stroke();

      // 2. Soft Grid Crosshairs (+) Near Cursor
      const spotlightRadius = 210;
      for (let x = offsetX; x <= width; x += cellSize) {
        for (let y = offsetY; y <= height; y += cellSize) {
          const dx = x - mx;
          const dy = y - my;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const proximity = Math.max(0, 1 - dist / spotlightRadius);

          if (proximity > 0.06) {
            const size = 2.8 + proximity * 3;
            const alpha = proximity * (isDark ? 0.5 : 0.36);
            ctx.strokeStyle =
              proximity > 0.58
                ? isDark
                  ? `rgba(255, 236, 102, ${alpha})`
                  : `rgba(102, 55, 133, ${alpha})`
                : isDark
                  ? `rgba(134, 82, 168, ${alpha})`
                  : `rgba(102, 55, 133, ${alpha * 0.7})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(x - size, y);
            ctx.lineTo(x + size, y);
            ctx.moveTo(x, y - size);
            ctx.lineTo(x, y + size);
            ctx.stroke();
          }
        }
      }

      // 3. Soft Self-Assembling Wireframe UI Prototypes Near Hover
      if (!isReduced) {
        const cols = Math.max(4, Math.floor(width / cellSize));
        const rows = Math.max(4, Math.floor(height / cellSize));
        const triggerRadius = Math.min(340, Math.max(240, width * 0.28));

        for (const slot of prototypeSlots) {
          const col = Math.max(0, Math.round(slot.colRatio * cols));
          const row = Math.max(0, Math.round(slot.rowRatio * rows));
          const sx = offsetX + col * cellSize;
          const sy = offsetY + row * cellSize;
          const sw = slot.colsSpan * cellSize;
          const sh = slot.rowsSpan * cellSize;

          const cx = sx + sw / 2;
          const cy = sy + sh / 2;
          const dx = cx - mx;
          const dy = cy - my;
          const dist = Math.sqrt(dx * dx + dy * dy);

          const isNearCursor = pointerActive && dist < triggerRadius;
          if (isNearCursor) {
            // Assemble slowly and smoothly (~1.1s full build)
            slot.assembly = Math.min(1, slot.assembly + dt * 0.88);
          } else {
            // Dissolve gently (~1.5s) when pointer moves away
            slot.assembly = Math.max(0, slot.assembly - dt * 0.65);
          }

          drawAssemblingPrototype(ctx, slot, sx, sy, sw, sh, isDark);
        }
      }

      // 4. Travelling Kinetic Light Pulses Along Grid Axes
      const cols = Math.max(1, Math.floor(width / cellSize));
      const rows = Math.max(1, Math.floor(height / cellSize));

      for (const pulse of pulses) {
        if (!isReduced) {
          pulse.progress += pulse.speed;
          if (pulse.progress > 1.25) {
            pulse.progress = -0.25;
            pulse.trackIndex =
              pulse.axis === 'x'
                ? (pulse.trackIndex + 3) % Math.max(2, rows)
                : (pulse.trackIndex + 5) % Math.max(2, cols);
          }
        }

        if (pulse.axis === 'x') {
          const y = offsetY + (pulse.trackIndex % Math.max(1, rows)) * cellSize;
          const headX = pulse.progress * (width + pulse.length) - pulse.length * 0.5;
          const tailX = headX - pulse.length;
          const grad = ctx.createLinearGradient(tailX, y, headX, y);

          if (pulse.isYellow) {
            grad.addColorStop(0, 'rgba(255, 236, 102, 0)');
            grad.addColorStop(
              0.7,
              isDark ? 'rgba(255, 236, 102, 0.28)' : 'rgba(102, 55, 133, 0.18)'
            );
            grad.addColorStop(
              1,
              isDark ? 'rgba(255, 236, 102, 0.65)' : 'rgba(102, 55, 133, 0.38)'
            );
          } else {
            grad.addColorStop(0, 'rgba(134, 82, 168, 0)');
            grad.addColorStop(
              0.7,
              isDark ? 'rgba(134, 82, 168, 0.36)' : 'rgba(102, 55, 133, 0.14)'
            );
            grad.addColorStop(
              1,
              isDark ? 'rgba(186, 140, 218, 0.68)' : 'rgba(102, 55, 133, 0.3)'
            );
          }

          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(tailX, y);
          ctx.lineTo(headX, y);
          ctx.stroke();

          ctx.fillStyle = pulse.isYellow
            ? isDark
              ? 'rgba(255, 236, 102, 0.78)'
              : 'rgba(102, 55, 133, 0.48)'
            : isDark
              ? 'rgba(196, 152, 226, 0.78)'
              : 'rgba(102, 55, 133, 0.4)';
          ctx.beginPath();
          ctx.arc(headX, y, 1.7, 0, Math.PI * 2);
          ctx.fill();
        } else {
          const x = offsetX + (pulse.trackIndex % Math.max(1, cols)) * cellSize;
          const headY = pulse.progress * (height + pulse.length) - pulse.length * 0.5;
          const tailY = headY - pulse.length;
          const grad = ctx.createLinearGradient(x, tailY, x, headY);

          if (pulse.isYellow) {
            grad.addColorStop(0, 'rgba(255, 236, 102, 0)');
            grad.addColorStop(
              1,
              isDark ? 'rgba(255, 236, 102, 0.58)' : 'rgba(102, 55, 133, 0.36)'
            );
          } else {
            grad.addColorStop(0, 'rgba(134, 82, 168, 0)');
            grad.addColorStop(
              1,
              isDark ? 'rgba(166, 118, 200, 0.62)' : 'rgba(102, 55, 133, 0.28)'
            );
          }

          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(x, tailY);
          ctx.lineTo(x, headY);
          ctx.stroke();

          ctx.fillStyle = pulse.isYellow
            ? isDark
              ? 'rgba(255, 236, 102, 0.72)'
              : 'rgba(102, 55, 133, 0.44)'
            : isDark
              ? 'rgba(196, 152, 226, 0.72)'
              : 'rgba(102, 55, 133, 0.36)';
          ctx.beginPath();
          ctx.arc(x, headY, 1.7, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (!isReduced) {
        rafId = requestAnimationFrame(drawFrame);
      }
    };

    rafId = requestAnimationFrame(drawFrame);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
    };
  }, [theme, reducedMotion]);

  const isDark = theme === 'dark';

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Diagonal Kinetic Studio Prism Light Beam 1 */}
      <div
        ref={beamOneRef}
        className="absolute -top-36 right-[-10%] h-[520px] w-[720px] -rotate-12 rounded-full blur-3xl will-change-transform"
        style={{
          background: isDark
            ? 'linear-gradient(125deg, rgba(134, 82, 168, 0.30) 0%, rgba(102, 55, 133, 0.12) 48%, transparent 78%)'
            : 'linear-gradient(125deg, rgba(102, 55, 133, 0.12) 0%, rgba(134, 82, 168, 0.05) 50%, transparent 78%)',
        }}
      />

      {/* Diagonal Kinetic Studio Prism Light Beam 2 (warm accent edge) */}
      <div
        ref={beamTwoRef}
        className="absolute -bottom-32 left-[-8%] h-[420px] w-[620px] rotate-12 rounded-full blur-3xl will-change-transform"
        style={{
          background: isDark
            ? 'linear-gradient(45deg, rgba(102, 55, 133, 0.20) 0%, rgba(255, 236, 102, 0.07) 55%, transparent 80%)'
            : 'linear-gradient(45deg, rgba(102, 55, 133, 0.06) 0%, rgba(255, 236, 102, 0.12) 55%, transparent 80%)',
        }}
      />

      {/* Subtle Rotating Concentric Design-System Orbit Ring behind right showcase */}
      <div
        ref={ringRef}
        className="hidden lg:block absolute top-1/2 right-[8%] -translate-y-1/2 h-[540px] w-[540px] rounded-full will-change-transform"
        style={{
          border: isDark
            ? '1px dashed rgba(134, 82, 168, 0.20)'
            : '1px dashed rgba(102, 55, 133, 0.12)',
        }}
      >
        <span
          className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full"
          style={{ backgroundColor: isDark ? '#FFEC66' : '#663785', opacity: 0.65 }}
        />
        <span
          className="absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full"
          style={{ backgroundColor: isDark ? '#8652A8' : '#663785', opacity: 0.55 }}
        />
      </div>

      {/* Architectural Grid + Soft Self-Assembling Prototypes + Light Rays Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

      {/* Seamless vignette dissolve into page background below */}
      <div
        className="absolute inset-x-0 bottom-0 h-28"
        style={{
          background: 'linear-gradient(to bottom, transparent 0%, var(--bg) 100%)',
        }}
      />
    </div>
  );
}
