import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView } from 'motion/react';
import {
  AlertCircle,
  ArrowRight,
  ChevronDown,
  ExternalLink,
  FileCheck2,
  FileText,
  Info,
  Mail,
  ShieldAlert,
  TrendingUp,
} from 'lucide-react';
import {
  CASE_STUDIES,
  INDUSTRY_STATS,
  REPORT_WORKFLOW,
  type EvidenceBadge,
  type IndustryStat,
} from '../data/content';
import { SectionHeader } from './SectionHeader';

function badgeStyle(badge: EvidenceBadge): string {
  switch (badge) {
    case 'Reported':
      return 'border-pink-400/30 bg-pink-500/10 text-pink-200';
    case 'Alleged':
      return 'border-amber-400/30 bg-amber-500/10 text-amber-200';
    case 'Preliminary':
      return 'border-purple-400/35 bg-purple-500/12 text-purple-200';
    case 'Potentially Exposed':
      return 'border-fuchsia-400/30 bg-fuchsia-500/10 text-fuchsia-200';
  }
}

function AnimatedStatNumber({ stat }: { stat: IndustryStat }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setDisplay(stat.target);
      return;
    }

    const duration = 1250;
    const start = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(stat.target * eased);
      if (progress < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setDisplay(stat.target);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [isInView, stat.target]);

  const formatted = stat.decimals > 0 ? display.toFixed(stat.decimals) : Math.round(display).toString();

  return (
    <span ref={ref} className="tabular-nums">
      {stat.prefix ?? ''}
      {formatted}
      {stat.suffix}
    </span>
  );
}

export function EvidenceSection() {
  const [expandedId, setExpandedId] = useState<string | null>('sbi');
  const [reportView, setReportView] = useState<'structured' | 'email'>('structured');

  return (
    <section
      id="evidence"
      className="relative overflow-hidden border-t border-pink-400/10 bg-[#08060d] py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="cyber-grid-fine pointer-events-none absolute inset-0 opacity-45 [mask-image:linear-gradient(to_bottom,transparent,black_18%,black_82%,transparent)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[18%] right-0 h-[460px] w-[460px] rounded-full bg-purple-600/10 blur-[140px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          index="02"
          eyebrow="Cybersecurity Threats Are Real. Their Impact Is Real."
          title="The Evidence Behind the Threat"
          description="Real-world incidents and cybersecurity research that explain why TRACEVOID matters."
        />

        {/* Source origin legend — distinguishes research documents, external reports, and sample reports */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="mx-auto mt-8 flex max-w-4xl flex-wrap items-center justify-center gap-3"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-pink-400/20 bg-pink-500/[0.06] px-3 py-1 font-mono text-[10px] tracking-[0.12em] text-pink-200 uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-pink-400" />
            Supplied Research Document
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-purple-400/20 bg-purple-500/[0.06] px-3 py-1 font-mono text-[10px] tracking-[0.12em] text-purple-200 uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-purple-400" />
            External Industry Report
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-fuchsia-400/20 bg-fuchsia-500/[0.06] px-3 py-1 font-mono text-[10px] tracking-[0.12em] text-fuchsia-200 uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-fuchsia-400" />
            TRACEVOID Sample Report
          </span>
        </motion.div>

        {/* PART 1: Four Expandable Case Studies */}
        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {CASE_STUDIES.map((cs, idx) => {
            const isOpen = expandedId === cs.id;
            return (
              <motion.article
                key={cs.id}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{
                  duration: 0.6,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`glass-panel glass-panel-hover flex flex-col overflow-hidden rounded-2xl transition-colors ${
                  isOpen ? 'border-pink-400/35' : ''
                }`}
              >
                <div className="p-6 sm:p-7">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-[11px] font-semibold tracking-[0.18em] text-pink-300">
                        {cs.caseNumber}
                      </span>
                      <span className="text-slate-600">•</span>
                      <span className="text-xs font-medium text-slate-400">{cs.industry}</span>
                    </div>
                    <span className="rounded-md border border-purple-900/80 bg-zinc-950/70 px-2 py-0.5 font-mono text-[10px] text-slate-300">
                      {cs.sourceOrigin}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-2xl font-semibold text-white">
                    {cs.organisation}
                  </h3>

                  {/* Status qualifiers preserving exact accuracy */}
                  <div className="mt-3 flex flex-wrap gap-2">
                    {cs.badges.map((badge) => (
                      <span
                        key={badge}
                        className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-medium tracking-[0.12em] uppercase ${badgeStyle(
                          badge,
                        )}`}
                      >
                        {badge}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 space-y-3">
                    <div>
                      <p className="font-mono text-[10px] tracking-[0.16em] text-slate-400 uppercase">
                        Threat Type
                      </p>
                      <p className="mt-1 text-sm font-medium text-slate-100">{cs.threatType}</p>
                    </div>

                    <div>
                      <p className="font-mono text-[10px] tracking-[0.16em] text-slate-400 uppercase">
                        Key Reported Finding
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-slate-300/95">
                        {cs.keyFinding}
                      </p>
                    </div>

                    <div className="rounded-xl border border-pink-400/15 bg-pink-500/[0.04] p-3.5">
                      <p className="font-mono text-[10px] tracking-[0.16em] text-pink-300 uppercase">
                        What It Teaches Us
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-slate-200">
                        {cs.whatItTeachesUs}
                      </p>
                    </div>
                  </div>

                  {/* Expand / Collapse button */}
                  <button
                    type="button"
                    onClick={() => setExpandedId(isOpen ? null : cs.id)}
                    aria-expanded={isOpen}
                    className="mt-5 inline-flex w-full items-center justify-between rounded-xl border border-purple-900/70 bg-zinc-950/50 px-4 py-2.5 text-xs font-medium text-slate-200 transition-colors hover:border-pink-400/35 hover:text-pink-200 cursor-pointer"
                  >
                    <span>{isOpen ? 'Hide research notes & qualifiers' : 'Expand research notes & qualifiers'}</span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-300 ${isOpen ? 'rotate-180 text-pink-300' : ''}`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                        className="overflow-hidden"
                      >
                        <div className="mt-4 space-y-3 border-t border-purple-950/80 pt-4">
                          <ul className="space-y-2">
                            {cs.expandedDetails.map((detail) => (
                              <li
                                key={detail}
                                className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-300"
                              >
                                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-pink-400/80" />
                                <span>{detail}</span>
                              </li>
                            ))}
                          </ul>

                          {cs.disclaimer && (
                            <div className="flex items-start gap-2.5 rounded-xl border border-amber-400/35 bg-amber-500/10 p-3.5 text-xs leading-relaxed text-amber-100">
                              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                              <p>{cs.disclaimer}</p>
                            </div>
                          )}

                          <p className="font-mono text-[10px] leading-relaxed text-slate-400">
                            Source reference: {cs.sourceLabel}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Evidence Accuracy Notice */}
        <div className="mt-6 flex items-start gap-3 rounded-2xl border border-purple-950/90 bg-[#110b1c]/75 px-5 py-3.5 text-xs leading-relaxed text-slate-400">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-pink-400/80" />
          <p>
            All case studies above preserve qualifiers such as <strong className="text-slate-200">reported</strong>,{' '}
            <strong className="text-slate-200">alleged</strong>, <strong className="text-slate-200">potentially exposed</strong>, and{' '}
            <strong className="text-slate-200">preliminary</strong>. Supplied research summaries are non-official secondary documents prepared for hackathon presentation and contain no leaked or private personal data.
          </p>
        </div>

        {/* PART 2: The Bigger Cybersecurity Picture (Industry Statistics) */}
        <div className="mt-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-start justify-between gap-4 border-b border-purple-950/80 pb-6 md:flex-row md:items-end"
          >
            <div>
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-purple-400/25 bg-purple-500/10 px-3 py-1">
                <TrendingUp className="h-3.5 w-3.5 text-purple-300" />
                <span className="font-mono text-[10px] tracking-[0.16em] text-purple-200 uppercase">
                  External Industry Reports
                </span>
              </div>
              <h3 className="font-display text-2xl font-semibold text-white sm:text-3xl">
                The Bigger Cybersecurity Picture
              </h3>
            </div>
            <p className="max-w-md text-xs leading-relaxed text-slate-400">
              Verified figures cited from the supplied TRACEVOID pitch materials, with direct links to each published source.
            </p>
          </motion.div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {INDUSTRY_STATS.map((stat, idx) => {
              const barColor =
                stat.accent === 'violet'
                  ? 'from-purple-400 to-purple-400'
                  : stat.accent === 'sky'
                    ? 'from-fuchsia-400 to-pink-300'
                    : 'from-pink-400 to-fuchsia-400';
              return (
                <motion.div
                  key={stat.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  className="glass-panel glass-panel-hover flex flex-col rounded-2xl p-6"
                >
                  <span className="w-fit rounded-full border border-purple-900/80 bg-zinc-950/70 px-2.5 py-0.5 font-mono text-[10px] tracking-[0.12em] text-slate-300 uppercase">
                    {stat.scopeBadge}
                  </span>

                  <p className="mt-5 font-display text-4xl font-bold tracking-tight text-white sm:text-[2.7rem]">
                    <AnimatedStatNumber stat={stat} />
                  </p>

                  <h4 className="mt-2 font-display text-base font-semibold text-pink-100">
                    {stat.headline}
                  </h4>

                  <p className="mt-2.5 text-xs leading-relaxed text-slate-300/90">
                    {stat.description}
                  </p>

                  {/* Clean relative infographic meter (not a cross-stat comparison) */}
                  <div className="mt-5 h-1.5 w-full overflow-hidden rounded-full bg-purple-950/90">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${stat.visualPercent}%` }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{ duration: 1.1, delay: 0.2 + idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
                      className={`h-full rounded-full bg-gradient-to-r ${barColor}`}
                    />
                  </div>

                  <div className="mt-auto pt-5">
                    <a
                      href={stat.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-[11px] text-pink-300/90 transition-colors hover:text-pink-200 hover:underline"
                    >
                      <span>{stat.sourceName}</span>
                      <ExternalLink className="h-3 w-3 shrink-0" />
                    </a>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <p className="mt-5 text-center font-mono text-[11px] leading-relaxed text-slate-400">
            Methodology Note: These figures come from independent reports with different scopes, regions, and methodologies (national incident counts, reviewed breach vectors, and global average breach cost) and should not be directly compared.
          </p>
        </div>

        {/* PART 3: Report Generation — TRACEVOID Product Capability */}
        <div className="mt-24">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
            className="glass-panel overflow-hidden rounded-3xl p-6 sm:p-10"
          >
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-fuchsia-400/25 bg-fuchsia-500/10 px-3 py-1">
                  <FileCheck2 className="h-3.5 w-3.5 text-fuchsia-300" />
                  <span className="font-mono text-[10px] tracking-[0.16em] text-fuchsia-200 uppercase">
                    TRACEVOID Sample Report • Product Capability
                  </span>
                </div>
                <h3 className="font-display text-2xl font-semibold text-white sm:text-3xl">
                  From Threat Detection to Structured Incident Reports
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  TRACEVOID doesn’t stop at spotting indicators. It helps turn available evidence into a clear incident report or an authorised email draft for your IT/security team—always reviewed by humans before action.
                </p>
              </div>

              {/* View switcher */}
              <div className="inline-flex w-fit rounded-xl border border-purple-900/80 bg-[#090610] p-1">
                <button
                  type="button"
                  onClick={() => setReportView('structured')}
                  className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer ${
                    reportView === 'structured'
                      ? 'bg-pink-500/20 text-pink-200 border border-pink-400/30'
                      : 'text-slate-400 hover:text-slate-200 border border-transparent'
                  }`}
                >
                  <FileText className="h-3.5 w-3.5" />
                  Structured Report
                </button>
                <button
                  type="button"
                  onClick={() => setReportView('email')}
                  className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer ${
                    reportView === 'email'
                      ? 'bg-purple-500/20 text-purple-200 border border-purple-400/30'
                      : 'text-slate-400 hover:text-slate-200 border border-transparent'
                  }`}
                >
                  <Mail className="h-3.5 w-3.5" />
                  IT Email Draft
                </button>
              </div>
            </div>

            {/* Sample Report Card Preview */}
            <div className="mt-8 rounded-2xl border border-pink-400/20 bg-[#090610]/90 p-5 sm:p-7">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-purple-950 pb-4">
                <div className="flex items-center gap-2.5">
                  <ShieldAlert className="h-4.5 w-4.5 text-pink-300" />
                  <span className="font-mono text-xs font-semibold tracking-[0.14em] text-white uppercase">
                    Illustrative Example — No Real or Leaked Data
                  </span>
                </div>
                <span className="rounded-full border border-amber-400/30 bg-amber-500/10 px-3 py-0.5 font-mono text-[10px] font-medium tracking-[0.14em] text-amber-200 uppercase">
                  Status: Suspected • Pending Human Review
                </span>
              </div>

              <AnimatePresence mode="wait">
                {reportView === 'structured' ? (
                  <motion.div
                    key="structured"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25 }}
                    className="grid grid-cols-1 gap-4 text-xs sm:grid-cols-2 lg:grid-cols-3"
                  >
                    {[
                      { label: 'Organisation Name', value: 'Example Org Pvt. Ltd. (Illustrative)' },
                      { label: 'Affected Account / Asset', value: 'security-demo@example.invalid (Placeholder)' },
                      { label: 'Threat Category', value: 'Potential Credential Exposure & Phishing Risk' },
                      { label: 'Detection Date', value: '2026-12-26 (Sample timestamp)' },
                      { label: 'Risk Level', value: 'Medium–High (Preliminary triage priority)' },
                      { label: 'Intelligence Source', value: 'Configured OSINT (XposedOrNot / DNS / TLS)' },
                      {
                        label: 'Evidence Summary',
                        value:
                          'Configured exposure check returned a reported historical indicator. No active intrusion is confirmed without internal log review.',
                        span: true,
                      },
                      { label: 'Investigation Status', value: 'Preliminary — Awaiting IT Verification' },
                      {
                        label: 'Recommended Actions',
                        value:
                          '1) Verify account activity logs 2) Rotate password if active 3) Enable MFA 4) Revoke unused sessions.',
                        span: true,
                      },
                      {
                        label: 'Reporting Destination',
                        value: 'Authorised Internal IT / Security Team',
                      },
                    ].map((field) => (
                      <div
                        key={field.label}
                        className={`rounded-xl border border-purple-950/90 bg-[#140d22]/75 p-3.5 ${
                          field.span ? 'sm:col-span-2 lg:col-span-2' : ''
                        }`}
                      >
                        <p className="font-mono text-[10px] tracking-[0.14em] text-pink-300/80 uppercase">
                          {field.label}
                        </p>
                        <p className="mt-1.5 leading-relaxed text-slate-200">{field.value}</p>
                      </div>
                    ))}
                  </motion.div>
                ) : (
                  <motion.div
                    key="email"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-3 font-mono text-xs leading-relaxed text-slate-200"
                  >
                    <div className="grid grid-cols-1 gap-2 rounded-xl border border-purple-950 bg-[#140d22]/70 p-4 sm:grid-cols-[120px_1fr]">
                      <span className="text-slate-400">To:</span>
                      <span className="text-pink-200">it-security@example.invalid (Authorised Team)</span>
                      <span className="text-slate-400">Subject:</span>
                      <span className="text-white">
                        [Preliminary Review] Potential Credential Exposure Indicator — security-demo@example.invalid
                      </span>
                    </div>
                    <div className="rounded-xl border border-purple-950 bg-[#140d22]/70 p-5 text-slate-300 space-y-3">
                      <p>Hello Security Team,</p>
                      <p>
                        During a routine check using configured TRACEVOID intelligence integrations (XposedOrNot / live DNS &amp; TLS metadata), a <span className="text-amber-200">potential</span> exposure indicator was flagged for <span className="text-white">security-demo@example.invalid</span> on 2026-12-26.
                      </p>
                      <p>
                        <span className="text-pink-200">Important Qualifier:</span> This finding is preliminary and does <strong className="text-white">not</strong> confirm active unauthorised access. Please validate against internal authentication logs before escalation.
                      </p>
                      <p>
                        <span className="text-pink-200">Suggested Next Steps:</span> Review recent sign-in activity, confirm MFA enforcement, and rotate credentials if the indicator matches an active account.
                      </p>
                      <p className="text-slate-400">— Prepared as a human-review draft by TRACEVOID</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <p className="mt-4 text-[11px] leading-relaxed text-slate-400">
                Accuracy Guardrail: Reports are generated strictly from available evidence and configured integrations. TRACEVOID does not invent findings, claim complete dark-web visibility, or label a suspected indicator as confirmed.
              </p>
            </div>

            {/* 6-step Reporting Workflow */}
            <div className="mt-8">
              <p className="mb-4 font-mono text-[11px] tracking-[0.18em] text-pink-300 uppercase">
                Evidence-to-Action Reporting Workflow
              </p>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-6">
                {REPORT_WORKFLOW.map((item, idx) => (
                  <div
                    key={item.step}
                    className="relative flex flex-col justify-between rounded-xl border border-pink-400/15 bg-[#120b1e]/80 p-3.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] font-semibold text-pink-300">
                        {item.step}
                      </span>
                      {idx < REPORT_WORKFLOW.length - 1 && (
                        <ArrowRight className="hidden h-3 w-3 text-pink-400/60 lg:block" />
                      )}
                    </div>
                    <p className="mt-2 font-display text-sm font-semibold text-white">
                      {item.label}
                    </p>
                    <p className="mt-1 text-[11px] leading-snug text-slate-400">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
