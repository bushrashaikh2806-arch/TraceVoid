import { motion } from 'motion/react';
import {
  BrainCircuit,
  Gauge,
  Globe2,
  ListChecks,
  MailSearch,
  MessageSquareWarning,
  Radar,
  Users2,
} from 'lucide-react';
import { FEATURES } from '../data/content';
import { SectionHeader } from './SectionHeader';

const FEATURE_ICONS = [
  BrainCircuit,
  Globe2,
  MailSearch,
  MessageSquareWarning,
  Radar,
  Users2,
  Gauge,
  ListChecks,
];

export function FeaturesSection() {
  return (
    <section
      id="features"
      className="relative overflow-hidden border-t border-pink-400/10 bg-[#08060d] py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="dot-matrix pointer-events-none absolute inset-0 opacity-30 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_80%)]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          index="06"
          eyebrow="Key Features"
          title="Everything Connected. Intelligence Simplified."
          description="Eight core capabilities united inside one interface—clearly distinguishing implemented features from optional or planned integrations."
        />

        {/* Legend */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-500/[0.08] px-3 py-1 font-mono text-[10px] tracking-[0.14em] text-emerald-200 uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Implemented
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-purple-400/25 bg-purple-500/[0.08] px-3 py-1 font-mono text-[10px] tracking-[0.14em] text-purple-200 uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-purple-400" />
            Configurable / Planned
          </span>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((feature, idx) => {
            const Icon = FEATURE_ICONS[idx];
            const isImplemented = feature.status === 'Implemented';
            return (
              <motion.article
                key={feature.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: (idx % 4) * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -5 }}
                className="glass-panel glass-panel-hover group flex flex-col rounded-2xl p-6"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-pink-400/20 bg-pink-500/10 text-pink-300 transition-transform duration-300 group-hover:scale-105 group-hover:border-pink-300/40 group-hover:text-pink-200">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span
                    className={`rounded-full border px-2 py-0.5 font-mono text-[9px] font-medium tracking-[0.12em] uppercase ${
                      isImplemented
                        ? 'border-emerald-400/30 bg-emerald-500/10 text-emerald-200'
                        : 'border-purple-400/30 bg-purple-500/10 text-purple-200'
                    }`}
                  >
                    {isImplemented ? 'Live' : 'Optional'}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-lg font-semibold leading-snug text-white">
                  {feature.title}
                </h3>

                <p className="mt-2.5 text-xs leading-relaxed text-slate-300/90">
                  {feature.description}
                </p>

                <div className="mt-auto pt-5">
                  <p className="border-t border-purple-950/80 pt-3 font-mono text-[10px] text-slate-400">
                    {feature.statusNote}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
