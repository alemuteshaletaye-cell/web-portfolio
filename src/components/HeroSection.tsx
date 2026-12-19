import React from 'react';
import { Globe } from 'lucide-react';
import { BRAND } from '../data/portfolio';
import { useLanguage } from '../context/LanguageContext';
import { UI_COPY } from '../data/bilingual';
import { FadeIn } from './FadeIn';
import { Magnet } from './Magnet';
import { ContactButton } from './Buttons';

interface HeroSectionProps {
  onOpenContact: () => void;
  onOpenPricing: () => void;
}

export function HeroSection({ onOpenContact, onOpenPricing }: HeroSectionProps) {
  const { lang, toggleLang, isAmharic } = useLanguage();
  const copy = UI_COPY[lang];

  return (
    <section
      id="top"
      className="relative flex h-screen min-h-[680px] w-full flex-col justify-between bg-[#0C0C0C]"
      style={{ overflowX: 'clip' }}
    >
      {/* Top Navbar */}
      <FadeIn as="header" delay={0} y={-20} immediate className="relative z-30 w-full">
        <nav
          aria-label="Primary navigation"
          className="flex w-full items-center justify-between gap-2 px-5 pt-6 sm:px-6 md:px-10 md:pt-8"
        >
          <a
            href="#about"
            className={`text-sm font-medium uppercase tracking-wider text-[#D7E2EA] whitespace-nowrap shrink-0 transition-opacity duration-200 hover:opacity-70 md:text-lg lg:text-[1.4rem] ${isAmharic ? 'font-ethiopic tracking-normal normal-case' : ''}`}
          >
            {copy.navAbout}
          </a>
          <button
            type="button"
            onClick={onOpenPricing}
            className={`cursor-pointer text-sm font-medium uppercase tracking-wider text-[#D7E2EA] whitespace-nowrap shrink-0 transition-opacity duration-200 hover:opacity-70 md:text-lg lg:text-[1.4rem] ${isAmharic ? 'font-ethiopic tracking-normal normal-case' : ''}`}
          >
            {copy.navPrice}
          </button>
          <a
            href="#projects"
            className={`text-sm font-medium uppercase tracking-wider text-[#D7E2EA] whitespace-nowrap shrink-0 transition-opacity duration-200 hover:opacity-70 md:text-lg lg:text-[1.4rem] ${isAmharic ? 'font-ethiopic tracking-normal normal-case' : ''}`}
          >
            {copy.navProjects}
          </a>
          <div className="flex items-center gap-3 sm:gap-5 shrink-0">
            <button
              type="button"
              onClick={onOpenContact}
              className={`cursor-pointer text-sm font-medium uppercase tracking-wider text-[#D7E2EA] whitespace-nowrap shrink-0 transition-opacity duration-200 hover:opacity-70 md:text-lg lg:text-[1.4rem] ${isAmharic ? 'font-ethiopic tracking-normal normal-case' : ''}`}
            >
              {copy.navContact}
            </button>
            <button
              type="button"
              onClick={toggleLang}
              aria-label={isAmharic ? 'Switch to English' : 'ወደ አማርኛ ቀይር'}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#D7E2EA]/35 px-3 py-1 text-[11px] sm:text-xs font-medium tracking-wide text-[#D7E2EA] whitespace-nowrap shrink-0 transition-colors duration-200 hover:border-white hover:bg-[#D7E2EA]/10 font-ethiopic"
            >
              <Globe className="h-3.5 w-3.5 shrink-0" />
              <span>{copy.switchLangLabel}</span>
            </button>
          </div>
        </nav>
      </FadeIn>

      {/* Massive Hero Heading */}
      <div className="relative z-0 w-full overflow-hidden px-3 sm:px-6 md:px-8 pt-2 sm:pt-0 text-center">
        <FadeIn delay={0.15} y={40} immediate>
          <h1 className="hero-heading w-full whitespace-nowrap font-black uppercase leading-none tracking-tight select-none text-[11.2vw] sm:text-[11.8vw] md:text-[12.2vw] lg:text-[12.6vw] mt-6 sm:mt-4 md:-mt-2">
            Hi, i&rsquo;m teshale
          </h1>
        </FadeIn>
      </div>

      {/* Subtle radial glow behind portrait cutout for depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 bottom-0 z-0 h-[72vh] w-[72vh] max-w-[92vw] -translate-x-1/2 rounded-full opacity-35 blur-3xl"
        style={{
          background:
            'radial-gradient(circle at 50% 60%, rgba(187, 204, 215, 0.24) 0%, rgba(100, 105, 115, 0.08) 45%, rgba(12, 12, 12, 0) 75%)',
        }}
      />

      {/* Centered Enlarged Magnetic Portrait */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 z-10 w-[340px] -translate-x-1/2 -translate-y-1/2 sm:top-auto sm:bottom-0 sm:w-[450px] sm:translate-y-0 md:w-[550px] lg:w-[630px] xl:w-[690px] flex items-end justify-center">
        <FadeIn delay={0.6} y={30} immediate className="pointer-events-auto w-full">
          <Magnet
            padding={150}
            strength={3}
            activeTransition="transform 0.3s ease-out"
            inactiveTransition="transform 0.6s ease-in-out"
            className="flex w-full justify-center"
          >
            <img
              src={BRAND.defaultPortrait}
              alt={`${BRAND.displayName} — Founder of ${BRAND.studioName}`}
              loading="eager"
              draggable={false}
              className="block max-h-[72vh] sm:max-h-[82vh] md:max-h-[86vh] lg:max-h-[88vh] w-full object-contain object-bottom drop-shadow-[0_24px_50px_rgba(0,0,0,0.65)] select-none"
            />
          </Magnet>
        </FadeIn>
      </div>

      {/* Bottom Bar */}
      <div className="relative z-20 mt-auto flex w-full items-end justify-between px-6 pb-7 sm:pb-8 md:px-10 md:pb-10">
        <FadeIn delay={0.35} y={20} immediate>
          <p
            className={`max-w-[190px] sm:max-w-[260px] md:max-w-[330px] font-light leading-snug text-[#D7E2EA] ${
              isAmharic ? 'font-ethiopic normal-case tracking-normal' : 'uppercase tracking-wide'
            }`}
            style={{ fontSize: isAmharic ? 'clamp(0.8rem, 1.3vw, 1.15rem)' : 'clamp(0.75rem, 1.35vw, 1.35rem)' }}
          >
            {copy.heroTagline}
          </p>
        </FadeIn>

        <FadeIn delay={0.5} y={20} immediate>
          <ContactButton onClick={onOpenContact} label={copy.contactMe} />
        </FadeIn>
      </div>
    </section>
  );
}
