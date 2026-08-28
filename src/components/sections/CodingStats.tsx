import React from 'react';
import { SectionHeading } from '../common/SectionHeading';
import { codingProfiles, achievements } from '../../data/portfolioData';
import { ExternalLink, ShieldCheck, Award } from 'lucide-react';
import { Github, Leetcode } from '../common/Icons';
import { useSound } from '../../context/SoundContext';

export const CodingStats: React.FC = () => {
  const { playClick, playHover } = useSound();

  return (
    <section id="stats" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10 relative">
      <SectionHeading
        chapterNumber="05"
        chapterTitle="GRIND"
        title="THE GRIND"
        subtitle="Data structures & algorithms, problem solving in Java, and version-controlled software engineering."
      />

      <div className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {codingProfiles.map((profile, idx) => {
            const isLeetCode = profile.platform === 'LeetCode';

            return (
              <div
                key={idx}
                className="bg-graphite border border-charcoal-border rounded-2xl p-6 sm:p-8 flex flex-col justify-between space-y-6 hover:border-warm-stone/40 transition-colors"
              >
                <div className="space-y-5">
                  {/* Platform Header */}
                  <div className="flex items-center justify-between pb-4 border-b border-charcoal-border">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-xl bg-obsidian border border-charcoal-border">
                        {isLeetCode ? (
                          <Leetcode className="w-5 h-5 text-accent-amber" />
                        ) : (
                          <Github className="w-5 h-5 text-accent-blue" />
                        )}
                      </div>
                      <div>
                        <h3 className="text-base font-display font-bold text-warm-white flex items-center gap-2">
                          {profile.platform}
                          <span className="px-2 py-0.5 rounded bg-obsidian text-[10px] font-mono text-warm-stone border border-charcoal-border">
                            @{profile.handle}
                          </span>
                        </h3>
                        <span className="text-xs text-warm-stone">
                          {isLeetCode ? 'Data Structures & Algorithms in Java' : 'Repositories & Version Control'}
                        </span>
                      </div>
                    </div>

                    <a
                      href={profile.profileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={playClick}
                      onMouseEnter={playHover}
                      className="p-2 rounded-lg bg-obsidian hover:bg-charcoal text-warm-stone hover:text-warm-white border border-charcoal-border transition-colors cursor-pointer"
                      title={`View ${profile.platform} Profile`}
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>

                  {/* Verified Detail Summary */}
                  <div className="p-4 rounded-xl bg-obsidian border border-charcoal-border">
                    <span className="text-[10px] font-mono text-warm-muted uppercase block mb-1">
                      TECHNICAL ACTIVITY:
                    </span>
                    <p className="text-xs text-warm-white leading-relaxed font-mono">
                      {profile.verifiedDetails}
                    </p>
                  </div>

                  {/* Core Focus Topics */}
                  <div>
                    <span className="text-xs font-mono text-warm-muted uppercase tracking-wider block mb-2.5">
                      Core Topics &amp; Practice Areas:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {profile.keyTopics.map((topic, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-2.5 py-1 rounded-md text-xs font-mono bg-obsidian text-warm-stone border border-charcoal-border"
                        >
                          {topic}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Bottom Verification Link */}
                <div className="pt-4 border-t border-charcoal-border flex items-center justify-between text-xs font-mono">
                  <span className="flex items-center gap-1.5 text-warm-stone">
                    <ShieldCheck className={`w-4 h-4 ${isLeetCode ? 'text-accent-amber' : 'text-accent-blue'}`} />
                    <span>Verified Profile Link</span>
                  </span>
                  <a
                    href={profile.profileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={playClick}
                    onMouseEnter={playHover}
                    className={`font-bold tracking-wide uppercase transition-colors flex items-center gap-1 ${
                      isLeetCode
                        ? 'text-accent-amber hover:text-warm-white'
                        : 'text-accent-blue hover:text-warm-white'
                    }`}
                  >
                    {isLeetCode ? 'VIEW LEETCODE →' : 'VIEW GITHUB →'}
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Verified Highlights Strip */}
        <div className="p-6 rounded-2xl bg-graphite border border-charcoal-border space-y-4">
          <span className="text-xs font-mono text-warm-muted uppercase tracking-wider flex items-center gap-2">
            <Award className="w-4 h-4 text-accent-amber" />
            <span>Problem Solving &amp; Engineering Highlights</span>
          </span>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {achievements.map((ach) => (
              <div key={ach.id} className="p-4 rounded-xl bg-obsidian border border-charcoal-border space-y-1.5">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-warm-white font-mono">{ach.title}</h4>
                  {ach.highlightBadge && (
                    <span className="px-2 py-0.5 rounded text-[9px] font-mono bg-charcoal text-accent-amber border border-charcoal-border font-bold">
                      {ach.highlightBadge}
                    </span>
                  )}
                </div>
                <p className="text-xs text-warm-stone leading-relaxed font-sans">{ach.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
