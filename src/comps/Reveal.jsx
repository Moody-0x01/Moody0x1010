import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * GPU-composited scroll fade-in reveal (opacity + transform only, no blur repaints).
 */
export default function Reveal({
  children,
  className = '',
  delay = 0,
  duration = 0.55,
  y = 20,
  once = true,
  start = 'top 90%',
}) {
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        node,
        {
          autoAlpha: 0,
          y,
        },
        {
          autoAlpha: 1,
          y: 0,
          duration,
          delay: delay / 1000,
          ease: 'power2.out',
          clearProps: 'transform,opacity,visibility',
          scrollTrigger: {
            trigger: node,
            start,
            once,
            fastScrollEnd: true,
          },
        }
      );
    }, ref);

    return () => ctx.revert();
  }, [delay, duration, once, start, y]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
