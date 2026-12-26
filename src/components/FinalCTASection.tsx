import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { LIVE_WEBSITE_URL } from '../data/content';
import { BrandMark } from './BrandMark';
import { CyberCanvas } from './CyberCanvas';

export function FinalCTASection() {
  return (
    <section
      id="explore"
      className="relative overflow-hidden border-t border-pink-400/15 bg-[#06040a] pt-28 pb-16 sm:pt-36 sm:pb-20"
    >
      {/* Animated network canvas */}
      <CyberCanvas variant="cta" particleCount={58} maxDistance={145} />

      {/* Atmospheric radial glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[540px] w-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-pink-500/10 blur-[150px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[15%] bottom-10 h-[340px] w-[340px] rounded-full bg-purple-600/14 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="cyber-grid pointer-events-none absolute inset-0 opacity-25 [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_75%)]"
      />

      <div className="relative z-10 mx-auto max-w-4xl px-5 text-center sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="font-mono text-[11px] font-medium tracking-[0.22em] text-pink-300 uppercase">
            Presentation Finale
          </p>

          <h2 className="mt-5 font-display text-3xl font-bold tracking-[-0.03em] text-white sm:text-5xl lg:text-[3.4rem] lg:leading-[1.08]">
            Cyber Threats Are Complicated.{' '}
            <span className="text-gradient-cyan block sm:inline">
              Staying Protected Shouldn’t Be.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Discover how TRACEVOID transforms cybersecurity investigation into a simpler, more
            understandable experience.
          </p>

          {/* Project Name & Tagline */}
          <div className="mt-10 flex flex-col items-center justify-center gap-2">
            <div className="flex items-center gap-3">
              <BrandMark className="h-9 w-9" />
              <span className="font-display text-2xl font-bold tracking-[0.2em] text-white sm:text-3xl">
                TRACE<span className="text-pink-400">VOID</span>
              </span>
            </div>
            <p className="font-mono text-xs tracking-[0.24em] text-pink-200/85 uppercase">
              Search. Detect. Stay Safe.
            </p>
          </div>

          {/* THE SINGLE PROMINENT LIVE WEBSITE BUTTON */}
          <div className="mt-10 flex justify-center">
            <a
              href={LIVE_WEBSITE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="animate-cta-glow group relative inline-flex items-center justify-center gap-3 rounded-full border border-pink-200/80 bg-gradient-to-r from-pink-400 via-fuchsia-400 to-purple-400 px-9 py-4.5 font-display text-base font-bold tracking-[0.08em] text-[#09060f] uppercase transition-transform duration-300 hover:scale-[1.04] focus:outline-none focus-visible:ring-4 focus-visible:ring-pink-300/60 sm:px-11 sm:py-5 sm:text-lg"
            >
              <span>EXPLORE LIVE WEBSITE</span>
              <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </div>

          <p className="mt-7 font-display text-sm font-medium text-slate-300">
            Built by Team <span className="font-semibold text-white">Unknown Variables</span>
          </p>
        </motion.div>

        {/* Minimal Footer */}
        <footer className="mt-20 border-t border-purple-950/80 pt-8 text-center">
          <p className="mx-auto max-w-2xl text-[11px] leading-relaxed text-slate-500">
            TRACEVOID Presentation Homepage • Threat Intelligence &amp; Credential Defense Track.
            Intelligence checks operate strictly on configured and authorised sources; TRACEVOID does
            not claim access to the entire dark web or guarantee detection of every breach.
          </p>
        </footer>
      </div>
    </section>
  );
}
