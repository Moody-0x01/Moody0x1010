import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function isDesktopFinePointer() {
  if (typeof window === 'undefined') return false;
  const hasFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const isWide = window.innerWidth >= 1024;
  return hasFinePointer && isWide;
}

export default function SmoothScroll({ children }) {
  const progressRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) return;

    const enableLenis = isDesktopFinePointer();
    let lenis = null;
    let updateLenis = null;

    if (enableLenis) {
      lenis = new Lenis({
        lerp: 0.12,
        smoothWheel: true,
        syncTouch: false,
        wheelMultiplier: 1.0,
      });

      lenis.on('scroll', ScrollTrigger.update);

      updateLenis = (time) => {
        lenis.raf(time * 1000);
      };

      gsap.ticker.add(updateLenis);
      gsap.ticker.lagSmoothing(0);
    }

    // Lightweight GPU-composited scroll progress bar (transform only)
    const progressTween = progressRef.current
      ? gsap.to(progressRef.current, {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: document.documentElement,
            start: 'top top',
            end: 'bottom bottom',
            scrub: true,
          },
        })
      : null;

    // Smooth anchor navigation (Lenis on desktop, native smooth on mobile)
    const handleAnchorClick = (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;

      const hash = link.getAttribute('href');
      if (!hash) return;

      if (hash === '#') {
        e.preventDefault();
        if (lenis) {
          lenis.scrollTo(0, { duration: 0.9, easing: (t) => 1 - Math.pow(1 - t, 3) });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        return;
      }

      const target = document.querySelector(hash);
      if (!target) return;

      e.preventDefault();
      if (lenis) {
        lenis.scrollTo(target, {
          offset: -64,
          duration: 0.95,
          easing: (t) => 1 - Math.pow(1 - t, 3),
        });
      } else {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };

    document.addEventListener('click', handleAnchorClick);

    const refreshTimer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 250);

    return () => {
      window.clearTimeout(refreshTimer);
      document.removeEventListener('click', handleAnchorClick);
      progressTween?.kill();
      if (updateLenis) gsap.ticker.remove(updateLenis);
      lenis?.destroy();
    };
  }, []);

  return (
    <>
      <div
        ref={progressRef}
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 z-[60] h-[2px] origin-left scale-x-0 bg-gradient-to-r from-neutral-500 via-white to-neutral-400 pointer-events-none"
      />
      {children}
    </>
  );
}
