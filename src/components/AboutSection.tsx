import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { ABOUT_DECORATIONS, BRAND } from '../data/portfolio';
import { useLanguage } from '../context/LanguageContext';
import { UI_COPY } from '../data/bilingual';
import { FadeIn } from './FadeIn';
import { AnimatedText } from './AnimatedText';
import { ContactButton } from './Buttons';
import { SmartImage } from './SmartImage';

interface AboutSectionProps {
  onOpenContact: () => void;
}

export function AboutSection({ onOpenContact }: AboutSectionProps) {
  const { lang, isAmharic } = useLanguage();
  const copy = UI_COPY[lang];
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const moonY = useTransform(scrollYProgress, [0, 1], [-42, 42]);
  const objectY = useTransform(scrollYProgress, [0, 1], [36, -36]);
  const legoY = useTransform(scrollYProgress, [0, 1], [-54, 54]);
  const groupY = useTransform(scrollYProgress, [0, 1], [46, -46]);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative flex min-h-screen w-full flex-col items-center justify-center bg-[#0C0C0C] px-5 py-20 sm:px-8 md:px-10 overflow-hidden"
    >
      {/* Top-Left: Moon icon */}
      <motion.div
        style={shouldReduceMotion ? undefined : { y: moonY }}
        className="pointer-events-none absolute top-[4%] left-[1%] sm:left-[2%] md:left-[4%] z-0 will-change-transform"
      >
        <FadeIn delay={0.1} x={-80} y={0} duration={0.9}>
          <SmartImage
            src={ABOUT_DECORATIONS.moon.src}
            alt={ABOUT_DECORATIONS.moon.alt}
            className="w-[120px] sm:w-[160px] md:w-[210px] h-auto object-contain select-none"
            fallbackClassName="hidden"
          />
        </FadeIn>
      </motion.div>

      {/* Bottom-Left: 3D object */}
      <motion.div
        style={shouldReduceMotion ? undefined : { y: objectY }}
        className="pointer-events-none absolute bottom-[8%] left-[3%] sm:left-[6%] md:left-[10%] z-0 will-change-transform"
      >
        <FadeIn delay={0.25} x={-80} y={0} duration={0.9}>
          <SmartImage
            src={ABOUT_DECORATIONS.object.src}
            alt={ABOUT_DECORATIONS.object.alt}
            className="w-[100px] sm:w-[140px] md:w-[180px] h-auto object-contain select-none"
            fallbackClassName="hidden"
          />
        </FadeIn>
      </motion.div>

      {/* Top-Right: Lego icon */}
      <motion.div
        style={shouldReduceMotion ? undefined : { y: legoY }}
        className="pointer-events-none absolute top-[4%] right-[1%] sm:right-[2%] md:right-[4%] z-0 will-change-transform"
      >
        <FadeIn delay={0.15} x={80} y={0} duration={0.9}>
          <SmartImage
            src={ABOUT_DECORATIONS.lego.src}
            alt={ABOUT_DECORATIONS.lego.alt}
            className="w-[120px] sm:w-[160px] md:w-[210px] h-auto object-contain select-none"
            fallbackClassName="hidden"
          />
        </FadeIn>
      </motion.div>

      {/* Bottom-Right: 3D group */}
      <motion.div
        style={shouldReduceMotion ? undefined : { y: groupY }}
        className="pointer-events-none absolute bottom-[8%] right-[3%] sm:right-[6%] md:right-[10%] z-0 will-change-transform"
      >
        <FadeIn delay={0.3} x={80} y={0} duration={0.9}>
          <SmartImage
            src={ABOUT_DECORATIONS.group.src}
            alt={ABOUT_DECORATIONS.group.alt}
            className="w-[130px] sm:w-[170px] md:w-[220px] h-auto object-contain select-none"
            fallbackClassName="hidden"
          />
        </FadeIn>
      </motion.div>

      {/* Center Content */}
      <div className="relative z-10 flex w-full max-w-4xl flex-col items-center gap-12 sm:gap-14 md:gap-16">
        <div className="flex flex-col items-center gap-8 sm:gap-12 md:gap-14">
          <FadeIn delay={0} y={40}>
            <h2
              className={`hero-heading text-center font-black leading-none tracking-tight ${
                isAmharic ? 'font-ethiopic' : 'uppercase'
              }`}
              style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
            >
              {copy.aboutHeading}
            </h2>
          </FadeIn>

          {isAmharic ? (
            <FadeIn delay={0.1} y={20}>
              <p className="font-ethiopic max-w-[650px] text-center font-medium leading-loose text-[#D7E2EA] text-[clamp(1rem,1.9vw,1.3rem)]">
                {copy.aboutBody}
              </p>
            </FadeIn>
          ) : (
            <AnimatedText
              text={copy.aboutBody}
              className="max-w-[640px] text-center font-medium leading-relaxed text-[#D7E2EA] text-[clamp(1rem,2vw,1.35rem)]"
            />
          )}
        </div>

        {/* Editorial proof strip */}
        <FadeIn delay={0.12} y={20} className="w-full max-w-2xl">
          <div className="grid grid-cols-3 border-y border-[#D7E2EA]/15 py-6 sm:py-7 divide-x divide-[#D7E2EA]/15">
            {copy.aboutStats.map((stat) => (
              <div key={stat.label} className="flex flex-col items-center justify-center px-2 sm:px-5 text-center gap-1.5">
                <span className="hero-heading font-black tabular-nums leading-none text-2xl sm:text-4xl md:text-5xl">
                  {stat.value}
                </span>
                <span
                  className={`text-[11px] sm:text-xs font-light text-[#BBCCD7]/75 leading-snug max-w-[160px] ${
                    isAmharic ? 'font-ethiopic' : 'tracking-wide'
                  }`}
                >
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </FadeIn>

        {/* Actions: Contact + Live E-Commerce Demo */}
        <FadeIn delay={0.18} y={24} className="flex flex-col items-center gap-3">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <ContactButton onClick={onOpenContact} label={copy.contactMe} />

            <a
              href={BRAND.ecommerceDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`group inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-[#D7E2EA]/40 bg-[#D7E2EA]/[0.05] px-6 py-3.5 text-xs sm:text-sm font-medium text-[#D7E2EA] whitespace-nowrap transition-all duration-300 hover:border-white hover:bg-[#D7E2EA]/12 hover:text-white active:scale-[0.98] ${
                isAmharic ? 'font-ethiopic' : 'uppercase tracking-widest'
              }`}
            >
              <span>{copy.aboutEcommerceCta}</span>
              <ExternalLink className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
          <a
            href={BRAND.ecommerceDemoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[11px] sm:text-xs tracking-wide text-[#BBCCD7]/55 transition-colors hover:text-[#D7E2EA]"
          >
            {copy.aboutEcommerceSub}
          </a>
        </FadeIn>
      </div>
    </section>
  );
}
