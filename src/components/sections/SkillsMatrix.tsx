import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeading } from '../common/SectionHeading';
import { skillCategories } from '../../data/portfolioData';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export const SkillsMatrix: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="skills" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10 relative">
      <SectionHeading
        chapterNumber="03"
        chapterTitle="skills"
        title="Technical Capabilities"
        subtitle="Core technologies I use to design, build, and test Java backend and full-stack applications."
      />

      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.5 }}
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        {skillCategories.map((category) => (
          <div
            key={category.title}
            className="poster-card p-6 sm:p-8 flex flex-col justify-between space-y-5"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-hairline">
                <div className="flex items-center gap-2.5">
                  <span className="text-xs font-mono font-bold text-bronze">
                    {category.chapterNumber}
                  </span>
                  <h3 className="text-lg font-display font-bold text-chalk tracking-tight">
                    {category.title}
                  </h3>
                </div>
                <span className="text-[11px] font-mono text-chalk-dim">
                  {category.skills.length} skills
                </span>
              </div>

              <p className="text-xs sm:text-sm text-chalk-ash leading-relaxed">
                {category.description}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                {category.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="p-3 rounded-xl bg-stage border border-hairline hover:border-bronze/50 transition-colors"
                  >
                    <div className="text-xs font-mono font-semibold text-chalk">
                      {skill.name}
                    </div>
                    <div className="text-[11px] text-chalk-ash mt-0.5 leading-snug">
                      {skill.context}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </motion.div>
    </section>
  );
};
