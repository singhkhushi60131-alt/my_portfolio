import { motion } from 'motion/react';
import type { PortfolioData } from '../data/portfolioData';

interface AboutSectionProps {
  about: PortfolioData['about'];
}

export default function AboutSection({ about }: AboutSectionProps) {
  return (
    <section id="about" className="py-20 sm:py-24 border-b border-slate-800/60">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="text-sm font-medium text-blue-400 mb-3">01. About Me</p>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white max-w-3xl mb-12">
            {about.heading}
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Narrative Prose */}
            <div className="lg:col-span-7 space-y-5 text-[15px] sm:text-base leading-relaxed text-slate-300">
              {about.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {/* Structured Focus Summary (no nested cards, clean hairline dividers) */}
            <div className="lg:col-span-5 glass-surface rounded-2xl p-6 sm:p-7">
              <h3 className="font-display text-lg font-semibold text-white mb-5">
                Engineering Focus
              </h3>
              <dl className="divide-y divide-slate-800/80">
                {about.focusAreas.map((item) => (
                  <div key={item.label} className="py-4 first:pt-0 last:pb-0">
                    <dt className="text-xs font-medium text-slate-400 mb-1">{item.label}</dt>
                    <dd className="text-sm font-medium text-slate-100 leading-snug">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
