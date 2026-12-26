import { motion } from 'motion/react';
import { Code2, Cpu, Server, Shield } from 'lucide-react';
import { TECH_STACK } from '../data/content';
import { SectionHeader } from './SectionHeader';

function TechGlyph({ name, monogram }: { name: string; monogram: string }) {
  switch (name) {
    case 'React':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5 text-pink-300" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
          <circle cx="12" cy="12" r="2" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="9" ry="3.6" />
          <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(120 12 12)" />
        </svg>
      );
    case 'Tailwind CSS':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5 text-fuchsia-300" fill="currentColor" aria-hidden="true">
          <path d="M12 6.5c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.09 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.91-1.35C15.61 7.65 14.5 6.5 12 6.5zM7 12.5c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.91 1.35.98 1 2.09 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.61 13.65 9.5 12.5 7 12.5z" />
        </svg>
      );
    case 'Vite':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5 text-purple-300" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 5l8 15 8-15-8 2.5L4 5z" />
          <path d="M13 3l-2.5 6h3.5L11 15" stroke="#f472b6" />
        </svg>
      );
    case 'Node.js':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5 text-emerald-300" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <path d="M12 3l8 4.6v8.8L12 21l-8-4.6V7.6L12 3z" />
          <path d="M9.5 14.5v-5l5 5v-5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'TypeScript':
      return (
        <span className="flex h-6 w-6 items-center justify-center rounded-md bg-fuchsia-500/20 font-mono text-[10px] font-bold text-fuchsia-300">
          TS
        </span>
      );
    default:
      return (
        <span className="font-mono text-[11px] font-semibold tracking-wider text-pink-200">
          {monogram}
        </span>
      );
  }
}

const CATEGORY_META = {
  frontend: { icon: Code2, border: 'border-pink-400/25', pill: 'text-pink-300 bg-pink-500/10 border-pink-400/25' },
  backend: { icon: Server, border: 'border-purple-400/25', pill: 'text-purple-300 bg-purple-500/10 border-purple-400/25' },
  ai: { icon: Cpu, border: 'border-fuchsia-400/25', pill: 'text-fuchsia-300 bg-fuchsia-500/10 border-fuchsia-400/25' },
  security: { icon: Shield, border: 'border-emerald-400/25', pill: 'text-emerald-300 bg-emerald-500/10 border-emerald-400/25' },
} as const;

export function TechStackSection() {
  return (
    <section
      id="tech-stack"
      className="relative overflow-hidden border-t border-pink-400/10 bg-[#0c0814] py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="cyber-grid pointer-events-none absolute inset-0 opacity-35 [mask-image:linear-gradient(to_bottom,transparent,black_20%,black_80%,transparent)]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          index="07"
          eyebrow="Technology Stack"
          title="Built With Modern Technology."
          description="Our actual engineering stack across frontend, runtime, AI reasoning, and configured OSINT security APIs—with optional integrations clearly marked."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {TECH_STACK.map((category, idx) => {
            const meta = CATEGORY_META[category.id as keyof typeof CATEGORY_META];
            const Icon = meta.icon;
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: idx * 0.08 }}
                className={`glass-panel rounded-3xl p-6 sm:p-7 ${meta.border} ${
                  category.id === 'security' ? 'lg:col-span-2' : ''
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-purple-950/80 pb-4">
                  <div className="flex items-center gap-3">
                    <span className={`flex h-10 w-10 items-center justify-center rounded-xl border ${meta.pill}`}>
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="font-display text-xl font-semibold text-white">
                        {category.label}
                      </h3>
                      <p className="text-xs text-slate-400">{category.description}</p>
                    </div>
                  </div>
                  <span className="font-mono text-[10px] tracking-[0.16em] text-slate-400 uppercase">
                    {category.items.length} Technologies
                  </span>
                </div>

                <div
                  className={`mt-5 grid gap-3 ${
                    category.id === 'security'
                      ? 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4'
                      : category.id === 'ai'
                        ? 'grid-cols-1 sm:grid-cols-2'
                        : 'grid-cols-2 sm:grid-cols-3'
                  }`}
                >
                  {category.items.map((item, i) => (
                    <motion.div
                      key={item.name}
                      initial={{ opacity: 0, scale: 0.94 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.35, delay: 0.05 + i * 0.03 }}
                      whileHover={{ y: -2 }}
                      className={`flex items-center gap-3 rounded-xl border p-3 transition-colors ${
                        item.optional
                          ? 'border-dashed border-amber-400/35 bg-amber-500/[0.04]'
                          : 'border-purple-950/90 bg-[#120b1e]/80 hover:border-pink-400/35'
                      }`}
                    >
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-purple-900/70 bg-[#090610]">
                        <TechGlyph name={item.name} monogram={item.monogram} />
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-xs font-semibold text-white">
                          {item.name}
                        </p>
                        {item.note && (
                          <p
                            className={`mt-0.5 text-[10px] leading-tight ${
                              item.optional ? 'text-amber-200/90' : 'text-slate-400'
                            }`}
                          >
                            {item.note}
                          </p>
                        )}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        <p className="mx-auto mt-6 max-w-3xl text-center font-mono text-[11px] leading-relaxed text-slate-400">
          Transparency Note: Optional integrations (VirusTotal, Google Safe Browsing) are NOT active unless explicitly configured with valid API credentials.
        </p>
      </div>
    </section>
  );
}
