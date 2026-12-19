import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, ChevronDown, ExternalLink } from 'lucide-react';
import { BRAND, SERVICES } from '../data/portfolio';
import { useLanguage } from '../context/LanguageContext';
import { UI_COPY, pickText } from '../data/bilingual';
import { FadeIn } from './FadeIn';

interface ServicesSectionProps {
  onOpenPricing: () => void;
}

export function ServicesSection({ onOpenPricing }: ServicesSectionProps) {
  const { lang, isAmharic } = useLanguage();
  const copy = UI_COPY[lang];
  const [expandedNum, setExpandedNum] = useState<string | null>('05');

  const toggleService = (num: string) => {
    setExpandedNum((curr) => (curr === num ? null : num));
  };

  return (
    <section
      id="services"
      className="relative w-full rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] bg-white px-5 py-20 sm:px-8 sm:py-24 md:px-10 md:py-32 pb-28 sm:pb-36 md:pb-44 text-[#0C0C0C]"
    >
      <div className="mx-auto w-full max-w-5xl">
        <FadeIn delay={0} y={40}>
          <h2
            className={`mb-4 sm:mb-6 text-center font-black leading-none tracking-tight text-[#0C0C0C] ${
              isAmharic ? 'font-ethiopic' : 'uppercase'
            }`}
            style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
          >
            {copy.servicesHeading}
          </h2>
          <p
            className={`mx-auto mb-12 sm:mb-16 md:mb-20 max-w-xl text-center text-sm sm:text-base font-light text-[#0C0C0C]/65 ${
              isAmharic ? 'font-ethiopic' : ''
            }`}
          >
            {copy.servicesSubtitle}
          </p>
        </FadeIn>

        <div className="w-full">
          {SERVICES.map((service, i) => {
            const isOpen = expandedNum === service.number;
            const includedItems = isAmharic ? service.includedAm : service.included;
            return (
              <FadeIn key={service.number} delay={i * 0.08} y={30}>
                <div
                  className="py-8 sm:py-10 md:py-12"
                  style={{
                    borderTop: i === 0 ? '1px solid rgba(12, 12, 12, 0.15)' : undefined,
                    borderBottom: '1px solid rgba(12, 12, 12, 0.15)',
                  }}
                >
                  <div className="flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-10 md:gap-14">
                    <span
                      className="shrink-0 font-black leading-none text-[#0C0C0C] tabular-nums"
                      style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}
                    >
                      {service.number}
                    </span>

                    <div className="flex flex-1 flex-col gap-2 sm:gap-3">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <h3
                          className={`font-medium leading-tight text-[#0C0C0C] ${
                            isAmharic ? 'font-ethiopic' : 'uppercase tracking-wide'
                          }`}
                          style={{ fontSize: 'clamp(1.1rem, 2.2vw, 2.1rem)' }}
                        >
                          {pickText(lang, service.name, service.nameAm)}
                        </h3>

                        <button
                          type="button"
                          onClick={() => toggleService(service.number)}
                          aria-expanded={isOpen}
                          className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#0C0C0C]/20 px-4 py-1.5 text-xs font-medium text-[#0C0C0C] whitespace-nowrap transition-colors duration-200 hover:border-[#0C0C0C] hover:bg-[#0C0C0C]/5 ${
                            isAmharic ? 'font-ethiopic' : 'uppercase tracking-wider'
                          }`}
                        >
                          <span>{isOpen ? copy.hideDetails : copy.whatsIncluded}</span>
                          <ChevronDown
                            className={`h-3.5 w-3.5 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                          />
                        </button>
                      </div>

                      <p
                        className={`max-w-2xl font-light leading-relaxed text-[#0C0C0C]/65 ${
                          isAmharic ? 'font-ethiopic' : ''
                        }`}
                        style={{ fontSize: 'clamp(0.9rem, 1.55vw, 1.2rem)' }}
                      >
                        {pickText(lang, service.description, service.descriptionAm)}
                      </p>

                      {service.highlight ? (
                        <div className={`pt-1 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm font-medium text-[#0C0C0C] ${isAmharic ? 'font-ethiopic' : ''}`}>
                          <span className="tracking-wide">
                            {pickText(lang, service.highlight, service.highlightAm || service.highlight)}
                          </span>
                          {service.number === '05' ? (
                            <a
                              href={BRAND.ecommerceDemoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 border-b border-[#0C0C0C]/40 pb-0.5 text-xs font-semibold text-[#0C0C0C] transition-colors hover:border-[#0C0C0C] hover:text-[#0C0C0C]/75"
                            >
                              <span>{copy.viewLiveEcommerce}</span>
                              <ExternalLink className="h-3.5 w-3.5" />
                            </a>
                          ) : null}
                        </div>
                      ) : null}

                      <AnimatePresence initial={false}>
                        {isOpen ? (
                          <motion.div
                            key={`details-${service.number}`}
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                            className="overflow-hidden"
                          >
                            <div className={`mt-4 rounded-2xl border border-[#0C0C0C]/12 bg-[#0C0C0C]/[0.03] p-5 sm:p-6 ${isAmharic ? 'font-ethiopic' : ''}`}>
                              <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between border-b border-[#0C0C0C]/10 pb-3 text-xs sm:text-sm text-[#0C0C0C]/75">
                                <span>
                                  <strong className="text-[#0C0C0C]">{copy.bestForLabel}:</strong>{' '}
                                  {pickText(lang, service.bestFor, service.bestForAm)}
                                </span>
                                <span className="shrink-0 whitespace-nowrap">
                                  <strong className="text-[#0C0C0C]">{copy.timelineLabel}:</strong>{' '}
                                  {pickText(lang, service.timeline, service.timelineAm)}
                                </span>
                              </div>
                              <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 text-xs sm:text-sm text-[#0C0C0C]/85">
                                {includedItems.map((item) => (
                                  <li key={item} className="flex items-start gap-2 leading-relaxed">
                                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0C0C0C]" />
                                    <span>{item}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </motion.div>
                        ) : null}
                      </AnimatePresence>
                    </div>
                  </div>
                </div>
              </FadeIn>
            );
          })}
        </div>

        <FadeIn delay={0.15} y={20} className="mt-12 sm:mt-16 flex justify-center">
          <button
            type="button"
            onClick={onOpenPricing}
            className={`inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#0C0C0C] px-8 py-3.5 text-xs sm:text-sm font-medium text-white whitespace-nowrap transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98] ${
              isAmharic ? 'font-ethiopic' : 'uppercase tracking-widest'
            }`}
          >
            <span>{copy.viewPackages}</span>
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </FadeIn>
      </div>
    </section>
  );
}
