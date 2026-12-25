import React from 'react';

interface SectionHeadingProps {
  chapterNumber?: string;
  chapterTitle?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  chapterNumber,
  chapterTitle,
  title,
  subtitle,
  align = 'left',
}) => {
  return (
    <div className={`mb-12 sm:mb-14 ${align === 'center' ? 'text-center' : 'text-left'}`}>
      {(chapterNumber || chapterTitle) && (
        <div className="mb-3">
          <span className="inline-flex items-center gap-2 font-mono text-xs tracking-wider">
            {chapterNumber && <span className="text-bronze font-semibold">{chapterNumber} —</span>}
            <span className="text-chalk-ash">{chapterTitle}</span>
          </span>
        </div>
      )}

      <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold tracking-tight text-chalk mb-3">
        {title}
      </h2>

      {subtitle && (
        <p
          className={`text-chalk-ash text-sm sm:text-base max-w-2xl leading-relaxed ${
            align === 'center' ? 'mx-auto' : ''
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};
