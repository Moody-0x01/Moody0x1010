import React, { useEffect, useState, useCallback, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './css/Projects.css';
import Reveal from './comps/Reveal.jsx';

gsap.registerPlugin(ScrollTrigger);

import sk0 from './assets/sk0.png';
import sk1 from './assets/sk1.png';
import sk2 from './assets/sk2.png';
import sk3 from './assets/sk3.png';
import sk4 from './assets/sk4.webp';

import sr1 from './assets/serums/serum4641.jpg';
import sr2 from './assets/serums/serum4844.jpg';
import sr3 from './assets/serums/serum4909.jpg';
import sr4 from './assets/serums/serum4940.jpg';
import sr5 from './assets/serums/serum5035.jpg';

const projectsData = [
  {
    id: 'skilio',
    title: 'Skilio',
    category: 'Full-Stack',
    tagline: 'Freelancer Marketplace Platform',
    description:
      'Production-grade full-stack web application connecting clients with independent talent. Supports complete hiring workflows—from project posting and talent discovery to proposal handling and real-time communication—built for scalability, security, and reliability.',
    link: 'https://skilio.works/',
    linkLabel: 'Live Site',
    technologies: ['React 19', 'FastAPI', 'Python', 'Redis', 'SQLAlchemy', 'Tailwind', 'Docker'],
    images: [sk0, sk1, sk2, sk3, sk4],
    featured: true,
  },
  {
    id: 'serum',
    title: 'Serum',
    category: 'Full-Stack',
    tagline: 'Cloud File & Folder Sharing',
    description:
      'Simple, fast cloud file and folder sharing platform featuring directory uploads, inline media previews, and secure expiring share links.',
    link: 'https://serumlol.live/',
    linkLabel: 'Live Site',
    technologies: ['React', 'TypeScript', 'FastAPI', 'PostgreSQL', 'SQLModel'],
    images: [sr1, sr2, sr3, sr4, sr5],
  },
  {
    id: 'webserv',
    title: 'Webserv',
    category: 'Systems',
    tagline: 'Custom HTTP/1.1 Server in C++',
    description:
      'Lightweight HTTP web server built from scratch in C++98 to handle concurrent client requests and serve static and dynamic content. Focused on core networking, protocol parsing, socket architecture, and low-level reliability.',
    link: 'https://github.com/Moody-0x01/webserv',
    linkLabel: 'Source',
    technologies: ['C++98', 'Socket API', 'HTTP'],
    images: ['https://github.com/Moody-0x01/webserv/blob/master/img/img1.png?raw=true'],
  },
  {
    id: 'clippy-hook',
    title: 'Clippy Hook',
    category: 'Tools',
    tagline: 'Clipboard Media Daemon',
    description:
      'Lightweight Linux system daemon that watches your clipboard and automatically downloads YouTube videos, SoundCloud tracks, torrents, and direct media files via configurable backends like yt-dlp, wget, and transmission-cli.',
    link: 'https://github.com/Moody-0x01/clippy_hook',
    linkLabel: 'Source',
    technologies: ['Rust', 'Python', 'FastAPI', 'JavaScript', 'CSS'],
    images: ['https://github.com/Moody-0x01/clippy_hook/raw/main/img/app.png'],
  },
  {
    id: 'blade',
    title: 'Blade',
    category: 'Systems',
    tagline: 'Terminal-Based Text Editor',
    description:
      'Keyboard-driven terminal text editor built in C with ncurses. Explores low-level TUI rendering, responsive input handling, and efficient text buffer management with a minimal command-line workflow.',
    link: 'https://github.com/Moody-0x01/Blade',
    linkLabel: 'Source',
    technologies: ['C', 'ncurses', 'Linux'],
    images: [
      'https://github.com/Moody-0x01/Blade/blob/main/img/V0.png?raw=true',
      'https://github.com/Moody-0x01/Blade/blob/main/img/V1.png?raw=true',
      'https://github.com/Moody-0x01/Blade/blob/main/img/V2.png?raw=true',
      'https://github.com/Moody-0x01/Blade/blob/main/img/kitty.png?raw=true',
      'https://github.com/Moody-0x01/Blade/blob/main/img/fb.png?raw=true',
      'https://github.com/Moody-0x01/Blade/blob/main/img/music.png?raw=true',
    ],
  },
  {
    id: 'dusk',
    title: 'Dusk',
    category: 'Tools',
    tagline: 'Wallpaper API & Docs',
    description:
      'Python-based API that fetches wallpaper images from Wallhaven and exposes them through clean, consumable endpoints for frontend apps and automation scripts, paired with an HTML interface and docs layer.',
    link: 'https://github.com/Moody-0x01/Dusk',
    linkLabel: 'Source',
    technologies: ['FastAPI', 'Python', 'JavaScript', 'HTML', 'CSS'],
    images: ['https://github.com/Moody-0x01/Dusk/blob/master/img/img.png?raw=true'],
  },
];

const categories = ['All', 'Full-Stack', 'Systems', 'Tools'];

function handleCardMouseMove(e) {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
}

function ProjectCard({ project, index, isFeatured = false, onOpenLightbox }) {
  const [activeSlide, setActiveSlide] = useState(0);
  const images = project.images || [];
  const hasMultiple = images.length > 1;
  const formattedIndex = String(index + 1).padStart(2, '0');
  const isLive = project.linkLabel === 'Live Site';

  const prevSlide = (e) => {
    e.stopPropagation();
    setActiveSlide((prev) => (prev - 1 + images.length) % images.length);
  };

  const nextSlide = (e) => {
    e.stopPropagation();
    setActiveSlide((prev) => (prev + 1) % images.length);
  };

  const handleStageClick = () => {
    if (images.length > 0) {
      onOpenLightbox(project, activeSlide);
    }
  };

  const galleryStage = images.length > 0 && (
    <div className="space-y-3">
      <div
        onClick={handleStageClick}
        className={`relative overflow-hidden rounded-xl bg-neutral-950 border border-neutral-800/80 aspect-video cursor-zoom-in group/stage`}
      >
        {images.map((imgUrl, imgIdx) => (
          <img
            key={imgUrl}
            src={imgUrl}
            alt={`${project.title} screenshot ${imgIdx + 1}`}
            loading="lazy"
            className={`gallery-slide absolute inset-0 w-full h-full object-cover object-center ${imgIdx === activeSlide
                ? 'opacity-100 scale-100 group-hover/stage:scale-[1.03]'
                : 'opacity-0 scale-[1.02] pointer-events-none'
              }`}
          />
        ))}

        {/* Subtle bottom vignette */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/5 to-transparent opacity-80" />

        {/* Slide counter & expand hint */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
          {hasMultiple ? (
            <span className="px-2 py-0.5 rounded-md bg-black/65 border border-white/10 backdrop-blur-md text-[10px] tracking-widest text-neutral-300">
              {String(activeSlide + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
            </span>
          ) : (
            <span />
          )}
          <span className="px-2 py-1 rounded-md bg-black/65 border border-white/10 backdrop-blur-md text-[10px] text-neutral-300 opacity-0 group-hover/stage:opacity-100 transition-opacity duration-300 flex items-center gap-1">
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
            </svg>
            Preview
          </span>
        </div>

        {/* Carousel controls */}
        {hasMultiple && (
          <>
            <button
              type="button"
              onClick={prevSlide}
              aria-label={`Previous ${project.title} screenshot`}
              className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/65 border border-white/10 backdrop-blur-md text-neutral-200 hover:text-white hover:bg-black/85 hover:border-white/25 flex items-center justify-center opacity-100 sm:opacity-0 sm:group-hover/stage:opacity-100 transition-all duration-200 cursor-pointer"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              type="button"
              onClick={nextSlide}
              aria-label={`Next ${project.title} screenshot`}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/65 border border-white/10 backdrop-blur-md text-neutral-200 hover:text-white hover:bg-black/85 hover:border-white/25 flex items-center justify-center opacity-100 sm:opacity-0 sm:group-hover/stage:opacity-100 transition-all duration-200 cursor-pointer"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
              </svg>
            </button>

            {/* Bottom pagination dots */}
            <div
              className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/55 border border-white/10 backdrop-blur-md"
              onClick={(e) => e.stopPropagation()}
            >
              {images.map((_, dotIdx) => (
                <button
                  key={dotIdx}
                  type="button"
                  onClick={() => setActiveSlide(dotIdx)}
                  aria-label={`Go to screenshot ${dotIdx + 1}`}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${dotIdx === activeSlide
                      ? 'w-5 bg-white'
                      : 'w-1.5 bg-white/35 hover:bg-white/65'
                    }`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {/* Thumbnail strip only on featured spotlight */}
      {isFeatured && hasMultiple && (
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
          {images.map((imgUrl, thumbIdx) => (
            <button
              key={imgUrl}
              type="button"
              onClick={() => setActiveSlide(thumbIdx)}
              aria-label={`Show ${project.title} preview ${thumbIdx + 1}`}
              className={`relative shrink-0 w-20 sm:w-24 aspect-video rounded-lg overflow-hidden border transition-all duration-200 cursor-pointer ${thumbIdx === activeSlide
                  ? 'border-white/70 opacity-100 ring-1 ring-white/25'
                  : 'border-neutral-800/80 opacity-45 hover:opacity-80 hover:border-neutral-600'
                }`}
            >
              <img
                src={imgUrl}
                alt={`${project.title} thumbnail ${thumbIdx + 1}`}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );

  if (isFeatured) {
    return (
      <article
        onMouseMove={handleCardMouseMove}
        className="project-card md:col-span-2 group rounded-2xl bg-neutral-900/40 border border-neutral-800/80 hover:border-neutral-700/90 hover:bg-neutral-900/60 p-5 sm:p-7 overflow-hidden"
      >
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
          {/* Large Gallery */}
          <div className="lg:col-span-7">{galleryStage}</div>

          {/* Info Panel */}
          <div className="lg:col-span-5 flex flex-col justify-between h-full gap-6">
            <div>
              <div className="flex items-center justify-between gap-3 mb-4">
                <div className="flex items-center gap-2.5">
                  <span className="text-[11px] text-neutral-500 tracking-widest">{formattedIndex}</span>
                  <span className="px-2.5 py-0.5 rounded-full bg-white/[0.06] border border-white/10 text-[10px] uppercase tracking-wider text-neutral-300">
                    Featured
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-neutral-950/70 border border-neutral-800 text-[10px] uppercase tracking-wider text-neutral-400">
                    {project.category}
                  </span>
                </div>
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mb-1.5">
                {project.title}
              </h3>
              <p className="text-xs text-neutral-400 mb-4">{project.tagline}</p>

              <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed mb-6">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-1.5">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-md bg-neutral-950/80 border border-neutral-800/80 text-neutral-300 text-[11px] tracking-wide"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-5 border-t border-neutral-800/60 flex items-center justify-between gap-4">
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-black text-xs font-semibold uppercase tracking-wider hover:bg-neutral-200 active:scale-[0.98] transition-all duration-200"
              >
                {isLive && (
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-600 opacity-75" />
                    <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-600" />
                  </span>
                )}
                {project.linkLabel}
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 17L17 7M17 7H8M17 7v9" />
                </svg>
              </a>

              <span className="text-[11px] text-neutral-500">
                {images.length} {images.length === 1 ? 'shot' : 'shots'}
              </span>
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article
      onMouseMove={handleCardMouseMove}
      className="project-card group rounded-2xl bg-neutral-900/40 border border-neutral-800/80 hover:border-neutral-700/90 hover:bg-neutral-900/60 p-5 flex flex-col justify-between gap-5 overflow-hidden"
    >
      <div className="relative z-10 flex flex-col gap-5">
        {/* Media Stage */}
        {galleryStage}

        {/* Header */}
        <div>
          <div className="flex items-center justify-between gap-2 mb-2.5">
            <div className="flex items-center gap-2">
              <span className="text-[11px] text-neutral-500 tracking-widest">{formattedIndex}</span>
              <span className="w-3 h-px bg-neutral-800" />
              <span className="text-[10px] uppercase tracking-wider text-neutral-400">
                {project.category}
              </span>
            </div>

            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[11px] text-neutral-400 hover:text-white transition-colors"
              aria-label={`View ${project.title}`}
            >
              {isLive && <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />}
              <span>{project.linkLabel}</span>
              <svg
                className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 17L17 7M17 7H8M17 7v9" />
              </svg>
            </a>
          </div>

          <h3 className="text-lg font-bold tracking-tight text-white mb-0.5">
            {project.title}
          </h3>
          <p className="text-[11px] text-neutral-500 mb-3">{project.tagline}</p>

          <p className="text-xs text-neutral-400 leading-relaxed line-clamp-3">
            {project.description}
          </p>
        </div>
      </div>

      {/* Footer Tech Badges */}
      <div className="relative z-10 flex flex-wrap gap-1.5 pt-4 border-t border-neutral-800/60">
        {project.technologies.map((tech) => (
          <span
            key={tech}
            className="px-2 py-0.5 rounded-md bg-neutral-950/80 border border-neutral-800/80 text-neutral-300 text-[10px] tracking-wide"
          >
            {tech}
          </span>
        ))}
      </div>
    </article>
  );
}

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightbox, setLightbox] = useState(null); // { project, index }
  const sectionRef = useRef(null);
  const gridRef = useRef(null);
  const glowRef = useRef(null);
  const hasMountedRef = useRef(false);

  const filteredProjects =
    activeCategory === 'All'
      ? projectsData
      : projectsData.filter((p) => p.category === activeCategory);

  // Subtle ambient glow parallax on scroll
  useEffect(() => {
    const glow = glowRef.current;
    const section = sectionRef.current;
    if (!glow || !section) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.to(glow, {
        y: 120,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // GSAP staggered reveal on scroll & smooth entrance on category filter change
  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const isFilterChange = hasMountedRef.current;
    hasMountedRef.current = true;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.project-card');
      if (cards.length === 0) return;

      if (isFilterChange) {
        gsap.fromTo(
          cards,
          { autoAlpha: 0, y: 26, scale: 0.97, filter: 'blur(4px)' },
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            filter: 'blur(0px)',
            duration: 0.55,
            stagger: 0.06,
            ease: 'power3.out',
            clearProps: 'filter,transform',
          }
        );
      } else {
        gsap.fromTo(
          cards,
          { autoAlpha: 0, y: 44, scale: 0.97, filter: 'blur(6px)' },
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            filter: 'blur(0px)',
            duration: 0.8,
            stagger: 0.1,
            ease: 'power3.out',
            clearProps: 'filter,transform',
            scrollTrigger: {
              trigger: grid,
              start: 'top 84%',
              once: true,
            },
          }
        );
      }

      ScrollTrigger.refresh();
    }, gridRef);

    return () => ctx.revert();
  }, [activeCategory]);

  const openLightbox = useCallback((project, imgIndex = 0) => {
    setLightbox({ project, index: imgIndex });
  }, []);

  const closeLightbox = useCallback(() => {
    setLightbox(null);
  }, []);

  const stepLightbox = useCallback((delta) => {
    setLightbox((current) => {
      if (!current) return null;
      const total = current.project.images.length;
      if (total <= 1) return current;
      return {
        ...current,
        index: (current.index + delta + total) % total,
      };
    });
  }, []);

  useEffect(() => {
    if (!lightbox) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') stepLightbox(1);
      if (e.key === 'ArrowLeft') stepLightbox(-1);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightbox, closeLightbox, stepLightbox]);

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative py-24 sm:py-28 bg-[#0a0a0a] text-neutral-100 px-6 border-t border-neutral-900 overflow-hidden"
    >
      {/* Subtle background ambience */}
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[360px] rounded-full bg-white/[0.03] blur-3xl will-change-transform"
      />

      <div className="relative max-w-6xl mx-auto">
        {/* Section Header & Filter Bar */}
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neutral-900 border border-neutral-800 text-[11px] text-neutral-400 mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-neutral-400" />
              Selected Work
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-2">
              Projects
            </h2>
            <p className="text-xs sm:text-sm text-neutral-400 max-w-xl">
              Production web apps, low-level servers, daemons, and terminal tools. Click any screenshot to inspect it full screen.
            </p>
          </div>

          {/* Interactive Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-neutral-900/70 border border-neutral-800/80 backdrop-blur-sm self-start md:self-auto">
            {categories.map((cat) => {
              const count =
                cat === 'All'
                  ? projectsData.length
                  : projectsData.filter((p) => p.category === cat).length;
              const isActive = activeCategory === cat;

              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3 py-1.5 rounded-lg text-[11px] font-medium transition-all duration-200 flex items-center gap-1.5 cursor-pointer ${isActive
                      ? 'bg-white text-black shadow-sm'
                      : 'text-neutral-400 hover:text-white hover:bg-neutral-800/70'
                    }`}
                >
                  <span>{cat}</span>
                  <span
                    className={`text-[10px] ${isActive ? 'text-black/60' : 'text-neutral-600'
                      }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Project Grid */}
        <div
          ref={gridRef}
          key={activeCategory}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {filteredProjects.map((project, idx) => {
            const isFeatured = activeCategory === 'All' && project.featured;
            return (
              <ProjectCard
                key={project.id}
                project={project}
                index={idx}
                isFeatured={isFeatured}
                onOpenLightbox={openLightbox}
              />
            );
          })}
        </div>
      </div>

      {/* Keyboard-Accessible Lightbox Modal */}
      {lightbox && (
        <div
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
          aria-label={`${lightbox.project.title} screenshot viewer`}
          className="animate-lightbox-bg fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-black/92 backdrop-blur-md cursor-zoom-out"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-lightbox-panel relative w-full max-w-5xl rounded-2xl border border-neutral-800 bg-neutral-950/95 shadow-2xl overflow-hidden cursor-default"
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-neutral-800/80">
              <div className="flex items-center gap-3 min-w-0">
                <h4 className="text-sm font-semibold text-white truncate">
                  {lightbox.project.title}
                </h4>
                <span className="text-[11px] text-neutral-500">
                  {String(lightbox.index + 1).padStart(2, '0')} /{' '}
                  {String(lightbox.project.images.length).padStart(2, '0')}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={lightbox.project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-neutral-900 border border-neutral-800 text-[11px] text-neutral-300 hover:text-white hover:border-neutral-700 transition-colors"
                >
                  {lightbox.project.linkLabel}
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 17L17 7M17 7H8M17 7v9" />
                  </svg>
                </a>
                <button
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Close preview"
                  className="w-8 h-8 rounded-lg bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white hover:border-neutral-700 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Image Display */}
            <div className="relative bg-black flex items-center justify-center min-h-[300px]">
              <img
                src={lightbox.project.images[lightbox.index]}
                alt={`${lightbox.project.title} preview ${lightbox.index + 1}`}
                className="w-full h-auto max-h-[75vh] object-contain"
              />

              {lightbox.project.images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => stepLightbox(-1)}
                    aria-label="Previous image"
                    className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/70 border border-white/15 backdrop-blur-md text-neutral-200 hover:text-white hover:bg-black/90 flex items-center justify-center transition-all cursor-pointer"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    onClick={() => stepLightbox(1)}
                    aria-label="Next image"
                    className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/70 border border-white/15 backdrop-blur-md text-neutral-200 hover:text-white hover:bg-black/90 flex items-center justify-center transition-all cursor-pointer"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </>
              )}
            </div>

            {/* Thumbnail Footer */}
            {lightbox.project.images.length > 1 && (
              <div className="flex items-center justify-center gap-2 px-4 py-3 border-t border-neutral-800/80 overflow-x-auto no-scrollbar">
                {lightbox.project.images.map((imgUrl, idx) => (
                  <button
                    key={imgUrl}
                    type="button"
                    onClick={() => setLightbox((prev) => ({ ...prev, index: idx }))}
                    aria-label={`Select screenshot ${idx + 1}`}
                    className={`shrink-0 w-16 aspect-video rounded-md overflow-hidden border transition-all cursor-pointer ${idx === lightbox.index
                        ? 'border-white opacity-100'
                        : 'border-neutral-800 opacity-45 hover:opacity-80'
                      }`}
                  >
                    <img
                      src={imgUrl}
                      alt=""
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
