import { useState } from 'react';
import { Code2, Database, Globe, Wrench } from 'lucide-react';
import { motion } from 'motion/react';
import type { SkillCategory, SkillItem } from '../data/portfolioData';

interface SkillsSectionProps {
  skills: SkillItem[];
}

type FilterOption = 'All' | SkillCategory;

const filterOptions: Array<{ label: FilterOption; fullLabel: string }> = [
  { label: 'All', fullLabel: 'All Skills' },
  { label: 'Languages', fullLabel: 'Programming Languages' },
  { label: 'Web', fullLabel: 'Web Technologies' },
  { label: 'Database', fullLabel: 'Databases' },
  { label: 'Tools', fullLabel: 'Tools & Platforms' },
];

const categoryIcons: Record<SkillCategory, typeof Code2> = {
  Languages: Code2,
  Web: Globe,
  Database: Database,
  Tools: Wrench,
};

export default function SkillsSection({ skills }: SkillsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<FilterOption>('All');

  const filteredSkills =
    activeCategory === 'All'
      ? skills
      : skills.filter((skill) => skill.category === activeCategory);

  return (
    <section id="skills" className="py-20 sm:py-24 border-b border-slate-800/60">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-sm font-medium text-blue-400 mb-3">02. Technical Skills</p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white">
              Core languages, frameworks & tooling
            </h2>
          </div>

          {/* Interactive Category Filter Segmented Bar */}
          <div
            role="tablist"
            aria-label="Filter technical skills by category"
            className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl glass-surface"
          >
            {filterOptions.map((option) => {
              const isSelected = activeCategory === option.label;
              return (
                <button
                  key={option.label}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(option.label)}
                  className={`min-h-[38px] px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                    isSelected
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Skill Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {filteredSkills.map((skill, idx) => {
            const Icon = categoryIcons[skill.category];
            const clampedScore = Math.max(0, Math.min(100, skill.proficiency));
            return (
              <motion.div
                key={skill.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.35,
                  delay: Math.min(idx * 0.03, 0.25),
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="glass-surface glass-surface-hover rounded-xl p-5 flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-3">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <Icon className="w-4 h-4 text-blue-400 shrink-0" aria-hidden="true" />
                      <h3 className="font-display text-base font-semibold text-white truncate">
                        {skill.name}
                      </h3>
                    </div>
                    <span className="font-mono text-xs tabular-nums text-slate-300 shrink-0">
                      {clampedScore}%
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-slate-400">{skill.focus}</p>
                </div>

                <div className="space-y-1.5">
                  <div className="h-1.5 w-full rounded-full bg-slate-800/90 overflow-hidden">
                    <motion.div
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: clampedScore / 100 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                      style={{ transformOrigin: 'left' }}
                      className="h-full w-full rounded-full bg-gradient-to-r from-blue-500 via-sky-400 to-indigo-400"
                    />
                  </div>
                  <div className="text-[11px] text-slate-400">{skill.category}</div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
