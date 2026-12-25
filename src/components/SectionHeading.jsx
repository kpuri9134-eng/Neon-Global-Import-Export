import React from 'react';

export function SectionHeading({ eyebrow, title, description, align = 'center', dark = false }) {
  const alignClass = align === 'center' ? 'text-center mx-auto max-w-3xl' : 'text-left max-w-2xl';
  return (
    <div className={`mb-12 ${alignClass}`}>
      {eyebrow && (
        <span
          className={`inline-block mb-3 rounded-full px-3.5 py-1 text-xs font-semibold uppercase tracking-wider ${
            dark
              ? 'bg-neon-orange/20 text-orange-300'
              : 'bg-neon-orangeLight text-neon-orangeDark'
          }`}
        >
          {eyebrow}
        </span>
      )}
      <h2
        className={`text-3xl font-bold tracking-tight sm:text-4xl ${
          dark ? 'text-white' : 'text-neon-navy'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p className={`mt-4 text-base leading-relaxed ${dark ? 'text-slate-300' : 'text-neon-muted'}`}>
          {description}
        </p>
      )}
    </div>
  );
}
