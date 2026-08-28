import React from 'react';

interface SectionHeadingProps {
  chapterNumber?: string;
  chapterTitle?: string;
  badge?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  chapterNumber,
  chapterTitle,
  badge,
  title,
  subtitle,
  align = 'center',
}) => {
  return (
    <div className={`mb-14 ${align === 'center' ? 'text-center' : 'text-left'}`}>
      {/* Section Marker */}
      {(chapterNumber || chapterTitle || badge) && (
        <div className="mb-3">
          <span className="inline-flex items-center gap-2 font-mono text-xs tracking-wider">
            {chapterNumber && <span className="text-accent-rust font-bold">{chapterNumber} —</span>}
            <span className="text-warm-stone lowercase font-medium">{chapterTitle || badge}</span>
          </span>
        </div>
      )}

      {/* Large Display Typography */}
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold tracking-tight text-warm-white mb-4 uppercase">
        {title}
      </h2>

      {/* Subtitle */}
      {subtitle && (
        <p className="text-warm-stone text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
};
