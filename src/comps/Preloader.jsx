import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import logo from '../assets/Logo.svg';

const SAFETY_TIMEOUT_MS = 4500;
const MIN_DISPLAY_MS = 450;

export default function Preloader() {
  const overlayRef = useRef(null);
  const logoRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const startTime = performance.now();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    let finished = false;
    let rafId = null;
    let safetyTimer = null;

    // Gather all image URLs present in the DOM (explicitly ignoring audio)
    const imgs = Array.from(document.querySelectorAll('img'));
    const totalTasks = Math.max(1, imgs.length + 1); // +1 for document.fonts
    let completed = 0;
    let targetProgress = 0;
    let displayedProgress = 0;

    const markOneDone = () => {
      completed += 1;
      targetProgress = Math.min(100, Math.round((completed / totalTasks) * 100));
    };

    const exitPreloader = () => {
      if (finished) return;
      finished = true;
      targetProgress = 100;
      setProgress(100);

      const elapsed = performance.now() - startTime;
      const wait = Math.max(0, MIN_DISPLAY_MS - elapsed);

      window.setTimeout(() => {
        const overlay = overlayRef.current;
        const logoEl = logoRef.current;

        if (!overlay) {
          document.body.style.overflow = prevOverflow;
          setDone(true);
          return;
        }

        const tl = gsap.timeline({
          onComplete: () => {
            document.body.style.overflow = prevOverflow;
            setDone(true);
          },
        });

        if (logoEl) {
          tl.to(logoEl, {
            scale: 1.08,
            autoAlpha: 0,
            duration: 0.35,
            ease: 'power2.in',
          });
        }

        tl.to(
          overlay,
          {
            autoAlpha: 0,
            duration: 0.45,
            ease: 'power2.out',
          },
          '-=0.15'
        );
      }, wait);
    };

    // Smoothly animate displayed percentage toward targetProgress
    const tick = () => {
      if (displayedProgress < targetProgress) {
        displayedProgress = Math.min(
          targetProgress,
          displayedProgress + Math.max(1, (targetProgress - displayedProgress) * 0.22)
        );
        setProgress(Math.round(displayedProgress));
      }

      if (!finished) {
        rafId = requestAnimationFrame(tick);
      }
    };
    rafId = requestAnimationFrame(tick);

    // Track fonts
    const fontsPromise =
      document.fonts && document.fonts.ready
        ? document.fonts.ready.then(markOneDone).catch(markOneDone)
        : Promise.resolve().then(markOneDone);

    // Track images (preload off-screen ones without waiting for audio)
    const imgPromises = imgs.map(
      (img) =>
        new Promise((resolve) => {
          if (img.complete && img.naturalWidth > 0) {
            markOneDone();
            resolve();
            return;
          }

          const settle = () => {
            markOneDone();
            resolve();
          };

          // Ensure image actually begins loading even if marked lazy
          if (img.loading === 'lazy' && img.src) {
            const loader = new Image();
            loader.onload = settle;
            loader.onerror = settle;
            loader.src = img.src;
            return;
          }

          img.addEventListener('load', settle, { once: true });
          img.addEventListener('error', settle, { once: true });
        })
    );

    // Safety cap so slow external hosts never trap the visitor
    safetyTimer = window.setTimeout(exitPreloader, SAFETY_TIMEOUT_MS);

    Promise.all([fontsPromise, ...imgPromises]).then(() => {
      window.clearTimeout(safetyTimer);
      exitPreloader();
    });

    return () => {
      window.clearTimeout(safetyTimer);
      if (rafId) cancelAnimationFrame(rafId);
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  if (done) return null;

  return (
    <div
      ref={overlayRef}
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
      className="preloader-overlay fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0a0a0a] select-none"
    >
      <div ref={logoRef} className="flex flex-col items-center gap-8">
        {/* Centered Large Logo */}
        <img
          src={logo}
          alt="Logo"
          className="w-28 h-28 sm:w-36 sm:h-36 object-contain preloader-logo drop-shadow-[0_10px_36px_rgba(222,41,0,0.32)]"
        />

        {/* Larger Progress Bar */}
        <div className="w-60 sm:w-72 flex flex-col items-center gap-3">
          <div className="w-full h-1 rounded-full bg-neutral-800/80 overflow-hidden">
            <div
              className="h-full rounded-full bg-white transition-[width] duration-150 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
          <span className="text-xs sm:text-sm font-medium tracking-[0.28em] text-neutral-400 tabular-nums">
            {String(progress).padStart(3, '0')}%
          </span>
        </div>
      </div>
    </div>
  );
}
