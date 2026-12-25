import React from 'react';
import { ContentShelf } from './ContentShelf';
import { experiences, education, certifications } from '../../data/portfolioData';
import { Briefcase, GraduationCap, Award, CheckCircle2 } from 'lucide-react';

export const JourneyShelf: React.FC = () => {
  return (
    <ContentShelf
      id="journey"
      rowLabel="The Journey"
      title="My Developer Journey"
      subtitle="Training experience, B.E. Information Technology education (2023–2027), and verified certifications."
    >
      {/* Kiran Academy Training & Project Program */}
      {experiences.map((exp) => (
        <div
          key={exp.id}
          className="snap-start shrink-0 w-[86vw] sm:w-[400px] p-6 rounded-xl bg-stream-card border border-stream-border hover:border-stream-red/60 flex flex-col justify-between space-y-4 transition-colors"
        >
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="inline-flex items-center gap-1.5 text-stream-red font-semibold uppercase">
                <Briefcase className="w-3.5 h-3.5" />
                <span>{exp.type}</span>
              </span>
              <span className="text-stream-muted">{exp.period}</span>
            </div>

            <div>
              <h3 className="text-base font-display font-bold text-stream-text">{exp.company}</h3>
              <p className="text-xs text-stream-muted mt-0.5">{exp.role}</p>
            </div>

            <ul className="space-y-1.5 text-xs text-stream-muted">
              {exp.description.map((b, i) => (
                <li key={i} className="flex items-start gap-2 leading-relaxed">
                  <CheckCircle2 className="w-3.5 h-3.5 text-stream-red shrink-0 mt-0.5" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap gap-1.5 pt-2 border-t border-stream-border">
            {exp.technologies.slice(0, 5).map((t) => (
              <span key={t} className="px-2 py-0.5 rounded text-[10px] font-mono bg-stream-surface text-stream-muted border border-stream-border">
                {t}
              </span>
            ))}
          </div>
        </div>
      ))}

      {/* Zeal College Education */}
      {education.map((edu) => (
        <div
          key={edu.id}
          className="snap-start shrink-0 w-[86vw] sm:w-[400px] p-6 rounded-xl bg-stream-card border border-stream-border hover:border-stream-red/60 flex flex-col justify-between space-y-4 transition-colors"
        >
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="inline-flex items-center gap-1.5 text-stream-red font-semibold uppercase">
                <GraduationCap className="w-3.5 h-3.5" />
                <span>Education</span>
              </span>
              <span className="text-stream-text font-semibold">{edu.period}</span>
            </div>

            <div>
              <h3 className="text-base font-display font-bold text-stream-text">{edu.degree}</h3>
              <p className="text-xs text-stream-muted mt-0.5">{edu.institution}</p>
              <p className="text-[11px] font-mono text-stream-dim mt-0.5">{edu.university}</p>
            </div>

            <div className="flex flex-wrap gap-1.5 pt-1">
              {edu.relevantCoursework.map((course) => (
                <span key={course} className="px-2 py-0.5 rounded text-[11px] font-mono bg-stream-surface text-stream-muted border border-stream-border">
                  {course}
                </span>
              ))}
            </div>
          </div>
        </div>
      ))}

      {/* Verified Certifications */}
      {certifications.map((cert) => (
        <div
          key={cert.id}
          className="snap-start shrink-0 w-[78vw] sm:w-[300px] p-6 rounded-xl bg-stream-card border border-stream-border hover:border-stream-red/60 flex flex-col justify-between space-y-4 transition-colors"
        >
          <div className="space-y-2.5">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-stream-red uppercase font-semibold">
              <Award className="w-3.5 h-3.5" />
              <span>Certification</span>
            </span>
            <h3 className="text-base font-display font-bold text-stream-text">{cert.title}</h3>
            <p className="text-xs font-mono text-stream-muted">{cert.issuer}</p>
          </div>

          <div className="flex flex-wrap gap-1.5 pt-2 border-t border-stream-border">
            {cert.skills.map((s) => (
              <span key={s} className="px-2 py-0.5 rounded text-[10px] font-mono bg-stream-surface text-stream-muted border border-stream-border">
                {s}
              </span>
            ))}
          </div>
        </div>
      ))}
    </ContentShelf>
  );
};
