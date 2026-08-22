import React from 'react';
import { SectionHeading } from '../common/SectionHeading';
import { GlassCard } from '../common/GlassCard';
import { education, certifications, achievements } from '../../data/portfolioData';
import { GraduationCap, Award, BookOpen, MapPin, CheckCircle } from 'lucide-react';
import { useSound } from '../../context/SoundContext';

export const Education: React.FC = () => {
  const { playClick, playHover } = useSound();

  return (
    <section id="education" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10 relative">
      <SectionHeading
        chapterNumber="06"
        chapterTitle="FOUNDATIONS"
        title="Academic Foundations"
        subtitle="Formal academic grounding in Information Technology, complemented by certifications and technical milestones."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Education Degree Details (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          {education.map((edu) => (
            <GlassCard key={edu.id} className="p-6 sm:p-8">
              {/* Header */}
              <div className="flex items-start gap-4 mb-4">
                <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 text-primary-400 shrink-0">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <h3 className="text-lg sm:text-xl font-bold text-white">
                      {edu.degree}
                    </h3>
                    <span className="text-xs font-mono text-slate-400">{edu.period}</span>
                  </div>
                  <p className="text-sm text-primary-300 font-medium mt-0.5">
                    {edu.institution}
                  </p>
                  <p className="text-xs text-slate-400 mt-1 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-slate-500" />
                    {edu.location}
                  </p>
                </div>
              </div>

              {/* Key Highlights */}
              <div className="space-y-2 mb-6">
                <span className="text-xs font-mono text-slate-400 uppercase tracking-wider block">
                  Academic Highlights:
                </span>
                <ul className="space-y-1.5 text-xs text-slate-300">
                  {edu.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle className="w-3.5 h-3.5 text-primary-400 shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Relevant Coursework */}
              <div className="pt-4 border-t border-slate-800/80">
                <div className="flex items-center gap-2 text-xs font-mono text-slate-400 uppercase tracking-wider mb-3">
                  <BookOpen className="w-4 h-4 text-primary-400" />
                  <span>Relevant Engineering Coursework:</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {edu.relevantCoursework.map((course, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-1 rounded-lg text-xs font-mono bg-slate-900 text-slate-300 border border-slate-800"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </GlassCard>
          ))}

          {/* Achievements Block */}
          <GlassCard className="p-6">
            <div className="flex items-center gap-2 text-primary-400 font-bold text-sm uppercase tracking-wider mb-4">
              <Award className="w-5 h-5" />
              <span>Technical Milestones</span>
            </div>
            <div className="space-y-4">
              {achievements.map((ach) => (
                <div key={ach.id} className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800/80">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="text-sm font-bold text-white">{ach.title}</h4>
                    {ach.highlightBadge && (
                      <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-primary-500/10 text-primary-300 border border-primary-500/30">
                        {ach.highlightBadge}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-400 mt-1">{ach.description}</p>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>

        {/* Right Column: Certifications (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2 mb-2">
            <Award className="w-4 h-4 text-primary-400" />
            <span>Verified Certifications</span>
          </h3>

          {certifications.map((cert) => (
            <GlassCard key={cert.id} className="p-5">
              <div className="flex items-start justify-between gap-2 mb-2">
                <h4 className="text-sm font-bold text-white leading-snug">
                  {cert.title}
                </h4>
              </div>

              <p className="text-xs text-primary-300 font-medium">
                {cert.issuer}
              </p>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {cert.skills.map((skill, i) => (
                  <span
                    key={i}
                    className="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-900 text-slate-400 border border-slate-800"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
};
