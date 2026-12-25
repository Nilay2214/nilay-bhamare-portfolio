import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeading } from '../common/SectionHeading';
import { experiences, education, certifications } from '../../data/portfolioData';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { Briefcase, GraduationCap, Award, CheckCircle2 } from 'lucide-react';

export const Experience: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="journey" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10 relative">
      <SectionHeading
        chapterNumber="05"
        chapterTitle="experience"
        title="Experience & Education"
        subtitle="Full-stack Java development training, academic foundation, and verified certifications."
      />

      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.5 }}
        className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
      >
        <div className="lg:col-span-7 space-y-6">
          <div className="space-y-4">
            <h3 className="text-xs font-mono text-chalk-ash uppercase tracking-wider flex items-center gap-2">
              <Briefcase className="w-3.5 h-3.5 text-bronze" />
              <span>Full-Stack Development Experience</span>
            </h3>

            {experiences.map((exp) => (
              <div key={exp.id} className="poster-card p-6 sm:p-7 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-hairline">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-stage text-bronze border border-hairline font-semibold uppercase">
                        {exp.type}
                      </span>
                      <h4 className="text-base font-display font-bold text-chalk">
                        {exp.role}
                      </h4>
                    </div>
                    <p className="text-xs text-chalk-ash mt-1">
                      {exp.company} &bull; {exp.location}
                    </p>
                  </div>
                  <span className="text-xs font-mono text-bronze font-semibold shrink-0">
                    {exp.period}
                  </span>
                </div>

                <ul className="space-y-2 text-xs sm:text-sm text-chalk-ash">
                  {exp.description.map((bullet, i) => (
                    <li key={i} className="flex items-start gap-2.5 leading-relaxed">
                      <CheckCircle2 className="w-3.5 h-3.5 text-bronze shrink-0 mt-1" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-hairline">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-0.5 rounded text-[11px] font-mono bg-stage text-chalk-ash border border-hairline"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-4">
            <h3 className="text-xs font-mono text-chalk-ash uppercase tracking-wider flex items-center gap-2">
              <GraduationCap className="w-3.5 h-3.5 text-bronze" />
              <span>Education</span>
            </h3>

            {education.map((edu) => (
              <div key={edu.id} className="poster-card p-6 sm:p-7 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-hairline">
                  <div>
                    <h4 className="text-base font-display font-bold text-chalk">
                      {edu.degree}
                    </h4>
                    <p className="text-xs text-chalk-ash mt-0.5">{edu.institution}</p>
                    <p className="text-[11px] font-mono text-chalk-dim mt-0.5">{edu.university}</p>
                  </div>
                  <span className="text-xs font-mono text-bronze font-bold shrink-0">
                    {edu.period}
                  </span>
                </div>

                <div>
                  <span className="text-[11px] font-mono text-chalk-dim uppercase tracking-wider block mb-2">
                    Core Coursework
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {edu.relevantCoursework.map((course) => (
                      <span
                        key={course}
                        className="px-2.5 py-1 rounded text-xs font-mono bg-stage text-chalk-ash border border-hairline"
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 space-y-4">
          <h3 className="text-xs font-mono text-chalk-ash uppercase tracking-wider flex items-center gap-2">
            <Award className="w-3.5 h-3.5 text-bronze" />
            <span>Certifications &amp; Training</span>
          </h3>

          <div className="space-y-3">
            {certifications.map((cert) => (
              <div key={cert.id} className="poster-card p-5 space-y-2.5">
                <div>
                  <h4 className="text-sm font-display font-bold text-chalk">
                    {cert.title}
                  </h4>
                  <p className="text-xs font-mono text-bronze mt-0.5">{cert.issuer}</p>
                </div>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {cert.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2 py-0.5 rounded text-[10px] font-mono bg-stage text-chalk-ash border border-hairline"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
};
