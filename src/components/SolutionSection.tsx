import { useState } from 'react';
import { motion } from 'motion/react';
import {
  Building2,
  CheckCircle2,
  FileSpreadsheet,
  Globe,
  MailCheck,
  MessageSquareWarning,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import { SectionHeader } from './SectionHeader';

const PERSONAL_POINTS = [
  'Email safety checks',
  'Suspicious website investigation',
  'Supported breach lookups',
  'Investigate suspicious messages',
  'Simple security recommendations',
];

const BUSINESS_POINTS = [
  'Company asset investigation',
  'Credential exposure checks',
  'Threat intelligence from configured sources',
  'Risk prioritisation',
  'Incident response recommendations & reporting',
];

export function SolutionSection() {
  const [hovered, setHovered] = useState<'personal' | 'business' | null>(null);

  return (
    <section
      id="solution"
      className="relative overflow-hidden border-t border-pink-400/10 bg-[#08060d] py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/4 h-[420px] w-[420px] rounded-full bg-pink-500/10 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-1/4 bottom-0 h-[420px] w-[420px] rounded-full bg-purple-600/12 blur-[140px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          index="04"
          eyebrow="Our Solution — Introducing TRACEVOID"
          title="One AI Assistant. Two Ways to Stay Protected."
          description="TRACEVOID helps individuals and businesses investigate online threats, understand potential exposure, and take appropriate security actions through one unified AI-powered interface."
        />

        {/* Dual Mode Interactive Cards */}
        <div className="mt-16 grid grid-cols-1 gap-7 lg:grid-cols-2">
          {/* PERSONAL MODE */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            onMouseEnter={() => setHovered('personal')}
            onMouseLeave={() => setHovered(null)}
            className={`glass-panel group relative flex flex-col overflow-hidden rounded-3xl p-8 transition-all duration-300 ${
              hovered === 'business'
                ? 'opacity-85'
                : 'border-pink-400/30 hover:border-pink-300/55 hover:shadow-[0_24px_70px_-24px_rgba(244,114,182,0.3)]'
            }`}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-pink-500/14 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
            />

            {/* Header */}
            <div className="relative flex items-center justify-between">
              <div className="inline-flex items-center gap-2 rounded-full border border-pink-400/30 bg-pink-500/10 px-3.5 py-1">
                <UserCheck className="h-3.5 w-3.5 text-pink-300" />
                <span className="font-mono text-[11px] font-semibold tracking-[0.16em] text-pink-200 uppercase">
                  Personal Mode
                </span>
              </div>
              <span className="font-mono text-[11px] text-slate-400">Everyday Protection</span>
            </div>

            <h3 className="relative mt-5 font-display text-2xl font-semibold text-white sm:text-3xl">
              Clear answers for suspicious links, messages &amp; emails
            </h3>
            <p className="relative mt-2.5 text-sm leading-relaxed text-slate-300">
              Designed for individuals who want fast, jargon-free clarity before clicking, replying, or reusing a password.
            </p>

            {/* Animated bespoke SVG illustration */}
            <div className="relative mt-6 overflow-hidden rounded-2xl border border-pink-400/15 bg-[#100a1a]/90 p-5">
              <div className="flex items-center justify-between gap-4">
                <div className="flex flex-col gap-2.5">
                  <div className="flex items-center gap-2.5 rounded-xl border border-pink-400/20 bg-pink-500/[0.08] px-3 py-2 text-xs text-pink-100">
                    <Globe className="h-4 w-4 text-pink-300" />
                    <span>Suspicious URL check</span>
                  </div>
                  <div className="flex items-center gap-2.5 rounded-xl border border-fuchsia-400/20 bg-fuchsia-500/[0.08] px-3 py-2 text-xs text-fuchsia-100">
                    <MailCheck className="h-4 w-4 text-fuchsia-300" />
                    <span>Email exposure check</span>
                  </div>
                  <div className="flex items-center gap-2.5 rounded-xl border border-pink-400/20 bg-pink-500/[0.05] px-3 py-2 text-xs text-slate-200">
                    <MessageSquareWarning className="h-4 w-4 text-pink-300" />
                    <span>Scam message triage</span>
                  </div>
                </div>

                {/* Animated shield visual */}
                <div className="relative hidden h-28 w-28 shrink-0 items-center justify-center sm:flex">
                  <span className="animate-pulse-soft absolute inset-0 rounded-full border border-pink-400/25" />
                  <span className="animate-orbit-slow absolute inset-2 rounded-full border border-dashed border-pink-300/35" />
                  <div className="animate-float-slow flex h-16 w-16 items-center justify-center rounded-2xl border border-pink-300/40 bg-gradient-to-br from-pink-400/25 to-fuchsia-600/20 text-pink-200 shadow-[0_0_28px_rgba(244,114,182,0.25)]">
                    <ShieldCheck className="h-8 w-8" />
                  </div>
                </div>
              </div>
            </div>

            <ul className="relative mt-6 space-y-2.5">
              {PERSONAL_POINTS.map((point) => (
                <li key={point} className="flex items-center gap-3 text-sm text-slate-200">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-pink-300" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* BUSINESS MODE */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            onMouseEnter={() => setHovered('business')}
            onMouseLeave={() => setHovered(null)}
            className={`glass-panel group relative flex flex-col overflow-hidden rounded-3xl p-8 transition-all duration-300 ${
              hovered === 'personal'
                ? 'opacity-85'
                : 'border-purple-400/30 hover:border-purple-300/55 hover:shadow-[0_24px_70px_-24px_rgba(168,85,247,0.32)]'
            }`}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-purple-500/16 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
            />

            {/* Header */}
            <div className="relative flex items-center justify-between">
              <div className="inline-flex items-center gap-2 rounded-full border border-purple-400/35 bg-purple-500/12 px-3.5 py-1">
                <Building2 className="h-3.5 w-3.5 text-purple-300" />
                <span className="font-mono text-[11px] font-semibold tracking-[0.16em] text-purple-200 uppercase">
                  Business Mode
                </span>
              </div>
              <span className="font-mono text-[11px] text-slate-400">Organisational Triage</span>
            </div>

            <h3 className="relative mt-5 font-display text-2xl font-semibold text-white sm:text-3xl">
              Asset visibility, prioritisation &amp; structured reporting
            </h3>
            <p className="relative mt-2.5 text-sm leading-relaxed text-slate-300">
              Built for teams investigating digital assets, credential exposures, and incident response priorities across configured sources.
            </p>

            {/* Animated bespoke visual */}
            <div className="relative mt-6 overflow-hidden rounded-2xl border border-purple-400/15 bg-[#160d24]/90 p-5">
              <div className="flex items-center justify-between gap-4">
                <div className="flex flex-col gap-2.5">
                  <div className="flex items-center gap-2.5 rounded-xl border border-purple-400/20 bg-purple-500/[0.08] px-3 py-2 text-xs text-purple-100">
                    <Building2 className="h-4 w-4 text-purple-300" />
                    <span>Company asset checks</span>
                  </div>
                  <div className="flex items-center gap-2.5 rounded-xl border border-purple-400/20 bg-purple-500/[0.08] px-3 py-2 text-xs text-purple-100">
                    <Sparkles className="h-4 w-4 text-purple-300" />
                    <span>Risk-prioritised AI brief</span>
                  </div>
                  <div className="flex items-center gap-2.5 rounded-xl border border-purple-400/20 bg-purple-500/[0.05] px-3 py-2 text-xs text-slate-200">
                    <FileSpreadsheet className="h-4 w-4 text-purple-300" />
                    <span>Structured security reports</span>
                  </div>
                </div>

                {/* Animated telemetry bars */}
                <div className="relative hidden h-28 w-28 shrink-0 flex-col items-center justify-center rounded-2xl border border-purple-400/25 bg-purple-500/[0.07] p-3.5 sm:flex">
                  <div className="flex h-14 items-end gap-1.5">
                    {[38, 62, 48, 86, 70].map((h, i) => (
                      <motion.span
                        key={i}
                        initial={{ height: '18%' }}
                        animate={{ height: [`${h * 0.55}%`, `${h}%`, `${h * 0.65}%`] }}
                        transition={{
                          duration: 2.6 + i * 0.3,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }}
                        className="w-2.5 rounded-full bg-gradient-to-t from-purple-500 to-pink-300"
                      />
                    ))}
                  </div>
                  <span className="mt-2 font-mono text-[9px] tracking-[0.14em] text-purple-200/80 uppercase">
                    Risk Priority
                  </span>
                </div>
              </div>
            </div>

            <ul className="relative mt-6 space-y-2.5">
              {BUSINESS_POINTS.map((point) => (
                <li key={point} className="flex items-center gap-3 text-sm text-slate-200">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-purple-300" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Honest Scope Note */}
        <p className="mx-auto mt-8 max-w-3xl text-center text-xs leading-relaxed text-slate-400">
          Scope Transparency: TRACEVOID investigates indicators across configured and authorised intelligence sources. It does not claim complete access to the entire dark web or guarantee detection of every breach.
        </p>
      </div>
    </section>
  );
}
