import React, { useEffect } from 'react';
import { X, Zap, Download, CheckCircle, GraduationCap, Briefcase, Mail, ArrowRight, ExternalLink, ArrowLeft } from 'lucide-react';
import { personalInfo, recruiterSnapshot, projects, experiences } from '../../data/portfolioData';
import { useRecruiter } from '../../context/RecruiterContext';
import { useSound } from '../../context/SoundContext';

interface RecruiterFastTrackProps {
  onOpenResume: () => void;
  onSelectProject: (projectId: string) => void;
}

export const RecruiterFastTrack: React.FC<RecruiterFastTrackProps> = ({ onOpenResume, onSelectProject }) => {
  const { isRecruiterModeOpen, closeRecruiterMode } = useRecruiter();
  const { playClick, playHover } = useSound();

  // Escape key to close modal quickly
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isRecruiterModeOpen) {
        closeRecruiterMode();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isRecruiterModeOpen, closeRecruiterMode]);

  if (!isRecruiterModeOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/90 backdrop-blur-md overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="recruiter-modal-title"
    >
      <div className="relative w-full max-w-4xl max-h-[92vh] bg-graphite border border-charcoal-border rounded-2xl shadow-2xl flex flex-col overflow-hidden my-auto">
        {/* Recruiter Header Bar */}
        <div className="bg-obsidian px-6 py-4 border-b border-charcoal-border flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-1.5 rounded-lg bg-charcoal text-accent-blue border border-charcoal-border">
              <Zap className="w-4 h-4" />
            </div>
            <div>
              <h2 id="recruiter-modal-title" className="text-sm sm:text-base font-display font-bold text-warm-white flex items-center gap-2 uppercase">
                Recruiter Fast-Track Scan
                <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-charcoal text-accent-blue border border-charcoal-border font-bold">
                  2027 CANDIDATE
                </span>
              </h2>
              <p className="text-[11px] font-mono text-warm-muted">
                Executive technical qualifications &bull; High-density evaluation
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Prominent Direct Resume Download */}
            <a
              href="/resume.pdf"
              download={personalInfo.resumeDownloadName}
              target="_blank"
              rel="noopener noreferrer"
              onClick={playClick}
              onMouseEnter={playHover}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-warm-white hover:bg-warm-stone text-obsidian text-xs font-mono font-bold transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download PDF</span>
            </a>

            {/* Close Button */}
            <button
              onClick={() => {
                playClick();
                closeRecruiterMode();
              }}
              aria-label="Close fast-track modal"
              className="p-1.5 rounded-lg text-warm-stone hover:text-warm-white hover:bg-charcoal transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Content Body: High Information Density */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-8 bg-graphite text-warm-stone space-y-6 font-sans">
          {/* Candidate Overview Header */}
          <div className="p-4 rounded-xl bg-obsidian border border-charcoal-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-[10px] font-mono text-accent-amber font-bold uppercase tracking-wider block">
                CANDIDATE PROFILE
              </span>
              <h3 className="text-xl sm:text-2xl font-display font-extrabold text-warm-white uppercase">
                {personalInfo.name}
              </h3>
              <p className="text-xs font-mono text-accent-blue font-semibold mt-0.5">
                {personalInfo.role} &bull; Java &bull; Spring Boot &bull; React.js &bull; Full Stack
              </p>
            </div>

            <div className="flex flex-col gap-1 text-xs font-mono text-warm-stone sm:text-right">
              <span>Batch: <strong className="text-emerald-400">2027 Pass-Out</strong></span>
              <span>Location: {personalInfo.location}</span>
              <span>Availability: {recruiterSnapshot.availabilityDate}</span>
            </div>
          </div>

          {/* Quick Facts Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
            <div className="p-3.5 rounded-xl bg-obsidian border border-charcoal-border flex flex-col">
              <span className="text-[10px] font-mono text-warm-muted uppercase flex items-center gap-1">
                <GraduationCap className="w-3 h-3 text-accent-blue" />
                Target Degree
              </span>
              <span className="text-xs font-bold text-warm-white mt-1">{recruiterSnapshot.degreeSummary}</span>
              <span className="text-[11px] font-mono text-warm-stone mt-0.5">{recruiterSnapshot.collegeName}</span>
            </div>

            <div className="p-3.5 rounded-xl bg-obsidian border border-charcoal-border flex flex-col">
              <span className="text-[10px] font-mono text-warm-muted uppercase flex items-center gap-1">
                <Briefcase className="w-3 h-3 text-accent-blue" />
                Target Roles
              </span>
              <span className="text-xs font-bold text-warm-white mt-1">Software Developer</span>
              <span className="text-[11px] text-accent-amber font-mono mt-0.5">Java / Backend / Full Stack</span>
            </div>

            <div className="p-3.5 rounded-xl bg-obsidian border border-charcoal-border flex flex-col">
              <span className="text-[10px] font-mono text-warm-muted uppercase">Backend Focus</span>
              <span className="text-xs font-bold text-warm-white mt-1">Java &bull; Spring Boot</span>
              <span className="text-[11px] font-mono text-warm-stone mt-0.5">REST APIs &bull; JPA &bull; Hibernate</span>
            </div>

            <div className="p-3.5 rounded-xl bg-obsidian border border-charcoal-border flex flex-col">
              <span className="text-[10px] font-mono text-warm-muted uppercase">Full Stack &amp; DB</span>
              <span className="text-xs font-bold text-warm-white mt-1">React.js &bull; MySQL</span>
              <span className="text-[11px] font-mono text-warm-stone mt-0.5">PostgreSQL &bull; Tailwind CSS</span>
            </div>
          </div>

          {/* Primary Technical Stack Details */}
          <div className="p-4 rounded-xl bg-obsidian border border-charcoal-border space-y-3">
            <h4 className="text-xs font-mono text-warm-muted uppercase tracking-wider">
              Core Technical Stack
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div>
                <span className="text-accent-blue font-mono font-semibold block mb-1">Languages:</span>
                <p className="text-warm-white">{recruiterSnapshot.primaryLanguages.join(', ')}</p>
              </div>
              <div>
                <span className="text-accent-blue font-mono font-semibold block mb-1">Frameworks:</span>
                <p className="text-warm-white">{recruiterSnapshot.primaryFrameworks.join(', ')}</p>
              </div>
              <div>
                <span className="text-accent-blue font-mono font-semibold block mb-1">Databases &amp; Tools:</span>
                <p className="text-warm-white">{recruiterSnapshot.primaryDatabases.join(', ')}</p>
              </div>
            </div>
          </div>

          {/* Core Strengths */}
          <div className="p-4 rounded-xl bg-obsidian border border-charcoal-border space-y-2.5">
            <h4 className="text-xs font-mono text-warm-muted uppercase tracking-wider">
              Verified Candidate Strengths
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">
              {recruiterSnapshot.coreStrengths.map((str, idx) => (
                <div key={idx} className="flex items-start gap-2 text-warm-stone">
                  <CheckCircle className="w-3.5 h-3.5 text-accent-blue shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{str}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Strongest Projects Quick Access */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-mono text-warm-muted uppercase tracking-wider">
                Top Verified Projects (Click to Inspect)
              </h4>
              <span className="text-[10px] font-mono text-accent-blue">Case Studies Available</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {projects.slice(0, 2).map((proj) => (
                <div
                  key={proj.id}
                  onClick={() => {
                    playClick();
                    closeRecruiterMode();
                    onSelectProject(proj.id);
                  }}
                  onMouseEnter={playHover}
                  className="p-3.5 rounded-xl bg-obsidian hover:bg-charcoal border border-charcoal-border hover:border-accent-blue/50 transition-all cursor-pointer group flex flex-col justify-between space-y-2"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-warm-white group-hover:text-accent-blue transition-colors">
                        {proj.title}
                      </span>
                      <ExternalLink className="w-3.5 h-3.5 text-warm-muted group-hover:text-accent-blue" />
                    </div>
                    <p className="text-[11px] text-warm-stone mt-1 line-clamp-2">
                      {proj.tagline}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {proj.technologies.slice(0, 4).map((tech, i) => (
                      <span key={i} className="px-1.5 py-0.5 rounded text-[9px] font-mono bg-charcoal text-warm-stone border border-charcoal-border">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Verified Experience */}
          {experiences.length > 0 && (
            <div className="p-4 rounded-xl bg-obsidian border border-charcoal-border space-y-2">
              <h4 className="text-xs font-mono text-warm-muted uppercase tracking-wider">
                Work Experience
              </h4>
              {experiences.map((exp) => (
                <div key={exp.id} className="text-xs space-y-1">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between text-warm-white font-semibold">
                    <span>{exp.role} &bull; {exp.company}</span>
                    <span className="text-warm-muted font-mono text-[11px]">{exp.period}</span>
                  </div>
                  <p className="text-warm-stone text-[11px] leading-relaxed">
                    {exp.description[0]}
                  </p>
                </div>
              ))}
            </div>
          )}

          {/* Direct Recruiter Note */}
          <div className="p-3.5 rounded-xl bg-obsidian border border-charcoal-border text-xs text-warm-stone flex items-start gap-2">
            <span className="font-mono text-accent-amber font-bold shrink-0">SUMMARY:</span>
            <span>{recruiterSnapshot.quickNote}</span>
          </div>
        </div>

        {/* Footer CTAs: Quick Exit and Actions */}
        <div className="bg-obsidian px-6 py-4 border-t border-charcoal-border flex flex-col sm:flex-row items-center justify-between gap-3 font-mono">
          <button
            onClick={() => {
              playClick();
              closeRecruiterMode();
            }}
            className="flex items-center gap-1.5 text-xs text-warm-stone hover:text-warm-white transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Return to Cinematic View</span>
          </button>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <a
              href="#contact"
              onClick={() => {
                playClick();
                closeRecruiterMode();
              }}
              className="flex items-center justify-center gap-1 px-4 py-2 rounded-lg bg-charcoal hover:bg-charcoal-hover text-xs font-medium text-warm-white border border-charcoal-border transition-colors flex-1 sm:flex-initial"
            >
              <span>Contact Nilay</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>

            <a
              href="/resume.pdf"
              download={personalInfo.resumeDownloadName}
              target="_blank"
              rel="noopener noreferrer"
              onClick={playClick}
              className="flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-warm-white hover:bg-warm-stone text-xs font-bold text-obsidian transition-colors flex-1 sm:flex-initial cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download PDF</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
