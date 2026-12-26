import { motion } from 'motion/react';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  index?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'center',
  index,
}: SectionHeaderProps) {
  const isCenter = align === 'center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className={`max-w-3xl ${isCenter ? 'mx-auto text-center' : 'text-left'}`}
    >
      <div
        className={`mb-4 inline-flex items-center gap-2.5 rounded-full border border-pink-400/20 bg-pink-500/[0.06] px-3.5 py-1.5 backdrop-blur-md ${
          isCenter ? 'mx-auto' : ''
        }`}
      >
        {index ? (
          <span className="font-mono text-[11px] font-semibold tracking-wider text-pink-300">
            {index}
          </span>
        ) : (
          <span className="h-1.5 w-1.5 rounded-full bg-pink-400 shadow-[0_0_8px_#f472b6]" />
        )}
        <span className="font-mono text-[11px] font-medium tracking-[0.18em] text-pink-200/90 uppercase">
          {eyebrow}
        </span>
      </div>

      <h2 className="font-display text-3xl font-semibold tracking-[-0.025em] text-white sm:text-4xl lg:text-[2.85rem] lg:leading-[1.12]">
        {title}
      </h2>

      {description && (
        <p className="mt-4 text-base leading-relaxed text-slate-300/90 sm:text-lg">
          {description}
        </p>
      )}
    </motion.div>
  );
}
