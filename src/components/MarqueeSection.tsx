import React, { useEffect, useRef, useState } from 'react';
import { MARQUEE_IMAGES } from '../data/portfolio';
import { SmartMedia } from './SmartMedia';

export function MarqueeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) return;

    let rafId: number | null = null;

    const updateOffset = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const sectionTop = rect.top + window.scrollY;
      const calculated = (window.scrollY - sectionTop + window.innerHeight) * 0.3;
      setOffset(calculated);
    };

    const handleScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        updateOffset();
        rafId = null;
      });
    };

    updateOffset();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  const row1Base = MARQUEE_IMAGES.slice(0, 11);
  const row2Base = MARQUEE_IMAGES.slice(11);

  const row1 = [...row1Base, ...row1Base, ...row1Base];
  const row2 = [...row2Base, ...row2Base, ...row2Base];

  return (
    <section
      ref={sectionRef}
      aria-label="Visual showcase reel"
      className="relative w-full bg-[#0C0C0C] pt-24 sm:pt-32 md:pt-40 pb-10 overflow-hidden"
    >
      <div className="flex flex-col gap-3">
        {/* Row 1 — moves RIGHT on scroll */}
        <div
          className="flex w-max items-center gap-3"
          style={{
            transform: `translate3d(${offset - 200}px, 0, 0)`,
            willChange: 'transform',
          }}
        >
          {row1.map((url, idx) => (
            <div
              key={`r1-${idx}`}
              className="h-[150px] w-[340px] sm:h-[180px] sm:w-[410px] md:h-[205px] md:w-[480px] shrink-0 overflow-hidden rounded-2xl bg-[#15171b] border border-[#D7E2EA]/12"
            >
              <SmartMedia
                src={url}
                alt={`Kavod Tech app showcase ${(idx % row1Base.length) + 1}`}
                loading="lazy"
                fallbackTitle="Kavod Live App"
                className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-[1.02]"
              />
            </div>
          ))}
        </div>

        {/* Row 2 — moves LEFT on scroll */}
        <div
          className="flex w-max items-center gap-3"
          style={{
            transform: `translate3d(${-(offset - 200)}px, 0, 0)`,
            willChange: 'transform',
          }}
        >
          {row2.map((url, idx) => (
            <div
              key={`r2-${idx}`}
              className="h-[150px] w-[340px] sm:h-[180px] sm:w-[410px] md:h-[205px] md:w-[480px] shrink-0 overflow-hidden rounded-2xl bg-[#15171b] border border-[#D7E2EA]/12"
            >
              <SmartMedia
                src={url}
                alt={`Kavod Tech live preview ${(idx % row2Base.length) + 12}`}
                loading="lazy"
                fallbackTitle="Live Demo"
                className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-[1.02]"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
