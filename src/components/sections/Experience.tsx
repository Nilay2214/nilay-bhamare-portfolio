import React from 'react';
import { SectionHeading } from '../common/SectionHeading';
import { experiences, education, personalInfo } from '../../data/portfolioData';
import { Briefcase, GraduationCap, Compass, Target, CheckCircle2 } from 'lucide-react';

export const Experience: React.FC = () => {
  const journeyTimeline = [
    {
      year: '2023',
      title: 'B.E. Information Technology & Core CS Foundations',
      desc: 'Commenced B.E. Information Technology at Zeal College of Engineering and Research, Pune (SPPU). Mastered Core Java, OOP principles, and Data Structures & Algorithms.',
      isCurrent: false,
    },
    {
      year: '2024',
      title: 'Full-Stack Developer Internship — Kiran Academy',
      desc: 'Completed a 6-month Full-Stack Developer internship delivering web features, Spring Boot RESTful services, and database persistence in MySQL.',
      isCurrent: false,
    },
    {
      year: '2025',
      title: 'Full-Stack Platforms & AI Systems Development',
      desc: 'Developed CampusJobs placement portal and EduFlow AI assistant while solving algorithmic problems across coding platforms.',
      isCurrent: false,
    },
    {
      year: '2027',
      title: 'Final-Year Degree Completion & Software Development',
      desc: 'Graduating as B.E. Information Technology engineer, prepared for full-time Software Developer & Backend Engineer roles.',
      isCurrent: true,
    },
  ];

  return (
    <section id="journey" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10 relative">
      <SectionHeading
        chapterNumber="06"
        chapterTitle="JOURNEY"
        title="THE JOURNEY"
        subtitle="Chronological milestones in software engineering, academic foundations, and practical technical roles."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left Column: Interactive Progressive Timeline & Experience (7 cols) */}
        <div className="lg:col-span-7 space-y-10">
          {/* Visual Milestone Track */}
          <div className="surface-card p-6 sm:p-7 space-y-6">
            <h3 className="text-xs font-mono text-warm-muted uppercase tracking-wider flex items-center gap-2">
              <Compass className="w-3.5 h-3.5 text-accent-amber" />
              <span>Engineering Milestone Progression</span>
            </h3>

            <div className="relative pl-6 space-y-8 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-[2px] before:bg-gradient-to-b before:from-charcoal-border before:via-accent-blue/40 before:to-accent-amber">
              {journeyTimeline.map((item, idx) => (
                <div key={idx} className="relative group">
                  {/* Timeline Node Dot */}
                  <span
                    className={`absolute -left-6 top-1.5 w-3 h-3 rounded-full border-2 transition-all ${
                      item.isCurrent
                        ? 'bg-accent-amber border-obsidian ring-4 ring-accent-amber/20 scale-125'
                        : 'bg-obsidian border-warm-stone/60 group-hover:border-accent-blue'
                    }`}
                  />
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-xs font-mono font-bold ${
                        item.isCurrent ? 'text-accent-amber' : 'text-warm-stone'
                      }`}
                    >
                      {item.year}
                    </span>
                    {item.isCurrent && (
                      <span className="px-2 py-0.5 rounded text-[9px] font-mono bg-accent-amber/10 border border-accent-amber/30 text-accent-amber font-bold uppercase">
                        FINAL YEAR &bull; 2027 PASS-OUT
                      </span>
                    )}
                  </div>
                  <h4 className="text-sm font-bold text-warm-white mt-1">
                    {item.title}
                  </h4>
                  <p className="text-xs text-warm-stone mt-1 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Work / Internship Section */}
          <div className="space-y-4">
            <h3 className="text-xs font-mono text-warm-muted uppercase tracking-wider flex items-center gap-2">
              <Briefcase className="w-3.5 h-3.5 text-accent-blue" />
              <span>Work Experience &bull; Verified</span>
            </h3>

            {experiences.map((exp) => (
              <div key={exp.id} className="surface-card p-6 sm:p-7 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 pb-3 border-b border-charcoal-border">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-charcoal text-accent-blue border border-charcoal-border font-bold uppercase">
                        {exp.type}
                      </span>
                      <h4 className="text-base font-display font-bold text-warm-white">
                        {exp.role}
                      </h4>
                    </div>
                    <p className="text-xs text-warm-stone mt-1">{exp.company} &bull; {exp.location}</p>
                  </div>
                  <span className="text-xs font-mono text-warm-muted">{exp.period}</span>
                </div>

                <ul className="space-y-2 text-xs sm:text-sm text-warm-stone">
                  {exp.description.map((b, i) => (
                    <li key={i} className="flex items-start gap-2.5 leading-relaxed">
                      <CheckCircle2 className="w-3.5 h-3.5 text-accent-blue shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-1.5 pt-2 border-t border-charcoal-border">
                  {exp.technologies.map((t, i) => (
                    <span key={i} className="px-2 py-0.5 rounded text-[10px] font-mono bg-obsidian text-warm-stone border border-charcoal-border">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Education Block */}
          <div className="space-y-4">
            <h3 className="text-xs font-mono text-warm-muted uppercase tracking-wider flex items-center gap-2">
              <GraduationCap className="w-3.5 h-3.5 text-accent-amber" />
              <span>Academic Engineering Foundations</span>
            </h3>

            {education.map((edu) => (
              <div key={edu.id} className="surface-card p-6 sm:p-7 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 pb-3 border-b border-charcoal-border">
                  <div>
                    <h4 className="text-base font-display font-bold text-warm-white">
                      {edu.degree}
                    </h4>
                    <p className="text-xs text-warm-stone mt-0.5">{edu.institution}</p>
                    <p className="text-[11px] text-warm-muted">{edu.university}</p>
                  </div>
                  <span className="text-xs font-mono text-accent-amber font-bold">{edu.period}</span>
                </div>

                <div>
                  <span className="text-[11px] font-mono text-warm-muted uppercase tracking-wider block mb-2">
                    Key Coursework:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {edu.relevantCoursework.map((course, i) => (
                      <span key={i} className="px-2.5 py-1 rounded text-xs font-mono bg-charcoal text-warm-stone border border-charcoal-border">
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: 07 / FOUNDATIONS — "WHAT'S NEXT?" (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="surface-card p-6 sm:p-8 space-y-5">
            <div className="flex items-center gap-2 text-xs font-mono text-accent-amber uppercase tracking-wider">
              <Target className="w-4 h-4" />
              <span>07 // FOUNDATIONS &bull; CURRENT FOCUS</span>
            </div>

            <h3 className="text-xl font-display font-bold text-warm-white uppercase">
              Current Engineering Trajectory
            </h3>

            {/* Currently Building */}
            {personalInfo.currentlyBuilding && (
              <div className="p-4 rounded-xl bg-obsidian border border-charcoal-border space-y-1.5">
                <span className="text-[10px] font-mono text-accent-blue font-bold uppercase tracking-wider block">
                  CURRENTLY BUILDING
                </span>
                <p className="text-xs sm:text-sm text-warm-white font-medium">
                  {personalInfo.currentlyBuilding}
                </p>
              </div>
            )}

            {/* Currently Learning */}
            {personalInfo.currentlyLearning && (
              <div className="p-4 rounded-xl bg-obsidian border border-charcoal-border space-y-1.5">
                <span className="text-[10px] font-mono text-accent-amber font-bold uppercase tracking-wider block">
                  CURRENTLY LEARNING
                </span>
                <p className="text-xs sm:text-sm text-warm-stone leading-relaxed">
                  {personalInfo.currentlyLearning}
                </p>
              </div>
            )}

            {/* Current Focus */}
            {personalInfo.currentFocus && (
              <div className="p-4 rounded-xl bg-obsidian border border-charcoal-border space-y-1.5">
                <span className="text-[10px] font-mono text-emerald-400 font-bold uppercase tracking-wider block">
                  CURRENT FOCUS
                </span>
                <p className="text-xs sm:text-sm text-warm-stone leading-relaxed">
                  {personalInfo.currentFocus}
                </p>
              </div>
            )}

            {/* Career Target */}
            <div className="p-4 rounded-xl bg-obsidian border border-charcoal-border space-y-1.5">
              <span className="text-[10px] font-mono text-warm-muted font-bold uppercase tracking-wider block">
                CAREER TARGET
              </span>
              <p className="text-xs sm:text-sm text-warm-white font-semibold">
                {personalInfo.careerTarget || "Software Developer Opportunities · 2027"}
              </p>
            </div>

            {/* Availability Badge */}
            <div className="pt-3 flex items-center justify-between text-xs font-mono text-warm-stone border-t border-charcoal-border">
              <span>STATUS:</span>
              <span className="text-emerald-400 font-semibold">{personalInfo.availability}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
