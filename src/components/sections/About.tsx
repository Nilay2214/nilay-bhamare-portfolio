import React from 'react';
import { SectionHeading } from '../common/SectionHeading';
import { personalInfo, recruiterSnapshot } from '../../data/portfolioData';
import { CheckCircle2, Layers } from 'lucide-react';

export const About: React.FC = () => {
  const secondaryImage = personalInfo.images.secondary;

  return (
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10 relative">
      <SectionHeading
        chapterNumber="01"
        chapterTitle="about"
        title="WHO I AM &amp; WHAT I BUILD"
        subtitle="A candid look into my background, focus areas in Java and Spring Boot, and engineering principles."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Column: Reserved Visual Space / Future Secondary Image Slot (5 cols) */}
        <div className="lg:col-span-5 relative">
          {secondaryImage.enabled ? (
            /* Real Secondary Image (When enabled by Nilay in portfolioData.ts) */
            <div className="relative w-full aspect-[4/5] rounded-2xl overflow-hidden border border-charcoal-border bg-graphite shadow-2xl group">
              <img
                src={secondaryImage.src}
                alt={secondaryImage.alt || "Nilay Bhamare"}
                className="w-full h-full object-cover object-center filter grayscale contrast-[1.05] group-hover:grayscale-0 transition-all duration-500"
                loading="lazy"
                decoding="async"
              />
              <div className="absolute bottom-4 left-4 right-4 z-20 bg-obsidian/90 backdrop-blur-sm p-3.5 rounded-xl border border-charcoal-border space-y-1 text-xs font-mono">
                <div className="flex items-center justify-between text-warm-stone">
                  <span>GRADUATION:</span>
                  <span className="text-accent-rust font-bold">2027 PASS-OUT</span>
                </div>
              </div>
            </div>
          ) : (
            /* Sophisticated Editorial Visual Space Placeholder (REPLACE WITH REAL SECONDARY IMAGE) */
            <div className="relative w-full aspect-[4/5] rounded-3xl border border-charcoal-border bg-gradient-to-b from-graphite to-obsidian p-8 flex flex-col justify-between overflow-hidden shadow-2xl group">
              {/* Atmospheric lighting bloom inside placeholder */}
              <div className="absolute top-0 right-0 w-48 h-48 bg-accent-rust/5 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-accent-rust/5 rounded-full blur-3xl pointer-events-none" />

              <div className="flex items-center justify-between text-xs font-mono text-warm-muted z-10">
                <span className="text-accent-rust font-bold">01 — about</span>
                <span className="text-[10px]">VISUAL SPACE</span>
              </div>

              {/* Central Minimal Graphic */}
              <div className="text-center space-y-3 z-10 my-auto py-8">
                <div className="inline-flex p-4 rounded-2xl bg-charcoal border border-charcoal-border text-warm-stone group-hover:border-accent-rust/50 transition-colors">
                  <Layers className="w-8 h-8 text-accent-rust" />
                </div>
                <span className="block text-sm font-display font-bold text-warm-white uppercase tracking-widest">
                  ENGINEERING SPACE
                </span>
                <p className="text-xs font-mono text-warm-stone max-w-xs mx-auto leading-relaxed">
                  Dedicated slot for future workspace or project photography.
                </p>
              </div>

              <div className="pt-4 border-t border-charcoal-border flex items-center justify-between text-[11px] font-mono text-warm-muted z-10">
                <span>NILAY BHAMARE</span>
                <span className="text-accent-rust">2027 PASS-OUT</span>
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Narrative Story & Engineering Pillars (7 cols) */}
        <div className="lg:col-span-7 space-y-8">
          {/* Big Statement */}
          <h3 className="text-2xl sm:text-4xl md:text-5xl font-display font-extrabold text-warm-white tracking-tight uppercase leading-tight">
            {personalInfo.storyHeadline}
          </h3>

          {/* Bio Paragraphs */}
          <div className="space-y-4 text-warm-stone text-sm sm:text-base leading-relaxed font-sans">
            {personalInfo.bio.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          {/* Quick Specs Grid */}
          <div className="pt-4 border-t border-charcoal-border grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs font-mono">
            <div className="p-4 rounded-xl bg-obsidian border border-charcoal-border space-y-1">
              <span className="text-[11px] text-warm-muted uppercase block">Degree &amp; Status</span>
              <p className="text-xs font-bold text-warm-white">{recruiterSnapshot.degreeSummary}</p>
              <p className="text-[11px] text-warm-stone">{recruiterSnapshot.collegeName}</p>
              <p className="text-[11px] text-accent-rust">{personalInfo.availability}</p>
            </div>

            <div className="p-4 rounded-xl bg-obsidian border border-charcoal-border space-y-1">
              <span className="text-[11px] text-warm-muted uppercase block">Engineering Focus</span>
              <p className="text-xs font-bold text-warm-white">{personalInfo.currentlyBuilding}</p>
              <p className="text-[11px] text-accent-rust">{personalInfo.currentlyLearning}</p>
            </div>
          </div>

          {/* Core Competencies Badges */}
          <div className="pt-4 border-t border-charcoal-border">
            <span className="text-xs font-mono text-warm-muted uppercase tracking-wider block mb-3">
              Core Competencies:
            </span>
            <div className="flex flex-wrap gap-2">
              {recruiterSnapshot.coreCompetencies.map((comp, i) => (
                <span
                  key={i}
                  className="px-3.5 py-1.5 rounded-lg text-xs font-mono bg-graphite text-warm-stone border border-charcoal-border flex items-center gap-2 hover:border-warm-muted transition-colors"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-accent-rust" />
                  <span>{comp}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
