import { useCallback, useEffect, useState } from 'react';
import type { MouseEvent as ReactMouseEvent } from 'react';

export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  return reduced;
}

export function useScrollProgress(): number {
  const [ratio, setRatio] = useState(0);

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const next = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      setRatio(next);
      rafId = 0;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return ratio;
}

export function useParallaxLayers(enabled: boolean): void {
  useEffect(() => {
    if (!enabled) return;

    const layers = Array.from(
      document.querySelectorAll<HTMLElement>('.parallax-layer[data-parallax-speed]')
    );
    if (layers.length === 0) return;

    let ticking = false;

    const updateParallax = () => {
      const viewportCenter = window.innerHeight * 0.5;
      for (const layer of layers) {
        const speed = parseFloat(layer.getAttribute('data-parallax-speed') || '0');
        const rect = layer.getBoundingClientRect();
        const layerCenter = rect.top + rect.height * 0.5;
        const offset = Math.max(-42, Math.min(42, (viewportCenter - layerCenter) * speed));
        layer.style.transform = `translate3d(0, ${offset.toFixed(2)}px, 0)`;
      }
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateParallax);
      }
    };

    updateParallax();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      for (const layer of layers) {
        layer.style.transform = '';
      }
    };
  }, [enabled]);
}

export function useMagneticHandlers(strengthX = 8, strengthY = 6) {
  const onMouseMove = useCallback(
    (e: ReactMouseEvent<HTMLElement>) => {
      if (
        typeof window !== 'undefined' &&
        (window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
          window.matchMedia('(pointer: coarse)').matches)
      ) {
        return;
      }
      const el = e.currentTarget;
      const rect = el.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const relX = (e.clientX - rect.left) / rect.width - 0.5;
      const relY = (e.clientY - rect.top) / rect.height - 0.5;
      const moveX = (relX * strengthX).toFixed(2);
      const moveY = (relY * strengthY).toFixed(2);
      el.style.transform = `translate3d(${moveX}px, ${moveY}px, 0)`;
    },
    [strengthX, strengthY]
  );

  const onMouseLeave = useCallback((e: ReactMouseEvent<HTMLElement>) => {
    e.currentTarget.style.transform = 'translate3d(0, 0, 0)';
  }, []);

  return { onMouseMove, onMouseLeave };
}

export function useClipboardCopy(timeoutMs = 1600) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const copy = useCallback(
    async (key: string, value: string) => {
      try {
        if (navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(value);
        } else {
          const area = document.createElement('textarea');
          area.value = value;
          area.style.position = 'fixed';
          area.style.opacity = '0';
          document.body.appendChild(area);
          area.select();
          document.execCommand('copy');
          document.body.removeChild(area);
        }
      } catch {
        // Ignore clipboard errors in restricted iframes
      }
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((current) => (current === key ? null : current));
      }, timeoutMs);
    },
    [timeoutMs]
  );

  return { copiedKey, copy };
}
