import { motion } from 'motion/react';
import { TEAM_MEMBERS } from '../data/content';
import { SectionHeader } from './SectionHeader';

export function TeamSection() {
  return (
    <section
      id="team"
      className="relative overflow-hidden border-t border-pink-400/10 bg-[#0c0814] py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 h-[380px] w-[380px] rounded-full bg-purple-600/10 blur-[130px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          index="09"
          eyebrow="Team • Unknown Variables"
          title="The Minds Behind TRACEVOID."
          description="Built collaboratively for the Threat Intelligence & Credential Defense track by Team Unknown Variables."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TEAM_MEMBERS.map((member, idx) => (
            <motion.article
              key={member.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.58, delay: idx * 0.09 }}
              whileHover={{ y: -6 }}
              className="glass-panel glass-panel-hover group flex flex-col items-center rounded-3xl p-8 text-center"
            >
              {/* Clean geometric placeholder monogram — no invented roles/achievements/socials */}
              <div className="relative flex h-24 w-24 items-center justify-center">
                <span
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full border border-pink-400/20 transition-transform duration-500 group-hover:scale-105 group-hover:border-pink-300/45"
                />
                <div
                  className={`flex h-20 w-20 items-center justify-center rounded-full border border-white/10 bg-gradient-to-br ${member.gradient} shadow-[0_0_28px_rgba(244,114,182,0.12)]`}
                >
                  <span className="font-display text-2xl font-bold tracking-wider text-white">
                    {member.initials}
                  </span>
                </div>
              </div>

              <h3 className="mt-6 font-display text-xl font-semibold text-white">
                {member.name}
              </h3>

              <p className="mt-2 font-mono text-[10px] tracking-[0.2em] text-pink-300/80 uppercase">
                Unknown Variables
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
