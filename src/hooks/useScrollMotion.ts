import { useEffect, useRef, useState } from 'react';
import { easeOutCubic, formatCountValue, parseStatValue } from '../utils/weboinLogic';

export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const onChange = (event: MediaQueryListEvent) => setReduced(event.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return reduced;
}

export function useInViewReveal<T extends HTMLElement = HTMLDivElement>(
  options: { threshold?: number; rootMargin?: string } = {}
) {
  const { threshold = 0.16, rootMargin = '0px 0px -40px 0px' } = options;
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion) {
      setInView(true);
      return;
    }
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold, rootMargin }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, rootMargin, reducedMotion]);

  return { ref, inView };
}

export function useCountUp(rawValue: string, active: boolean, durationMs = 1400): string {
  const reducedMotion = usePrefersReducedMotion();
  const { target, suffix } = parseStatValue(rawValue);
  const [displayValue, setDisplayValue] = useState<string>(() =>
    reducedMotion ? rawValue : formatCountValue(0, suffix)
  );

  useEffect(() => {
    if (reducedMotion) {
      setDisplayValue(rawValue);
      return;
    }
    if (!active) {
      setDisplayValue(formatCountValue(0, suffix));
      return;
    }

    let rafId = 0;
    const start = performance.now();

    const step = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(1, elapsed / durationMs);
      const eased = easeOutCubic(progress);
      const current = target * eased;
      setDisplayValue(formatCountValue(progress >= 1 ? target : current, suffix));
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [active, durationMs, rawValue, reducedMotion, suffix, target]);

  return displayValue;
}
