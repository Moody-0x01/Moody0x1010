import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Reveal({
  children,
  className = '',
  delay = 0,
  duration = 0.85,
  y = 32,
  blur = 6,
  scale = 0.985,
  once = true,
  start = 'top 88%',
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
          scale,
          filter: blur ? `blur(${blur}px)` : 'none',
        },
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          filter: 'blur(0px)',
          duration,
          delay: delay / 1000,
          ease: 'power3.out',
          clearProps: 'filter,transform',
          scrollTrigger: {
            trigger: node,
            start,
            once,
            toggleActions: once ? 'play none none none' : 'play none none reverse',
          },
        }
      );
    }, ref);

    return () => ctx.revert();
  }, [blur, delay, duration, once, scale, start, y]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
