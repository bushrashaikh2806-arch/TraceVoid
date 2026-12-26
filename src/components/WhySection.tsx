import { motion } from 'motion/react';
import { Check, Minus } from 'lucide-react';
import { COMPARISON_ROWS, DIFFERENTIATORS } from '../data/content';
import { SectionHeader } from './SectionHeader';

export function WhySection() {
  return (
    <section
      id="why-tracevoid"
      className="relative overflow-hidden border-t border-pink-400/10 bg-[#08060d] py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-0 h-[420px] w-[420px] rounded-full bg-pink-500/8 blur-[140px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          index="08"
          eyebrow="Why TRACEVOID?"
          title="Making Cybersecurity Simpler, Smarter and More Accessible."
          description="Instead of asking users to master half a dozen technical security utilities, TRACEVOID unifies investigation, context, and clear next steps."
        />

        {/* Six Differentiator Cards */}
        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {DIFFERENTIATORS.map((item, idx) => (
            <motion.div
              key={item.number}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.07 }}
              className="glass-panel glass-panel-hover rounded-2xl p-6"
            >
              <span className="font-mono text-xs font-semibold tracking-[0.2em] text-pink-300">
                {item.number}
              </span>
              <h3 className="mt-3 font-display text-lg font-semibold text-white">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300/90">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Clean Side-by-Side Comparison Infographic */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, delay: 0.1 }}
          className="glass-panel mt-12 overflow-hidden rounded-3xl"
        >
          <div className="grid grid-cols-1 border-b border-purple-950/90 bg-[#140c21]/85 md:grid-cols-[200px_1fr_1fr]">
            <div className="px-6 py-4 font-mono text-[11px] font-semibold tracking-[0.16em] text-slate-400 uppercase">
              Dimension
            </div>
            <div className="hidden border-l border-purple-950/90 px-6 py-4 font-mono text-[11px] font-semibold tracking-[0.16em] text-slate-400 uppercase md:block">
              Fragmented Approach
            </div>
            <div className="hidden border-l border-pink-400/20 bg-pink-500/[0.06] px-6 py-4 font-mono text-[11px] font-semibold tracking-[0.16em] text-pink-300 uppercase md:block">
              TRACEVOID Approach
            </div>
          </div>

          <div className="divide-y divide-purple-950/80">
            {COMPARISON_ROWS.map((row) => (
              <div
                key={row.aspect}
                className="grid grid-cols-1 md:grid-cols-[200px_1fr_1fr]"
              >
                <div className="px-6 py-4 font-display text-sm font-semibold text-white">
                  {row.aspect}
                </div>
                <div className="flex items-start gap-2.5 border-t border-purple-950/60 px-6 py-4 text-xs leading-relaxed text-slate-400 md:border-t-0 md:border-l">
                  <Minus className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-500" />
                  <span>{row.traditional}</span>
                </div>
                <div className="flex items-start gap-2.5 border-t border-pink-400/15 bg-pink-500/[0.04] px-6 py-4 text-xs font-medium leading-relaxed text-pink-100 md:border-t-0 md:border-l">
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-pink-300" />
                  <span>{row.tracevoid}</span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
