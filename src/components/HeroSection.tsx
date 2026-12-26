import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowDown, Radar, ShieldCheck } from 'lucide-react';
import { CyberCanvas } from './CyberCanvas';

export function HeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const globeY = useTransform(scrollYProgress, [0, 1], ['0%', '10%']);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.2]);

  const scrollToProblem = () => {
    document.querySelector('#problem')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-screen items-center overflow-hidden bg-[#08060d] pt-24 pb-20"
    >
      {/* Parallax Cinematic Generated Globe Backdrop */}
      <motion.div
        style={{ y: bgY }}
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <img
          src="/hero-globe.jpg"
          alt=""
          className="animate-slow-zoom h-full w-full object-cover object-right opacity-75 mix-blend-screen [filter:hue-rotate(112deg)_saturate(1.18)_brightness(0.96)]"
        />
        {/* Deep midnight readability vignettes */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#08060d] via-[#08060d]/82 to-[#08060d]/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#08060d] via-transparent to-[#08060d]/70" />
        {/* Ambient cyan & violet radial glows */}
        <div className="absolute -top-24 right-[10%] h-[540px] w-[540px] rounded-full bg-pink-500/12 blur-[130px]" />
        <div className="absolute right-[24%] bottom-[8%] h-[420px] w-[420px] rounded-full bg-purple-600/14 blur-[130px]" />
      </motion.div>

      {/* Subtle architectural circuit grid overlay */}
      <div
        aria-hidden="true"
        className="cyber-grid pointer-events-none absolute inset-0 opacity-35 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_78%)]"
      />

      {/* Interactive animated network particles & moving pulses */}
      <CyberCanvas variant="hero" particleCount={68} maxDistance={155} />

      {/* Rotating Digital Globe & Scanning Radar HUD (Right visual focal point) */}
      <motion.div
        style={{ y: globeY }}
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 -right-36 h-[560px] w-[560px] -translate-y-1/2 opacity-65 sm:-right-20 sm:h-[640px] sm:w-[640px] lg:right-[3%] lg:opacity-85"
      >
        {/* Outer orbit ring */}
        <div className="animate-orbit-slow absolute inset-0 rounded-full border border-pink-400/20">
          <span className="absolute top-0 left-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-pink-300 shadow-[0_0_16px_#f472b6]" />
          <span className="absolute right-4 bottom-[22%] h-2 w-2 rounded-full bg-purple-400 shadow-[0_0_14px_#c084fc]" />
        </div>

        {/* Dashed secondary ring */}
        <div className="animate-orbit-reverse absolute inset-10 rounded-full border border-dashed border-fuchsia-400/25">
          <span className="absolute bottom-2 left-[24%] h-1.5 w-1.5 rounded-full bg-fuchsia-300 shadow-[0_0_12px_#e879f9]" />
        </div>

        {/* Scanning radar sweep */}
        <div className="absolute inset-16 overflow-hidden rounded-full border border-pink-400/20 bg-pink-500/[0.02]">
          <div
            className="animate-radar absolute inset-0 rounded-full"
            style={{
              background:
                'conic-gradient(from 0deg, transparent 0deg, transparent 285deg, rgba(244,114,182,0.22) 348deg, rgba(192,132,252,0.34) 360deg)',
            }}
          />
        </div>

        {/* Stylized wireframe latitude/longitude SVG globe */}
        <svg
          viewBox="0 0 400 400"
          className="animate-pulse-soft absolute inset-24 h-[calc(100%-12rem)] w-[calc(100%-12rem)] text-pink-300/40"
          fill="none"
        >
          <circle cx="200" cy="200" r="150" stroke="currentColor" strokeWidth="1" />
          <ellipse cx="200" cy="200" rx="150" ry="48" stroke="currentColor" strokeWidth="0.9" />
          <ellipse cx="200" cy="200" rx="150" ry="102" stroke="currentColor" strokeWidth="0.7" />
          <ellipse cx="200" cy="200" rx="52" ry="150" stroke="currentColor" strokeWidth="0.9" />
          <ellipse cx="200" cy="200" rx="108" ry="150" stroke="currentColor" strokeWidth="0.7" />
          <line x1="50" y1="200" x2="350" y2="200" stroke="currentColor" strokeWidth="0.7" />
          <line x1="200" y1="50" x2="200" y2="350" stroke="currentColor" strokeWidth="0.7" />
          {/* Glowing network nodes */}
          <circle cx="152" cy="148" r="3.5" fill="#f472b6" />
          <circle cx="256" cy="166" r="4" fill="#c084fc" />
          <circle cx="212" cy="248" r="3.5" fill="#e879f9" />
          <circle cx="136" cy="222" r="2.8" fill="#f9a8d4" />
          <path
            d="M152 148 Q205 110 256 166 T212 248 Q165 256 136 222 Z"
            stroke="#f9a8d4"
            strokeWidth="0.9"
            strokeOpacity="0.6"
          />
        </svg>

        {/* Crosshair ticks */}
        <div className="absolute top-1/2 left-0 h-px w-10 -translate-y-1/2 bg-gradient-to-r from-transparent to-pink-400/50" />
        <div className="absolute top-1/2 right-0 h-px w-10 -translate-y-1/2 bg-gradient-to-l from-transparent to-pink-400/50" />
        <div className="absolute top-0 left-1/2 h-10 w-px -translate-x-1/2 bg-gradient-to-b from-transparent to-pink-400/50" />
        <div className="absolute bottom-0 left-1/2 h-10 w-px -translate-x-1/2 bg-gradient-to-t from-transparent to-pink-400/50" />
      </motion.div>

      {/* Main Hero Copy */}
      <motion.div
        style={{ y: textY, opacity: heroOpacity }}
        className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8"
      >
        <div className="max-w-2xl lg:max-w-[44rem]">
          {/* Eyebrow label */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-pink-400/30 bg-[#150d24]/80 px-4 py-1.5 backdrop-blur-md shadow-[0_0_24px_rgba(244,114,182,0.12)]"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-pink-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-pink-300" />
            </span>
            <span className="font-mono text-[11px] font-medium tracking-[0.2em] text-pink-200 uppercase">
              CYBERSECURITY | THREAT INTELLIGENCE
            </span>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-4xl font-bold tracking-[-0.03em] text-white sm:text-6xl lg:text-[4.35rem] lg:leading-[1.04]"
          >
            Your Digital World.{' '}
            <span className="text-gradient-cyan block sm:inline">
              Under Investigation.
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg sm:leading-8"
          >
            Discover potential digital threats before they become bigger problems.{' '}
            <span className="font-semibold text-white">TRACEVOID</span> brings cybersecurity
            investigation, exposure checks, and AI-powered security insights together in one
            simple platform.
          </motion.p>

          {/* Primary Button — Scrolls to Problem Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-wrap items-center gap-5"
          >
            <button
              type="button"
              onClick={scrollToProblem}
              className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full border border-pink-300/60 bg-gradient-to-r from-pink-500 via-fuchsia-500 to-purple-500 px-7 py-3.5 text-sm font-semibold tracking-wide text-[#09060f] shadow-[0_0_32px_rgba(244,114,182,0.3)] transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_46px_rgba(244,114,182,0.48)] focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-300 cursor-pointer"
            >
              <span>Discover TRACEVOID</span>
              <ArrowDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
            </button>

            <div className="flex items-center gap-2.5 text-xs text-slate-400">
              <span className="font-mono tracking-[0.14em] text-pink-300/80 uppercase">
                Search. Detect. Stay Safe.
              </span>
            </div>
          </motion.div>

          {/* Quiet Hackathon Track Metadata */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.48 }}
            className="mt-12 grid max-w-2xl grid-cols-1 gap-3 border-t border-purple-950/80 pt-6 sm:grid-cols-2"
          >
            <div className="flex items-start gap-3">
              <div className="mt-0.5 rounded-lg border border-pink-400/20 bg-pink-500/10 p-2 text-pink-300">
                <Radar className="h-4 w-4" />
              </div>
              <div>
                <p className="font-mono text-[10px] tracking-[0.18em] text-slate-400 uppercase">
                  Hackathon Track
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-200">
                  Threat Intelligence &amp; Credential Defense — Dark-Web Leak &amp; Exposed-Credential Early Warning
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="mt-0.5 rounded-lg border border-purple-400/20 bg-purple-500/10 p-2 text-purple-300">
                <ShieldCheck className="h-4 w-4" />
              </div>
              <div>
                <p className="font-mono text-[10px] tracking-[0.18em] text-slate-400 uppercase">
                  Presented By
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-200">
                  Team <span className="font-semibold text-white">Unknown Variables</span> • Unified Personal &amp; Business Investigation
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom Scroll Cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.8 }}
        aria-hidden="true"
        className="pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 sm:flex"
      >
        <span className="font-mono text-[10px] tracking-[0.22em] text-slate-500 uppercase">
          Scroll to begin story
        </span>
        <div className="flex h-8 w-5 justify-center rounded-full border border-pink-400/30 p-1">
          <motion.span
            animate={{ y: [0, 12, 0], opacity: [1, 0.25, 1] }}
            transition={{ duration: 1.9, repeat: Infinity, ease: 'easeInOut' }}
            className="h-1.5 w-1.5 rounded-full bg-pink-300"
          />
        </div>
      </motion.div>
    </section>
  );
}
