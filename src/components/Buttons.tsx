import React from 'react';

interface ContactButtonProps {
  onClick?: () => void;
  label?: string;
  className?: string;
}

export function ContactButton({
  onClick,
  label = 'Contact Me',
  className = '',
}: ContactButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`contact-pill-btn cursor-pointer rounded-full px-8 py-3 sm:px-10 sm:py-3.5 md:px-12 md:py-4 text-xs sm:text-sm md:text-base font-medium uppercase tracking-widest text-white whitespace-nowrap shrink-0 transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${className}`}
    >
      {label}
    </button>
  );
}

interface LiveProjectButtonProps {
  onClick?: () => void;
  label?: string;
  className?: string;
}

export function LiveProjectButton({
  onClick,
  label = 'Live Project',
  className = '',
}: LiveProjectButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`cursor-pointer rounded-full border-2 border-[#D7E2EA] px-8 py-3 sm:px-10 sm:py-3.5 text-sm sm:text-base font-medium uppercase tracking-widest text-[#D7E2EA] whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#D7E2EA]/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D7E2EA] ${className}`}
    >
      {label}
    </button>
  );
}
