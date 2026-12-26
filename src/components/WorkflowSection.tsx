import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  BrainCircuit,
  ListChecks,
  Radar,
  Search,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';
import { WORKFLOW_STEPS } from '../data/content';
import { SectionHeader } from './SectionHeader';

const STEP_ICONS = [
  Search,
  Radar,
  ShieldAlert,
  BrainCircuit,
  ListChecks,
  Sparkles,
];

export function WorkflowSection() {
  const [activeStep, setActiveStep] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || paused) return;

    const timer = window.setInterval(() => {
      setActiveStep((prev) => (prev + 1) % WORKFLOW_STEPS.length);
    }, 2600);

    return () => window.clearInterval(timer);
  }, [paused]);

  return (
    <section
      id="how-it-works"
      className="relative overflow-hidden border-t border-pink-400/10 bg-[#0c0814] py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="cyber-grid pointer-events-none absolute inset-0 opacity-30 [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_80%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[380px] w-[920px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-pink-500/7 blur-[140px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          index="05"
          eyebrow="How TRACEVOID Works"
          title="From Search to Security Insights."
          description="A transparent six-step investigation pipeline designed to turn raw digital indicators into understandable, prioritised actions."
        />

        {/* Desktop Horizontal Connected Workflow */}
        <div
          className="relative mt-16 hidden lg:block"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* Glowing horizontal rail behind nodes */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-10 right-[8%] left-[8%] h-[2px] overflow-hidden bg-purple-950"
          >
            <div
              className="h-full bg-gradient-to-r from-pink-400 via-fuchsia-400 to-purple-400 transition-all duration-700"
              style={{
                width: `${(activeStep / (WORKFLOW_STEPS.length - 1)) * 100}%`,
              }}
            />
            <span className="animate-flow-beam absolute inset-y-0 left-0 w-36 bg-gradient-to-r from-transparent via-pink-200 to-transparent" />
          </div>

          <div className="grid grid-cols-6 gap-4">
            {WORKFLOW_STEPS.map((item, idx) => {
              const Icon = STEP_ICONS[idx];
              const isActive = activeStep === idx;
              const isPassed = idx <= activeStep;

              return (
                <motion.button
                  key={item.key}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  onFocus={() => setActiveStep(idx)}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: idx * 0.08 }}
                  className="group relative flex cursor-pointer flex-col items-center text-center focus:outline-none"
                >
                  {/* Node circle */}
                  <div className="relative flex h-20 w-20 items-center justify-center">
                    {isActive && (
                      <span className="absolute inset-1 animate-ping rounded-full bg-pink-400/25" />
                    )}
                    <div
                      className={`relative flex h-16 w-16 items-center justify-center rounded-2xl border transition-all duration-300 ${
                        isActive
                          ? 'scale-110 border-pink-300 bg-gradient-to-br from-pink-500/30 to-purple-500/25 text-white shadow-[0_0_32px_rgba(244,114,182,0.4)]'
                          : isPassed
                            ? 'border-pink-400/45 bg-[#1d1130] text-pink-200'
                            : 'border-purple-900/80 bg-[#110b1c] text-slate-400 group-hover:border-pink-400/35 group-hover:text-pink-200'
                      }`}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                  </div>

                  {/* Step label card */}
                  <div
                    className={`mt-5 flex h-full w-full flex-col rounded-2xl border p-4 transition-all duration-300 ${
                      isActive
                        ? 'border-pink-400/45 bg-pink-500/[0.08] shadow-[0_14px_40px_-20px_rgba(244,114,182,0.35)]'
                        : 'border-purple-950/80 bg-[#120b1e]/65 group-hover:border-pink-400/25'
                    }`}
                  >
                    <span className="font-mono text-[10px] font-semibold tracking-[0.18em] text-pink-300">
                      {item.step} • {item.key}
                    </span>
                    <p className="mt-2 font-display text-sm font-semibold text-white">
                      {item.title}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-300/85">
                      {item.description}
                    </p>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Mobile & Tablet Vertical Timeline */}
        <div className="relative mt-12 space-y-5 lg:hidden">
          <div
            aria-hidden="true"
            className="absolute top-4 bottom-4 left-7 w-px overflow-hidden bg-purple-950"
          >
            <span className="animate-flow-beam-vertical block h-28 w-full bg-gradient-to-b from-transparent via-pink-300 to-transparent" />
          </div>

          {WORKFLOW_STEPS.map((item, idx) => {
            const Icon = STEP_ICONS[idx];
            const isActive = activeStep === idx;

            return (
              <motion.button
                key={item.key}
                type="button"
                onClick={() => setActiveStep(idx)}
                initial={{ opacity: 0, x: -18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="relative flex w-full cursor-pointer items-start gap-4 text-left"
              >
                <div
                  className={`relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border transition-all ${
                    isActive
                      ? 'border-pink-300 bg-gradient-to-br from-pink-500/30 to-purple-500/25 text-white shadow-[0_0_24px_rgba(244,114,182,0.35)]'
                      : 'border-pink-400/25 bg-[#150d24] text-pink-300'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </div>

                <div
                  className={`flex-1 rounded-2xl border p-4 transition-colors ${
                    isActive
                      ? 'border-pink-400/40 bg-pink-500/[0.08]'
                      : 'border-purple-950/90 bg-[#120b1e]/75'
                  }`}
                >
                  <span className="font-mono text-[10px] font-semibold tracking-[0.16em] text-pink-300">
                    {item.step} • {item.key}
                  </span>
                  <h3 className="mt-1 font-display text-base font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-300">
                    {item.description}
                  </p>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
