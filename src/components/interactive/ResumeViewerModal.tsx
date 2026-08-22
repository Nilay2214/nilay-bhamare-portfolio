import React, { useEffect } from 'react';
import { X, Download, Printer, Mail, MapPin, GraduationCap, Briefcase, Award, ArrowLeft } from 'lucide-react';
import { Github, Linkedin, Leetcode } from '../common/Icons';
import { personalInfo, recruiterSnapshot, skillCategories, projects, education, experiences } from '../../data/portfolioData';
import { useSound } from '../../context/SoundContext';

interface ResumeViewerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeViewerModal: React.FC<ResumeViewerModalProps> = ({ isOpen, onClose }) => {
  const { playClick, playHover } = useSound();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handlePrint = () => {
    playClick();
    window.print();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/90 backdrop-blur-md overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
    >
      <div className="relative w-full max-w-4xl max-h-[92vh] bg-graphite border border-charcoal-border rounded-2xl shadow-2xl flex flex-col overflow-hidden my-auto">
        {/* Actions Bar */}
        <div className="bg-obsidian px-6 py-4 border-b border-charcoal-border flex items-center justify-between font-mono">
          <div className="flex items-center gap-2">
            <GraduationCap className="w-4 h-4 text-accent-blue" />
            <h2 id="resume-modal-title" className="text-xs font-bold text-warm-white uppercase">
              Resume Preview &bull; {personalInfo.name} (2027 Pass-Out)
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              onMouseEnter={playHover}
              aria-label="Print resume"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-charcoal hover:bg-charcoal-hover text-xs font-medium text-warm-stone hover:text-warm-white border border-charcoal-border transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Print</span>
            </button>

            <a
              href="/resume.pdf"
              download={personalInfo.resumeDownloadName}
              target="_blank"
              rel="noopener noreferrer"
              onClick={playClick}
              onMouseEnter={playHover}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-warm-white hover:bg-warm-stone text-xs font-bold text-obsidian transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download PDF</span>
            </a>

            <button
              onClick={() => {
                playClick();
                onClose();
              }}
              aria-label="Close resume preview"
              className="p-1.5 rounded-lg text-warm-muted hover:text-warm-white hover:bg-charcoal transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Document Body */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-10 bg-graphite text-warm-stone space-y-8 font-sans">
          {/* Header */}
          <div className="border-b border-charcoal-border pb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-display font-extrabold text-warm-white tracking-tight uppercase">
                {personalInfo.name}
              </h1>
              <p className="text-accent-blue font-mono text-xs mt-1 font-semibold">
                {personalInfo.role} &bull; Java &bull; Spring Boot &bull; Full Stack
              </p>
              <p className="text-xs text-warm-muted mt-1 flex items-center gap-1 font-mono">
                <MapPin className="w-3 h-3" />
                {personalInfo.location}
              </p>
            </div>

            <div className="flex flex-col gap-1 text-xs text-warm-stone font-mono">
              <a
                href={personalInfo.social.email}
                className="flex items-center gap-1.5 hover:text-warm-white transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-accent-blue" />
                {personalInfo.email}
              </a>
              <a
                href={personalInfo.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 hover:text-warm-white transition-colors"
              >
                <Github className="w-3.5 h-3.5 text-accent-blue" />
                github.com/Nilay2214
              </a>
              <a
                href={personalInfo.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 hover:text-warm-white transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5 text-accent-blue" />
                linkedin.com/in/nilay-bhamare
              </a>
              <a
                href={personalInfo.social.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 hover:text-warm-white transition-colors"
              >
                <Leetcode className="w-3.5 h-3.5 text-accent-blue" />
                leetcode.com/u/nilaybhamare
              </a>
            </div>
          </div>

          {/* Education */}
          <div>
            <div className="flex items-center gap-2 text-accent-blue font-mono font-bold text-xs uppercase tracking-wider mb-3">
              <GraduationCap className="w-3.5 h-3.5" />
              Education &bull; 2027 Pass-Out
            </div>
            {education.map((edu) => (
              <div key={edu.id} className="bg-obsidian p-4 rounded-xl border border-charcoal-border">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <h3 className="font-bold text-warm-white text-sm">{edu.degree}</h3>
                  <span className="text-xs font-mono text-accent-amber font-bold">{edu.period}</span>
                </div>
                <p className="text-xs text-warm-stone mt-0.5">{edu.institution} &bull; {edu.location}</p>
                <p className="text-xs font-mono text-accent-blue mt-1 font-semibold">{edu.university}</p>
                <div className="mt-3">
                  <p className="text-[11px] font-mono text-warm-muted mb-1">Key Coursework:</p>
                  <div className="flex flex-wrap gap-1.5">
                    {edu.relevantCoursework.map((course, i) => (
                      <span key={i} className="px-2 py-0.5 rounded text-[10px] font-mono bg-charcoal border border-charcoal-border text-warm-stone">
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Technical Skills */}
          <div>
            <div className="flex items-center gap-2 text-accent-blue font-mono font-bold text-xs uppercase tracking-wider mb-3">
              <Award className="w-3.5 h-3.5" />
              Technical Skills Matrix
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {skillCategories.map((cat, idx) => (
                <div key={idx} className="bg-obsidian p-3.5 rounded-xl border border-charcoal-border">
                  <span className="text-xs font-mono font-semibold text-warm-white block mb-1">{cat.title}</span>
                  <p className="text-xs text-warm-stone leading-relaxed">
                    {cat.skills.map((s) => s.name).join(', ')}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Experience */}
          <div>
            <div className="flex items-center gap-2 text-accent-blue font-mono font-bold text-xs uppercase tracking-wider mb-3">
              <Briefcase className="w-3.5 h-3.5" />
              Experience &amp; Engagements
            </div>
            {experiences.map((exp) => (
              <div key={exp.id} className="bg-obsidian p-4 rounded-xl border border-charcoal-border mb-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <h3 className="font-bold text-warm-white text-sm">{exp.role}</h3>
                  <span className="text-xs font-mono text-warm-muted">{exp.period}</span>
                </div>
                <p className="text-xs text-warm-stone mt-0.5">{exp.company} &bull; {exp.location}</p>
                <ul className="mt-2.5 space-y-1.5 text-xs text-warm-stone list-disc list-inside">
                  {exp.description.map((item, i) => (
                    <li key={i} className="leading-relaxed">{item}</li>
                  ))}
                </ul>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {exp.technologies.map((t, i) => (
                    <span key={i} className="px-2 py-0.5 rounded text-[10px] font-mono bg-charcoal text-accent-blue border border-charcoal-border">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Key Projects */}
          <div>
            <div className="flex items-center gap-2 text-accent-blue font-mono font-bold text-xs uppercase tracking-wider mb-3">
              <Award className="w-3.5 h-3.5" />
              Verified Projects
            </div>
            <div className="space-y-3">
              {projects.map((proj) => (
                <div key={proj.id} className="bg-obsidian p-4 rounded-xl border border-charcoal-border">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <h3 className="font-bold text-warm-white text-xs">{proj.title}</h3>
                    <span className="text-[11px] font-mono text-accent-amber">{proj.timeline}</span>
                  </div>
                  <p className="text-xs text-warm-stone mt-1">{proj.tagline}</p>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {proj.technologies.map((t, i) => (
                      <span key={i} className="px-2 py-0.5 rounded text-[10px] font-mono bg-charcoal text-warm-stone border border-charcoal-border">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="bg-obsidian p-4 border-t border-charcoal-border flex items-center justify-between text-xs font-mono text-warm-muted">
          <span>Target: {recruiterSnapshot.targetRoles.slice(0, 2).join(', ')}</span>
          <button
            onClick={() => {
              playClick();
              onClose();
            }}
            className="flex items-center gap-1 px-4 py-1.5 rounded-lg bg-charcoal hover:bg-charcoal-hover text-warm-white font-medium transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Close</span>
          </button>
        </div>
      </div>
    </div>
  );
};
