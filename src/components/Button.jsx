import React from 'react';

export function Button({
  children,
  variant = 'primary',
  className = '',
  type = 'button',
  ...props
}) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neon-orange disabled:opacity-60 disabled:cursor-not-allowed';
  const variants = {
    primary: 'bg-neon-orange text-white hover:bg-neon-orangeDark shadow-sm',
    secondary: 'bg-neon-navy text-white hover:bg-[#1e3a5f] shadow-sm',
    outline: 'border border-neon-border bg-white text-neon-navy hover:border-neon-orange hover:text-neon-orange',
    outlineWhite: 'border border-white/40 bg-white/10 text-white hover:bg-white/20 backdrop-blur-sm',
  };

  return (
    <button type={type} className={`${base} ${variants[variant] || variants.primary} ${className}`} {...props}>
      {children}
    </button>
  );
}
