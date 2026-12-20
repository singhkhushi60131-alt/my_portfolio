import { GraduationCap } from 'lucide-react';
import { motion } from 'motion/react';
import type { EducationItem } from '../data/portfolioData';

interface EducationSectionProps {
  education: EducationItem[];
}

export default function EducationSection({ education }: EducationSectionProps) {
  return (
    <section id="education" className="py-20 sm:py-24 border-b border-slate-800/60">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <p className="text-sm font-medium text-blue-400 mb-3">03. Education</p>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white">
            Academic timeline
          </h2>
        </div>

        <div className="relative pl-6 sm:pl-10 space-y-6">
          {/* Hairline Timeline Spine */}
          <div
            aria-hidden="true"
            className="absolute left-2.5 sm:left-4 top-2 bottom-2 w-px bg-gradient-to-b from-blue-500/70 via-indigo-500/40 to-slate-800"
          />

          {education.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.4,
                delay: idx * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="relative"
            >
              {/* Timeline Node Marker */}
              <div
                aria-hidden="true"
                className="absolute -left-[22px] sm:-left-[32px] top-6 w-4 h-4 rounded-full bg-[#06080F] border-2 border-blue-400 flex items-center justify-center"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
              </div>

              <div className="glass-surface glass-surface-hover rounded-2xl p-6 sm:p-7">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-3">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-slate-400 mb-1.5">
                      <GraduationCap className="w-4 h-4 text-blue-400" aria-hidden="true" />
                      <span className="font-mono tabular-nums">{item.period}</span>
                    </div>
                    <h3 className="font-display text-xl font-bold text-white">
                      {item.degree}
                    </h3>
                    <p className="text-sm sm:text-base font-medium text-blue-300/90 mt-1">
                      {item.institution}
                    </p>
                  </div>

                  <div className="sm:text-right shrink-0">
                    <div className="text-xs text-slate-400">{item.scoreLabel}</div>
                    <div className="font-mono text-base font-semibold tabular-nums text-white mt-0.5">
                      {item.scoreValue}
                    </div>
                  </div>
                </div>

                {item.details && (
                  <p className="text-sm leading-relaxed text-slate-300">{item.details}</p>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
