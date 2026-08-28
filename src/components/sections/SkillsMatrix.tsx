import React, { useState } from 'react';
import { SectionHeading } from '../common/SectionHeading';
import { skillCategories } from '../../data/portfolioData';
import { useSound } from '../../context/SoundContext';
import { ChevronRight } from 'lucide-react';

export const SkillsMatrix: React.FC = () => {
  const { playClick, playHover } = useSound();
  const [activeCategoryIdx, setActiveCategoryIdx] = useState<number>(0);

  const activeCategory = skillCategories[activeCategoryIdx] || skillCategories[0];

  return (
    <section id="skills" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10 relative">
      <SectionHeading
        chapterNumber="02"
        chapterTitle="skills"
        title="CORE TECHNICAL SKILLS"
        subtitle="Directly applied technologies in Java backend engineering, REST APIs, databases, and problem solving."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Domain Selector Tree (4 cols) */}
        <div className="lg:col-span-4 space-y-2 font-mono">
          <span className="text-[11px] text-warm-muted uppercase tracking-widest block mb-3">
            TECHNICAL DOMAINS:
          </span>
          {skillCategories.map((cat, idx) => {
            const isActive = activeCategoryIdx === idx;
            return (
              <button
                key={idx}
                onClick={() => {
                  playClick();
                  setActiveCategoryIdx(idx);
                }}
                onMouseEnter={playHover}
                className={`w-full text-left p-4 rounded-xl transition-all duration-200 flex items-center justify-between cursor-pointer border ${
                  isActive
                    ? 'bg-graphite border-accent-rust/60 text-warm-white shadow-lg'
                    : 'bg-obsidian hover:bg-graphite/60 border-charcoal-border text-warm-stone'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className={`text-xs ${isActive ? 'text-accent-rust font-bold' : 'text-warm-muted'}`}>
                    0{idx + 1}
                  </span>
                  <span className="text-xs font-semibold uppercase">{cat.title}</span>
                </div>
                <ChevronRight className={`w-4 h-4 transition-transform ${isActive ? 'text-accent-rust translate-x-1' : 'text-warm-muted'}`} />
              </button>
            );
          })}
        </div>

        {/* Right Column: Deep Technical Inspection Node (8 cols) */}
        <div className="lg:col-span-8 bg-graphite border border-charcoal-border rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-charcoal-border">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono text-accent-rust font-bold">
                  02.{activeCategory.chapterNumber} —
                </span>
                <h3 className="text-lg sm:text-xl font-display font-bold text-warm-white uppercase">
                  {activeCategory.title}
                </h3>
              </div>
              <p className="text-xs text-warm-stone mt-1">
                {activeCategory.description}
              </p>
            </div>
            <span className="px-2.5 py-1 rounded bg-obsidian border border-charcoal-border text-[10px] font-mono text-warm-stone shrink-0">
              {activeCategory.skills.length} VERIFIED MODULES
            </span>
          </div>

          {/* Technical Tree Map List */}
          <div className="space-y-4">
            {activeCategory.skills.map((skill, sIdx) => (
              <div
                key={sIdx}
                className="p-4 sm:p-5 rounded-xl bg-obsidian border border-charcoal-border space-y-3 hover:border-warm-muted transition-colors"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <div className="flex items-center gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-accent-rust" />
                    <h4 className="text-sm font-bold text-warm-white font-mono">
                      {skill.name}
                    </h4>
                  </div>
                  {skill.usageContext && (
                    <span className="text-[11px] font-mono text-warm-muted">
                      {skill.usageContext}
                    </span>
                  )}
                </div>

                {/* Sub-Concepts Chips */}
                {skill.subConcepts && (
                  <div className="space-y-1.5">
                    <span className="text-[10px] font-mono text-warm-muted uppercase tracking-wider block">
                      CORE CONCEPTS:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {skill.subConcepts.map((concept, cIdx) => (
                        <span
                          key={cIdx}
                          className="px-2.5 py-1 rounded text-[10px] font-mono bg-charcoal text-warm-stone border border-charcoal-border hover:border-accent-rust/40 transition-colors"
                        >
                          {concept}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Verified Project Association */}
                {skill.usedIn && (
                  <div className="pt-2.5 border-t border-charcoal-border/70 flex items-center justify-between text-[11px] font-mono">
                    <span className="text-warm-muted uppercase text-[10px] tracking-wider">USED IN:</span>
                    <span className="text-accent-rust font-semibold">{skill.usedIn}</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
