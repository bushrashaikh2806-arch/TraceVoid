import { useState } from 'react';
import { motion } from 'motion/react';
import {
  Clock,
  Database,
  Fingerprint,
  Hourglass,
  KeyRound,
  LockOpen,
  TrendingDown,
} from 'lucide-react';
import { IMPACT_CONSEQUENCES } from '../data/content';
import { SectionHeader } from './SectionHeader';

const IMPACT_ICONS = [
  LockOpen,
  Fingerprint,
  Database,
  TrendingDown,
  Hourglass,
  Clock,
];

export function ImpactSection() {
  const [activeIdx, setActiveIdx] = useState<number>(0);

  return (
    <section
      id="impact"
      className="relative overflow-hidden border-t border-pink-400/10 bg-[#0c0814] py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-pink-500/8 blur-[150px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          index="03"
          eyebrow="Impact of the Problem"
          title="One Exposure Can Create Multiple Risks."
          description="A single compromised credential rarely stays isolated. Without early clarity and coordinated triage, one leak can cascade across accounts, data, operations, and trust."
        />

        {/* Animated Radial Hub-and-Spoke Visual (Desktop) + Responsive Grid */}
        <div className="mt-16 grid grid-cols-1 items-center gap-8 lg:grid-cols-[1fr_auto_1fr]">
          {/* Left 3 Consequences */}
          <div className="space-y-4">
            {IMPACT_CONSEQUENCES.slice(0, 3).map((item, idx) => {
              const Icon = IMPACT_ICONS[idx];
              const isActive = activeIdx === idx;
              return (
                <motion.button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setActiveIdx(idx)}
                  onFocus={() => setActiveIdx(idx)}
                  onClick={() => setActiveIdx(idx)}
                  initial={{ opacity: 0, x: -24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.55, delay: idx * 0.1 }}
                  className={`glass-panel w-full cursor-pointer rounded-2xl p-5 text-left transition-all duration-300 ${
                    isActive
                      ? 'border-pink-400/45 bg-pink-500/[0.08] shadow-[0_0_32px_rgba(244,114,182,0.14)]'
                      : 'hover:border-pink-400/30'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-colors ${
                        isActive
                          ? 'border-pink-300/40 bg-pink-400/20 text-pink-200'
                          : 'border-pink-400/20 bg-pink-500/10 text-pink-300'
                      }`}
                    >
                      <Icon className="h-4.5 w-4.5" />
                    </span>
                    <div>
                      <h3 className="font-display text-base font-semibold text-white">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-300/90">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Central Compromised Credential Hub */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto flex h-64 w-64 flex-col items-center justify-center lg:h-72 lg:w-72"
          >
            {/* Outer ripple rings */}
            <span
              aria-hidden="true"
              className="animate-pulse-soft absolute inset-0 rounded-full border border-purple-400/20"
            />
            <span
              aria-hidden="true"
              className="animate-orbit-slow absolute inset-4 rounded-full border border-dashed border-pink-400/30"
            >
              <span className="absolute top-0 left-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-pink-300 shadow-[0_0_12px_#f472b6]" />
              <span className="absolute right-0 bottom-8 h-2 w-2 rounded-full bg-purple-400 shadow-[0_0_12px_#c084fc]" />
            </span>

            {/* Animated radial SVG connectors extending to left/right on lg */}
            <svg
              aria-hidden="true"
              viewBox="0 0 280 280"
              className="pointer-events-none absolute -inset-6 hidden h-[calc(100%+3rem)] w-[calc(100%+3rem)] lg:block"
              fill="none"
            >
              {[
                { d: 'M140 140 L10 42', active: activeIdx === 0 },
                { d: 'M140 140 L6 140', active: activeIdx === 1 },
                { d: 'M140 140 L10 238', active: activeIdx === 2 },
                { d: 'M140 140 L270 42', active: activeIdx === 3 },
                { d: 'M140 140 L274 140', active: activeIdx === 4 },
                { d: 'M140 140 L270 238', active: activeIdx === 5 },
              ].map((line, i) => (
                <path
                  key={i}
                  d={line.d}
                  stroke={line.active ? '#f472b6' : 'rgba(232, 121, 249, 0.2)'}
                  strokeWidth={line.active ? '2' : '1'}
                  strokeDasharray={line.active ? 'none' : '4 5'}
                  className="transition-all duration-300"
                />
              ))}
            </svg>

            {/* Core node */}
            <div className="relative flex h-44 w-44 flex-col items-center justify-center rounded-full border border-purple-400/40 bg-gradient-to-br from-[#241438] via-[#160e25] to-[#220f34] p-5 text-center shadow-[0_0_60px_rgba(168,85,247,0.22),inset_0_0_24px_rgba(244,114,182,0.12)]">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-purple-300/35 bg-purple-500/20 text-purple-200">
                <KeyRound className="h-5 w-5" />
              </span>
              <span className="mt-3 font-mono text-[10px] tracking-[0.18em] text-purple-300 uppercase">
                Origin Event
              </span>
              <span className="mt-1 font-display text-sm font-semibold leading-snug text-white">
                One Compromised Credential
              </span>
            </div>
          </motion.div>

          {/* Right 3 Consequences */}
          <div className="space-y-4">
            {IMPACT_CONSEQUENCES.slice(3, 6).map((item, rawIdx) => {
              const idx = rawIdx + 3;
              const Icon = IMPACT_ICONS[idx];
              const isActive = activeIdx === idx;
              return (
                <motion.button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setActiveIdx(idx)}
                  onFocus={() => setActiveIdx(idx)}
                  onClick={() => setActiveIdx(idx)}
                  initial={{ opacity: 0, x: 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.55, delay: rawIdx * 0.1 }}
                  className={`glass-panel w-full cursor-pointer rounded-2xl p-5 text-left transition-all duration-300 ${
                    isActive
                      ? 'border-purple-400/45 bg-purple-500/[0.08] shadow-[0_0_32px_rgba(168,85,247,0.16)]'
                      : 'hover:border-purple-400/30'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-colors ${
                        isActive
                          ? 'border-purple-300/40 bg-purple-400/20 text-purple-200'
                          : 'border-purple-400/20 bg-purple-500/10 text-purple-300'
                      }`}
                    >
                      <Icon className="h-4.5 w-4.5" />
                    </span>
                    <div>
                      <h3 className="font-display text-base font-semibold text-white">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-300/90">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
