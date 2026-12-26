import { motion } from 'motion/react';
import {
  AlertTriangle,
  ArrowDown,
  ArrowRight,
  Building2,
  EyeOff,
  KeyRound,
  Layers,
  ShieldAlert,
  Unlock,
} from 'lucide-react';
import { PROBLEMS, PROBLEM_CHAIN } from '../data/content';
import { SectionHeader } from './SectionHeader';
import { CyberCanvas } from './CyberCanvas';

const PROBLEM_ICONS = [KeyRound, EyeOff, Layers];
const CHAIN_ICONS = [Building2, AlertTriangle, Unlock, ShieldAlert];

export function ProblemSection() {
  return (
    <section
      id="problem"
      className="relative overflow-hidden border-t border-pink-400/10 bg-[#0b0712] py-24 sm:py-32"
    >
      {/* Ambient particle layer & soft threat glow */}
      <CyberCanvas variant="ambient" particleCount={34} maxDistance={115} className="opacity-65" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 -left-32 h-[420px] w-[420px] rounded-full bg-pink-600/8 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 h-[380px] w-[380px] rounded-full bg-purple-600/10 blur-[130px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          index="01"
          eyebrow="Problem Statement"
          title="The Digital World Is Growing. So Are Its Threats."
          description="Every new online account, vendor tool, and cloud service expands the surface that individuals and organisations must defend—often with fragmented, hard-to-read tools."
        />

        {/* Three Major Problem Cards */}
        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
          {PROBLEMS.map((item, idx) => {
            const Icon = PROBLEM_ICONS[idx];
            return (
              <motion.article
                key={item.number}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.62,
                  delay: idx * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -6 }}
                className="glass-panel glass-panel-hover group relative flex flex-col overflow-hidden rounded-2xl p-7"
              >
                {/* Top animated threat line */}
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-pink-400/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />

                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-pink-400/20 bg-pink-500/10 text-pink-300 transition-colors duration-300 group-hover:border-pink-300/40 group-hover:bg-pink-400/15">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-mono text-xs font-semibold tracking-[0.2em] text-slate-400">
                    {item.number}
                  </span>
                </div>

                <span className="mt-6 inline-flex w-fit rounded-full border border-purple-400/20 bg-purple-500/10 px-2.5 py-0.5 font-mono text-[10px] tracking-[0.14em] text-purple-200 uppercase">
                  {item.tag}
                </span>

                <h3 className="mt-3 font-display text-xl font-semibold text-white">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-slate-300/90">
                  {item.description}
                </p>

                {/* Subtle animated threat pulse indicator at bottom */}
                <div className="mt-auto pt-6">
                  <div className="flex items-center gap-2 text-[11px] font-mono tracking-[0.12em] text-slate-400 uppercase">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-pink-400/80" />
                    Active Risk Pattern
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Visualised Escalation Process */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.68, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="glass-panel mt-12 overflow-hidden rounded-3xl p-6 sm:p-9"
        >
          <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[11px] tracking-[0.18em] text-pink-300 uppercase">
                Exposure Escalation Path
              </p>
              <h3 className="mt-1.5 font-display text-xl font-semibold text-white sm:text-2xl">
                How a single blind spot becomes a security risk
              </h3>
            </div>
            <p className="font-mono text-[11px] text-slate-400">
              Conceptual threat flow
            </p>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-3 lg:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr]">
            {PROBLEM_CHAIN.map((node, idx) => {
              const Icon = CHAIN_ICONS[idx];
              const isFinal = idx === PROBLEM_CHAIN.length - 1;
              return (
                <div key={node.label} className="contents">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.94 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ delay: 0.1 + idx * 0.12, duration: 0.5 }}
                    className={`relative flex flex-col justify-between rounded-2xl border p-5 transition-colors ${
                      isFinal
                        ? 'border-purple-400/40 bg-gradient-to-br from-purple-500/15 via-[#1c112d] to-rose-500/10'
                        : 'border-pink-400/20 bg-[#150d24]/80 hover:border-pink-400/35'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={`flex h-10 w-10 items-center justify-center rounded-xl border ${
                          isFinal
                            ? 'border-purple-400/35 bg-purple-500/15 text-purple-200'
                            : 'border-pink-400/25 bg-pink-500/10 text-pink-300'
                        }`}
                      >
                        <Icon className="h-4.5 w-4.5" />
                      </span>
                      <span className="font-mono text-[10px] tracking-[0.18em] text-slate-400">
                        0{idx + 1}
                      </span>
                    </div>
                    <div className="mt-4">
                      <h4 className="font-display text-base font-semibold text-white">
                        {node.label}
                      </h4>
                      <p className="mt-1 text-xs leading-relaxed text-slate-400">
                        {node.detail}
                      </p>
                    </div>
                  </motion.div>

                  {idx < PROBLEM_CHAIN.length - 1 && (
                    <div className="flex items-center justify-center py-1 lg:px-1" aria-hidden="true">
                      <div className="relative flex items-center justify-center">
                        <span className="hidden h-px w-8 overflow-hidden bg-pink-400/25 lg:block">
                          <span className="animate-flow-beam block h-full w-4 bg-gradient-to-r from-transparent via-pink-300 to-transparent" />
                        </span>
                        <ArrowRight className="hidden h-4 w-4 text-pink-300/80 lg:block" />
                        <ArrowDown className="h-4 w-4 text-pink-300/80 lg:hidden" />
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
