import React from 'react';
import { Phone, Mail, MapPin, Radar, ArrowUpRight, Globe, QrCode } from 'lucide-react';
import { BRAND } from '../data/portfolio';
import { useLanguage } from '../context/LanguageContext';
import { UI_COPY, pickText } from '../data/bilingual';

interface FooterProps {
  onOpenLeadRadar: () => void;
  onOpenContact: () => void;
  onOpenPricing: () => void;
  onOpenQR: () => void;
}

export function Footer({ onOpenLeadRadar, onOpenContact, onOpenPricing, onOpenQR }: FooterProps) {
  const { lang, toggleLang, isAmharic } = useLanguage();
  const copy = UI_COPY[lang];
  const year = new Date().getFullYear();

  return (
    <footer
      className={`w-full border-t border-[#D7E2EA]/12 bg-[#0C0C0C] px-6 py-14 sm:px-10 md:py-16 text-[#D7E2EA] ${
        isAmharic ? 'font-ethiopic' : ''
      }`}
    >
      <div className="mx-auto flex w-full max-w-[1380px] flex-col gap-10 md:flex-row md:items-end md:justify-between">
        <div className="flex flex-col gap-3">
          <p className="text-xl sm:text-2xl font-bold uppercase tracking-wide text-[#D7E2EA]">
            {BRAND.displayName} <span className="text-[#646973]">/</span> {BRAND.studioName}
          </p>
          <p className="text-sm font-light text-[#BBCCD7]/70 max-w-md leading-relaxed">
            {copy.footerTagline}
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-sm text-[#BBCCD7]">
            <a
              href={BRAND.phoneTel}
              className="inline-flex items-center gap-1.5 transition-opacity duration-200 hover:opacity-75 whitespace-nowrap"
            >
              <Phone className="h-3.5 w-3.5 text-[#646973]" />
              <span>{BRAND.phoneLocal}</span>
            </a>
            <a
              href={`mailto:${BRAND.email}`}
              className="inline-flex items-center gap-1.5 transition-opacity duration-200 hover:opacity-75 whitespace-nowrap"
            >
              <Mail className="h-3.5 w-3.5 text-[#646973]" />
              <span>{BRAND.email}</span>
            </a>
            <span className="inline-flex items-center gap-1.5 whitespace-nowrap text-[#BBCCD7]/80">
              <MapPin className="h-3.5 w-3.5 text-[#646973]" />
              <span>{pickText(lang, BRAND.location, BRAND.locationAm)}</span>
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={toggleLang}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#D7E2EA]/30 px-4 py-2.5 text-xs font-medium text-[#D7E2EA] whitespace-nowrap hover:border-white hover:bg-[#D7E2EA]/10 font-ethiopic"
          >
            <Globe className="h-3.5 w-3.5" />
            <span>{copy.switchLangLabel}</span>
          </button>
          <button
            type="button"
            onClick={onOpenQR}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#D7E2EA]/35 bg-[#D7E2EA]/[0.06] px-5 py-2.5 text-xs font-medium text-[#D7E2EA] whitespace-nowrap transition-colors duration-200 hover:border-white hover:bg-[#D7E2EA]/14"
          >
            <QrCode className="h-3.5 w-3.5" />
            <span>{copy.qrCardBtn}</span>
          </button>
          <button
            type="button"
            onClick={onOpenLeadRadar}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#D7E2EA]/25 px-5 py-2.5 text-xs font-medium uppercase tracking-widest text-[#D7E2EA] whitespace-nowrap transition-colors duration-200 hover:border-[#D7E2EA]/60 hover:bg-[#D7E2EA]/10"
          >
            <Radar className="h-3.5 w-3.5" />
            <span>{copy.leadRadarBtn}</span>
          </button>
          <button
            type="button"
            onClick={onOpenPricing}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#D7E2EA]/20 px-5 py-2.5 text-xs font-medium text-[#BBCCD7] whitespace-nowrap hover:border-[#D7E2EA]/50 hover:text-white ${
              isAmharic ? '' : 'uppercase tracking-widest'
            }`}
          >
            <span>{copy.packagesBtn}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={onOpenContact}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#D7E2EA]/20 px-5 py-2.5 text-xs font-medium text-[#BBCCD7] whitespace-nowrap hover:border-[#D7E2EA]/50 hover:text-white ${
              isAmharic ? '' : 'uppercase tracking-widest'
            }`}
          >
            <span>{copy.navContact}</span>
          </button>
        </div>
      </div>

      <div className="mx-auto mt-10 flex w-full max-w-[1380px] flex-col gap-2 border-t border-[#D7E2EA]/10 pt-6 text-xs text-[#BBCCD7]/50 sm:flex-row sm:items-center sm:justify-between">
        <span>&copy; {year} {BRAND.legalName} &middot; {BRAND.studioName}</span>
        <span>{copy.footerBottomNote}</span>
      </div>
    </footer>
  );
}
