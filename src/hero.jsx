import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './css/Hero.css';
import Orb from './comps/orb.jsx';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const sectionRef = useRef(null);
  const orbRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) return;

    const isDesktop =
      window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
      window.innerWidth >= 1024;

    const ctx = gsap.context(() => {
      // Fast, GPU-composited entrance (opacity + transform only, no blur)
      gsap.from('.hero-stagger', {
        y: 20,
        autoAlpha: 0,
        duration: 0.6,
        stagger: 0.06,
        ease: 'power2.out',
        clearProps: 'transform,opacity,visibility',
      });

      if (orbRef.current) {
        gsap.from(orbRef.current, {
          scale: 0.92,
          autoAlpha: 0,
          duration: 0.85,
          ease: 'power2.out',
          clearProps: 'transform,opacity,visibility',
        });
      }

      // Only run scroll-scrubbed parallax on desktop fine-pointer devices
      if (isDesktop && orbRef.current) {
        gsap.to(orbRef.current, {
          y: 72,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-[calc(100vh-4rem)] flex flex-col items-center justify-center bg-[#0a0a0a] text-neutral-100 px-6 overflow-hidden"
    >
      {/* Background Subtle Grid Pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-60 pointer-events-none" />

      {/* Perfectly Centered Orb Wrapper */}
      <div
        ref={orbRef}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-0 w-full max-w-[700px] aspect-square flex items-center justify-center pointer-events-none"
      >
        <Orb
          hoverIntensity={1.39}
          rotateOnHover={false}
          hue={80}
          forceHoverState={false}
          // backgroundColor="#ca0000ff"
          height={700}
        />
      </div>

      {/* Radial Glow Highlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] hero-glow pointer-events-none" />

      <div
        ref={contentRef}
        className="relative z-10 max-w-4xl mx-auto text-center flex flex-col items-center"
      >
        {/* Status / Availability Badge */}
        <div className="hero-stagger inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-neutral-900/90 border border-neutral-800 text-[11px] font-mono font-medium text-neutral-300 mb-8 backdrop-blur-md shadow-inner">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          Available for new opportunities
        </div>

        {/* Main Headline */}
        <h1 className="hero-stagger text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white mb-6 leading-[1.1]">
          Backend Developer <br className="hidden sm:inline" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-neutral-200 via-neutral-400 to-neutral-600">
            & Systems Engineer
          </span>
        </h1>

        {/* Short Subtitle */}
        <p className="hero-stagger text-sm sm:text-base md:text-lg text-neutral-400 max-w-2xl font-normal leading-relaxed mb-10">
          Building high-performance backend systems, socket-driven architectures, and fast web applications using{' '}
          <span className="text-neutral-200 font-mono text-xs sm:text-sm px-1.5 py-0.5 rounded bg-neutral-900 border border-neutral-800">
            C++
          </span>
          ,{' '}
          <span className="text-neutral-200 font-mono text-xs sm:text-sm px-1.5 py-0.5 rounded bg-neutral-900 border border-neutral-800">
            Rust
          </span>
          , and{' '}
          <span className="text-neutral-200 font-mono text-xs sm:text-sm px-1.5 py-0.5 rounded bg-neutral-900 border border-neutral-800">
            Python
          </span>
          .
        </p>

        {/* Action Buttons */}
        <div className="hero-stagger flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
          <a
            href="#projects"
            className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-white text-black font-semibold text-xs tracking-wider uppercase hover:bg-neutral-200 active:scale-[0.98] transition-all duration-200 text-center shadow-lg shadow-white/5"
          >
            Explore Projects
          </a>
          <a
            href="#contact"
            className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-neutral-900/80 text-neutral-300 font-semibold text-xs tracking-wider uppercase border border-neutral-800 hover:text-white hover:bg-neutral-800 hover:border-neutral-700 active:scale-[0.98] transition-all duration-200 text-center backdrop-blur-sm"
          >
            Get in Touch
          </a>
        </div>

        {/* Tech Stack Indicator */}
        <div className="hero-stagger mt-16 pt-8 border-t border-neutral-900/80 flex flex-wrap items-center justify-center gap-6 text-[11px] font-mono text-neutral-500 uppercase tracking-widest">
          <span>Linux</span>
          <span>•</span>
          <span>Webservers & Daemons</span>
          <span>•</span>
          <span>FL Studio // Audio</span>
        </div>
      </div>
    </section>
  );
}
