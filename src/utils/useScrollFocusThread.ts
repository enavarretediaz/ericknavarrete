import { useEffect, useRef, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function clamp01(value: number) {
  return Math.max(0, Math.min(1, value));
}

function smoothstep(t: number) {
  const c = clamp01(t);
  return c * c * (3 - 2 * c);
}

interface UseScrollFocusThreadOptions {
  rootRef: RefObject<HTMLDivElement | null>;
  threadFillRef: RefObject<HTMLDivElement | null>;
  reducedMotion: boolean;
  onProgress?: (progress: number) => void;
  selector?: string;
}

/**
 * Animates elements smoothly into focus as they enter the center of the viewport
 * and fades them cleanly away before reaching the top header edge so attention
 * stays anchored on the active central focal area.
 */
export function useScrollFocusThread({
  rootRef,
  threadFillRef,
  reducedMotion,
  onProgress,
  selector = '.story-reveal',
}: UseScrollFocusThreadOptions) {
  const onProgressRef = useRef(onProgress);
  onProgressRef.current = onProgress;

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const nodes = gsap.utils.toArray<HTMLElement>(selector, root);

    if (reducedMotion) {
      nodes.forEach((node) => {
        gsap.set(node, { opacity: 1, y: 0, scale: 1, clearProps: 'transform' });
      });
    }

    const updateNodesFocus = () => {
      if (reducedMotion) return;

      const vh = window.innerHeight || 800;
      const enterStart = vh * 0.96;
      const enterRange = Math.max(120, vh * 0.25);
      const exitEnd = Math.max(68, vh * 0.1);
      const exitRange = Math.max(120, vh * 0.24);

      nodes.forEach((node) => {
        const rect = node.getBoundingClientRect();
        const prevY = Number(gsap.getProperty(node, 'y')) || 0;
        const baseTop = rect.top - prevY;
        const baseBottom = rect.bottom - prevY;

        // Bottom entrance: fades and rises into place toward center
        const enterRaw = clamp01((enterStart - baseTop) / enterRange);
        const enter = smoothstep(enterRaw);

        // Top exit: fades out smoothly before hitting top edge / floating bar
        const exitRaw = clamp01((baseBottom - exitEnd) / exitRange);
        // Protect elements still resting cleanly below the header on initial load
        const topGuard = clamp01((baseTop - 64) / 64);
        const exit = smoothstep(Math.max(exitRaw, topGuard));

        const visibility = enter * exit;
        const yOffset = (1 - enter) * 24 - (1 - exit) * 22;
        const scaleVal = 0.965 + 0.035 * visibility;

        gsap.set(node, {
          opacity: visibility,
          y: yOffset,
          scale: scaleVal,
        });
      });
    };

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: root,
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
        onUpdate: (self) => {
          const p = Math.max(0.03, Math.min(1, self.progress));
          onProgressRef.current?.(p);
          if (threadFillRef.current) {
            gsap.set(threadFillRef.current, { scaleY: p });
          }
          updateNodesFocus();
        },
      });
    }, root);

    updateNodesFocus();
    const rafId = window.requestAnimationFrame(updateNodesFocus);

    const handleViewportChange = () => {
      updateNodesFocus();
    };

    window.addEventListener('scroll', handleViewportChange, { passive: true });
    window.addEventListener('resize', handleViewportChange);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleViewportChange);
      window.removeEventListener('resize', handleViewportChange);
      ctx.revert();
    };
  }, [rootRef, threadFillRef, reducedMotion, selector]);
}

/**
 * Global site-wide scroll-focus effect for `[data-scroll-focus]` elements.
 * Supports `data-scroll-focus="full"` (bottom reveal + top-edge fade-out)
 * and `data-scroll-focus="exit-only"` (top-edge fade-out without interfering
 * with custom GSAP entrance animations inside the container).
 */
export function useSiteScrollFocus(routeKey: string, reducedMotion: boolean, disabled = false) {
  useEffect(() => {
    const nodes = gsap.utils.toArray<HTMLElement>('[data-scroll-focus]');
    if (nodes.length === 0) return;

    if (reducedMotion || disabled) {
      nodes.forEach((node) => {
        gsap.set(node, { clearProps: 'opacity,transform' });
      });
      return;
    }

    const updateSiteFocus = () => {
      const vh = window.innerHeight || 800;
      const enterStart = vh * 0.96;
      const enterRange = Math.max(110, vh * 0.22);
      const exitEnd = Math.max(72, vh * 0.095);
      const exitRange = Math.max(120, vh * 0.21);

      nodes.forEach((node) => {
        const mode = node.getAttribute('data-scroll-focus');
        const exitOnly = mode === 'exit-only';

        const rect = node.getBoundingClientRect();
        const prevY = Number(gsap.getProperty(node, 'y')) || 0;
        const baseTop = rect.top - prevY;
        const baseBottom = rect.bottom - prevY;

        const enter = exitOnly ? 1 : smoothstep(clamp01((enterStart - baseTop) / enterRange));

        const exitRaw = clamp01((baseBottom - exitEnd) / exitRange);
        // Protect elements resting cleanly below the 64px header on initial view
        const topGuard = clamp01((baseTop - 72) / 68);
        const exit = smoothstep(Math.max(exitRaw, topGuard));

        const visibility = enter * exit;
        const yOffset = (1 - enter) * 20 - (1 - exit) * 18;
        const scaleVal = 0.975 + 0.025 * visibility;

        gsap.set(node, {
          opacity: visibility,
          y: yOffset,
          scale: scaleVal,
        });
      });
    };

    const st = ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: updateSiteFocus,
    });

    updateSiteFocus();
    const raf1 = window.requestAnimationFrame(updateSiteFocus);
    const timer = window.setTimeout(updateSiteFocus, 140);

    window.addEventListener('scroll', updateSiteFocus, { passive: true });
    window.addEventListener('resize', updateSiteFocus);

    return () => {
      window.cancelAnimationFrame(raf1);
      window.clearTimeout(timer);
      window.removeEventListener('scroll', updateSiteFocus);
      window.removeEventListener('resize', updateSiteFocus);
      st.kill();
      nodes.forEach((node) => {
        gsap.set(node, { clearProps: 'opacity,transform' });
      });
    };
  }, [routeKey, reducedMotion, disabled]);
}
