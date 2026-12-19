import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Phone,
  Mail,
  MapPin,
  Copy,
  Check,
  ExternalLink,
  Radar,
  CheckCircle2,
  Globe,
} from 'lucide-react';
import {
  BRAND,
  PRICING_PACKAGES,
  buildGmailComposeUrl,
  buildMailtoUrl,
} from '../data/portfolio';
import { useLanguage } from '../context/LanguageContext';
import { UI_COPY, pickText } from '../data/bilingual';

interface ContactModalProps {
  isOpen: boolean;
  initialTab?: 'contact' | 'pricing';
  prefillProject?: string | null;
  onClose: () => void;
  onOpenLeadRadar: () => void;
}

export function ContactModal({
  isOpen,
  initialTab = 'contact',
  prefillProject = null,
  onClose,
  onOpenLeadRadar,
}: ContactModalProps) {
  const { lang, toggleLang, isAmharic } = useLanguage();
  const copy = UI_COPY[lang];
  const [tab, setTab] = useState<'contact' | 'pricing'>(initialTab);
  const [copiedField, setCopiedField] = useState<'phone' | 'email' | null>(null);
  const [clientName, setClientName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [serviceChoice, setServiceChoice] = useState('Kavod Smart Cafe & Restaurant POS Suite');
  const [message, setMessage] = useState('');

  useEffect(() => {
    setTab(initialTab);
  }, [initialTab, isOpen]);

  useEffect(() => {
    if (prefillProject) {
      setMessage(
        isAmharic
          ? `ሰላም ተሻለ፣ በፖርትፎሊዮህ ላይ "${prefillProject}" አይቼ ተመሳሳይ ስራ እንድንሰራ እፈልጋለሁ።`
          : `Hi Teshale, I saw "${prefillProject}" on your portfolio and would love to discuss a similar project.`
      );
    }
  }, [prefillProject, isAmharic]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const handleCopy = async (value: string, field: 'phone' | 'email') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 1800);
    } catch {
      // Fallback ignored
    }
  };

  const composedSubject = `Project Inquiry: ${serviceChoice}${businessName ? ` — ${businessName}` : ''}`;
  const composedBody = `Hello Teshale,\n\nName: ${clientName || '(Your name)'}\nBusiness / Brand: ${businessName || '(Your cafe/store/brand)'}\nPackage / Service: ${serviceChoice}\n\n${message || 'I would like to request a detailed quote and timeline.'}\n\nSent via Kavod Tech Solution portfolio`;

  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          key="contact-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/82 backdrop-blur-md p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-modal-title"
        >
          <motion.div
            key="contact-modal-panel"
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className={`dark-scroll relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-y-auto rounded-[28px] sm:rounded-[36px] border border-[#D7E2EA]/25 bg-[#0C0C0C] text-[#D7E2EA] shadow-[0_32px_90px_rgba(0,0,0,0.9)] ${
              isAmharic ? 'font-ethiopic' : ''
            }`}
          >
            {/* Header */}
            <div className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-[#D7E2EA]/12 bg-[#0C0C0C]/95 backdrop-blur-md px-5 py-4 sm:px-8 sm:py-5">
              <div>
                <p className="text-xs uppercase tracking-widest text-[#BBCCD7]/65">
                  {BRAND.studioName} &middot; {BRAND.designLabel}
                </p>
                <h3 id="contact-modal-title" className={`text-xl sm:text-2xl font-bold text-white ${isAmharic ? '' : 'uppercase tracking-wide'}`}>
                  {tab === 'contact' ? copy.startProject : copy.packagesHeading}
                </h3>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={toggleLang}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#D7E2EA]/30 px-3 py-1.5 text-xs font-medium text-[#D7E2EA] hover:border-white hover:bg-[#D7E2EA]/10 font-ethiopic"
                >
                  <Globe className="h-3.5 w-3.5" />
                  <span>{copy.switchLangLabel}</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#D7E2EA]/25 text-[#D7E2EA] hover:border-white hover:bg-white/10"
                  aria-label={copy.closeLabel}
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div className="flex flex-col gap-6 p-5 sm:p-8">
              {/* Switcher */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="inline-flex items-center gap-1 rounded-full bg-[#15171c] p-1 border border-[#D7E2EA]/12">
                  <button
                    type="button"
                    onClick={() => setTab('contact')}
                    className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
                      isAmharic ? '' : 'uppercase tracking-wider'
                    } ${
                      tab === 'contact'
                        ? 'bg-[#D7E2EA] text-[#0C0C0C]'
                        : 'text-[#BBCCD7] hover:text-white'
                    }`}
                  >
                    {copy.directContactTab}
                  </button>
                  <button
                    type="button"
                    onClick={() => setTab('pricing')}
                    className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
                      isAmharic ? '' : 'uppercase tracking-wider'
                    } ${
                      tab === 'pricing'
                        ? 'bg-[#D7E2EA] text-[#0C0C0C]'
                        : 'text-[#BBCCD7] hover:text-white'
                    }`}
                  >
                    {copy.pricingTab}
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenLeadRadar();
                  }}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#D7E2EA]/25 px-4 py-2 text-xs font-medium uppercase tracking-wider text-[#D7E2EA] transition-colors hover:bg-[#D7E2EA]/10"
                >
                  <Radar className="h-3.5 w-3.5" />
                  <span>{copy.leadRadarBtn}</span>
                </button>
              </div>

              {tab === 'contact' ? (
                <div className="grid grid-cols-1 gap-6 md:grid-cols-5">
                  {/* Left: Direct channels */}
                  <div className="md:col-span-2 flex flex-col gap-4">
                    <div className="rounded-2xl border border-[#D7E2EA]/15 bg-[#121418] p-5 flex flex-col gap-4">
                      <div>
                        <p className="text-xs text-[#BBCCD7]/60">{copy.founderLabel}</p>
                        <p className="text-base font-semibold text-white mt-0.5">{BRAND.legalName}</p>
                      </div>

                      <div className="flex items-start justify-between gap-2 border-t border-[#D7E2EA]/10 pt-4">
                        <a href={BRAND.phoneTel} className="group flex flex-col">
                          <span className="inline-flex items-center gap-1.5 text-xs text-[#BBCCD7]/65">
                            <Phone className="h-3.5 w-3.5" /> {copy.phoneLabel}
                          </span>
                          <span className="text-base font-medium text-white group-hover:underline tabular-nums">
                            {BRAND.phoneLocal}
                          </span>
                          <span className="text-xs text-[#BBCCD7]/65 tabular-nums">{BRAND.phoneIntl}</span>
                        </a>
                        <button
                          type="button"
                          onClick={() => handleCopy(BRAND.phoneLocal, 'phone')}
                          className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#D7E2EA]/20 text-[#BBCCD7] hover:text-white"
                          aria-label="Copy phone number"
                        >
                          {copiedField === 'phone' ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                        </button>
                      </div>

                      <div className="flex items-start justify-between gap-2 border-t border-[#D7E2EA]/10 pt-4">
                        <a href={`mailto:${BRAND.email}`} className="group flex flex-col min-w-0">
                          <span className="inline-flex items-center gap-1.5 text-xs text-[#BBCCD7]/65">
                            <Mail className="h-3.5 w-3.5" /> {copy.emailLabel}
                          </span>
                          <span className="text-sm font-medium text-white break-all group-hover:underline">
                            {BRAND.email}
                          </span>
                        </a>
                        <button
                          type="button"
                          onClick={() => handleCopy(BRAND.email, 'email')}
                          className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#D7E2EA]/20 text-[#BBCCD7] hover:text-white"
                          aria-label="Copy email address"
                        >
                          {copiedField === 'email' ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                        </button>
                      </div>

                      <div className="border-t border-[#D7E2EA]/10 pt-4">
                        <span className="inline-flex items-center gap-1.5 text-xs text-[#BBCCD7]/65">
                          <MapPin className="h-3.5 w-3.5" /> {copy.locationLabel}
                        </span>
                        <p className="text-sm font-medium text-white mt-0.5">
                          {pickText(lang, BRAND.location, BRAND.locationAm)}
                        </p>
                      </div>
                    </div>

                    <a
                      href={BRAND.phoneTel}
                      className={`flex items-center justify-center gap-2 rounded-full border-2 border-[#D7E2EA] px-5 py-3 text-xs font-semibold text-[#D7E2EA] transition-colors hover:bg-[#D7E2EA]/10 ${
                        isAmharic ? '' : 'uppercase tracking-widest'
                      }`}
                    >
                      <Phone className="h-4 w-4" />
                      <span>{copy.callLabel} {BRAND.phoneLocal}</span>
                    </a>
                  </div>

                  {/* Right: Quick inquiry composer */}
                  <div className="md:col-span-3 rounded-2xl border border-[#D7E2EA]/15 bg-[#121418] p-5 flex flex-col gap-4">
                    <p className="text-xs text-[#BBCCD7]/70">{copy.quickInquiryTitle}</p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <label className="flex flex-col gap-1.5 text-xs text-[#BBCCD7]/80">
                        <span>{copy.yourName}</span>
                        <input
                          type="text"
                          value={clientName}
                          onChange={(e) => setClientName(e.target.value)}
                          placeholder={isAmharic ? 'ምሳሌ፡ ዳዊት ከበደ' : 'e.g. Dawit Kebede'}
                          className="rounded-xl border border-[#D7E2EA]/20 bg-[#0C0C0C] px-3.5 py-2.5 text-sm text-white placeholder:text-[#646973] focus:border-[#D7E2EA] focus:outline-none"
                        />
                      </label>
                      <label className="flex flex-col gap-1.5 text-xs text-[#BBCCD7]/80">
                        <span>{copy.businessName}</span>
                        <input
                          type="text"
                          value={businessName}
                          onChange={(e) => setBusinessName(e.target.value)}
                          placeholder={isAmharic ? 'ምሳሌ፡ ሞመንትስ ካፌ' : 'e.g. Moments Cafe'}
                          className="rounded-xl border border-[#D7E2EA]/20 bg-[#0C0C0C] px-3.5 py-2.5 text-sm text-white placeholder:text-[#646973] focus:border-[#D7E2EA] focus:outline-none"
                        />
                      </label>
                    </div>

                    <label className="flex flex-col gap-1.5 text-xs text-[#BBCCD7]/80">
                      <span>{copy.serviceNeeded}</span>
                      <select
                        value={serviceChoice}
                        onChange={(e) => setServiceChoice(e.target.value)}
                        className="rounded-xl border border-[#D7E2EA]/20 bg-[#0C0C0C] px-3.5 py-2.5 text-sm text-white focus:border-[#D7E2EA] focus:outline-none"
                      >
                        <option>Paperless QR Menu &amp; Digital Catalog</option>
                        <option>Kavod Smart Cafe &amp; Restaurant POS Suite</option>
                        <option>E-Commerce &amp; Clothing Store Website</option>
                        <option>3D Visuals, Motion Design &amp; Branding Pack</option>
                      </select>
                    </label>

                    <label className="flex flex-col gap-1.5 text-xs text-[#BBCCD7]/80">
                      <span>{copy.projectNotes}</span>
                      <textarea
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder={
                          isAmharic
                            ? 'አድራሻዎን፣ የምርት ብዛት፣ የጊዜ ገደብ ወይም የሚፈልጉትን ዲዛይን ይግለጹ...'
                            : 'Share your location, menu/catalog size, timeline, or design vision...'
                        }
                        className="resize-none rounded-xl border border-[#D7E2EA]/20 bg-[#0C0C0C] px-3.5 py-2.5 text-sm text-white placeholder:text-[#646973] focus:border-[#D7E2EA] focus:outline-none"
                      />
                    </label>

                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      <a
                        href={buildGmailComposeUrl(BRAND.email, composedSubject, composedBody)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`contact-pill-btn inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-medium text-white ${
                          isAmharic ? '' : 'uppercase tracking-widest'
                        }`}
                      >
                        <span>{copy.composeGmail}</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                      <a
                        href={buildMailtoUrl(BRAND.email, composedSubject, composedBody)}
                        className={`inline-flex items-center gap-2 rounded-full border border-[#D7E2EA]/35 px-5 py-3 text-xs font-medium text-[#D7E2EA] hover:bg-[#D7E2EA]/10 ${
                          isAmharic ? '' : 'uppercase tracking-widest'
                        }`}
                      >
                        <Mail className="h-3.5 w-3.5" />
                        <span>{copy.defaultMailApp}</span>
                      </a>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                  {PRICING_PACKAGES.map((pkg) => (
                    <div
                      key={pkg.id}
                      className={`flex flex-col justify-between gap-6 rounded-2xl border p-5 sm:p-6 ${
                        pkg.featured
                          ? 'border-[#D7E2EA] bg-[#161920]'
                          : 'border-[#D7E2EA]/15 bg-[#121418]'
                      }`}
                    >
                      <div className="flex flex-col gap-3">
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#BBCCD7]/75">
                          <span className={isAmharic ? 'font-medium text-white' : 'uppercase tracking-widest font-medium text-white'}>
                            {pickText(lang, pkg.tier, pkg.tierAm)}
                          </span>
                          <span>{pickText(lang, pkg.cadence, pkg.cadenceAm)}</span>
                        </div>

                        <h4 className={`text-lg sm:text-xl font-bold text-white ${isAmharic ? '' : 'uppercase tracking-wide'}`}>
                          {pickText(lang, pkg.title, pkg.titleAm)}
                        </h4>

                        <p className="text-xl font-black text-[#D7E2EA]">
                          {pickText(lang, pkg.priceLabel, pkg.priceLabelAm)}
                        </p>

                        <p className="text-xs leading-relaxed text-[#BBCCD7]/80">
                          {pickText(lang, pkg.summary, pkg.summaryAm)}
                        </p>

                        <p className="rounded-xl bg-[#0C0C0C] border border-[#D7E2EA]/10 px-3.5 py-2 text-xs text-[#BBCCD7]/85">
                          <strong className="text-white">{copy.bestForLabel}:</strong>{' '}
                          {pickText(lang, pkg.bestFor, pkg.bestForAm)}
                        </p>

                        <div className="flex flex-col gap-4 pt-2">
                          {pkg.groups.map((group) => (
                            <div key={group.heading} className="flex flex-col gap-2">
                              <p className={`text-xs font-semibold text-white/90 border-b border-[#D7E2EA]/10 pb-1 ${isAmharic ? '' : 'uppercase tracking-wider'}`}>
                                {pickText(lang, group.heading, group.headingAm)}
                              </p>
                              <ul className="flex flex-col gap-1.5 text-xs text-[#D7E2EA]/90">
                                {(isAmharic ? group.pointsAm : group.points).map((point) => (
                                  <li key={point} className="flex items-start gap-2 leading-relaxed">
                                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#BBCCD7]" />
                                    <span>{point}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>

                        <p className="border-t border-[#D7E2EA]/10 pt-3 text-[11px] leading-relaxed text-[#BBCCD7]/75">
                          <strong className="text-white">{copy.handoverLabel}:</strong>{' '}
                          {pickText(lang, pkg.handover, pkg.handoverAm)}
                        </p>
                      </div>

                      <div className="flex flex-col gap-2.5">
                        {pkg.id === 'ecommerce-retail' ? (
                          <a
                            href={BRAND.ecommerceDemoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`inline-flex items-center justify-center gap-2 rounded-full border border-[#D7E2EA]/25 bg-white/[0.03] px-5 py-2.5 text-xs font-medium text-[#D7E2EA] transition-colors hover:border-white hover:bg-white/10 ${
                              isAmharic ? '' : 'uppercase tracking-widest'
                            }`}
                          >
                            <span>{copy.viewLiveEcommerce}</span>
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        ) : null}
                        <button
                          type="button"
                          onClick={() => {
                            setServiceChoice(pkg.title);
                            setTab('contact');
                          }}
                          className={`cursor-pointer rounded-full px-5 py-3 text-xs font-semibold transition-colors ${
                            isAmharic ? '' : 'uppercase tracking-widest'
                          } ${
                            pkg.featured
                              ? 'bg-[#D7E2EA] text-[#0C0C0C] hover:bg-white'
                              : 'border border-[#D7E2EA]/35 text-[#D7E2EA] hover:bg-[#D7E2EA]/10'
                          }`}
                        >
                          {copy.requestPackage}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
