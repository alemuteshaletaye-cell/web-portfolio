import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  ExternalLink,
  CheckCircle2,
  Phone,
  QrCode,
  ShieldCheck,
  Smartphone,
  Users,
} from 'lucide-react';
import { BRAND, type ProjectItem } from '../data/portfolio';
import { useLanguage } from '../context/LanguageContext';
import { UI_COPY, pickText } from '../data/bilingual';
import { SmartMedia, isVideoSource } from './SmartMedia';

interface ProjectPreviewModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onStartSimilar: (projectTitle: string) => void;
}

export function ProjectPreviewModal({
  project,
  onClose,
  onStartSimilar,
}: ProjectPreviewModalProps) {
  const { lang, isAmharic } = useLanguage();
  const copy = UI_COPY[lang];
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [activeTab, setActiveTab] = useState<'overview' | 'interactive'>('overview');

  // Interactive demo states
  const [demoCartCount, setDemoCartCount] = useState(2);
  const [activeRole, setActiveRole] = useState<'qr' | 'kitchen' | 'delivery' | 'pos'>('qr');
  const [verifyState, setVerifyState] = useState<'pending' | 'verified'>('pending');

  useEffect(() => {
    setActiveImageIdx(0);
    setActiveTab('overview');
    setVerifyState('pending');
    setActiveRole('qr');
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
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
  }, [project, onClose]);

  const mediaItems = project
    ? [
        {
          src: project.col2Video || project.col2Image,
          poster: project.col2Image,
          thumb: project.col2Image,
          label: isAmharic ? 'ቀጥታ ቪዲዮ' : 'Live Video',
        },
        {
          src: project.col1Video1 || project.col1Image1,
          poster: project.col1Video1 ? undefined : project.col1Image1,
          thumb: project.col1Image1,
          label: isAmharic ? 'ምስል 1' : 'Frame 1',
        },
        {
          src: project.col1Video2 || project.col1Image2,
          poster: project.col1Video2 ? undefined : project.col1Image2,
          thumb: project.col1Image2,
          label: isAmharic ? 'ምስል 2' : 'Frame 2',
        },
      ]
    : [];
  const activeMedia = mediaItems[activeImageIdx] || mediaItems[0];

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          key="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/82 backdrop-blur-md p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            key="project-modal-panel"
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className={`dark-scroll relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-y-auto rounded-[28px] sm:rounded-[36px] border border-[#D7E2EA]/25 bg-[#0C0C0C] text-[#D7E2EA] shadow-[0_32px_90px_rgba(0,0,0,0.9)] ${
              isAmharic ? 'font-ethiopic' : ''
            }`}
          >
            {/* Sticky modal header */}
            <div className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-[#D7E2EA]/12 bg-[#0C0C0C]/95 backdrop-blur-md px-5 py-4 sm:px-8 sm:py-5">
              <div className="min-w-0">
                <div className={`flex items-center gap-2 text-xs text-[#BBCCD7]/70 ${isAmharic ? '' : 'uppercase tracking-widest'}`}>
                  <span className="tabular-nums">{project.number}</span>
                  <span aria-hidden="true">&middot;</span>
                  <span>{pickText(lang, project.category, project.categoryAm)}</span>
                  <span aria-hidden="true">&middot;</span>
                  <span>{project.year}</span>
                </div>
                <h3
                  id="project-modal-title"
                  className={`truncate text-lg sm:text-2xl font-bold text-white ${isAmharic ? '' : 'uppercase tracking-wide'}`}
                >
                  {pickText(lang, project.title, project.titleAm)}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#D7E2EA]/25 text-[#D7E2EA] transition-colors duration-200 hover:border-white hover:bg-white/10"
                aria-label={copy.closeLabel}
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex flex-col gap-6 p-5 sm:p-8">
              {/* Interactive view tabs + direct GitHub Pages link */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="inline-flex items-center gap-1 rounded-full bg-[#15171c] p-1 border border-[#D7E2EA]/12">
                  <button
                    type="button"
                    onClick={() => setActiveTab('overview')}
                    className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-medium transition-colors duration-200 whitespace-nowrap ${
                      isAmharic ? '' : 'uppercase tracking-wider'
                    } ${
                      activeTab === 'overview'
                        ? 'bg-[#D7E2EA] text-[#0C0C0C]'
                        : 'text-[#BBCCD7] hover:text-white'
                    }`}
                  >
                    {copy.caseStudyTab}
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('interactive')}
                    className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-medium transition-colors duration-200 whitespace-nowrap ${
                      isAmharic ? '' : 'uppercase tracking-wider'
                    } ${
                      activeTab === 'interactive'
                        ? 'bg-[#D7E2EA] text-[#0C0C0C]'
                        : 'text-[#BBCCD7] hover:text-white'
                    }`}
                  >
                    {copy.interactiveTab}
                  </button>
                </div>

                <a
                  href={project.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 rounded-full border border-[#D7E2EA]/45 px-4 py-2 text-xs font-medium text-white transition-colors duration-200 hover:bg-[#D7E2EA] hover:text-[#0C0C0C] whitespace-nowrap ${
                    isAmharic ? '' : 'uppercase tracking-wider'
                  }`}
                >
                  <span>{copy.openLiveSite}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>

              {activeTab === 'overview' ? (
                <>
                  {/* Main video / image viewer */}
                  <div className="flex flex-col gap-3">
                    <div className="aspect-[2.3/1] w-full overflow-hidden rounded-2xl sm:rounded-3xl bg-black border border-[#D7E2EA]/15">
                      {activeMedia ? (
                        <SmartMedia
                          src={activeMedia.src}
                          poster={activeMedia.poster}
                          preload="auto"
                          alt={`${project.title} ${activeMedia.label}`}
                          loading="eager"
                          controls={isVideoSource(activeMedia.src)}
                          fallbackTitle={project.title}
                          className="h-full w-full object-cover object-center bg-black"
                        />
                      ) : null}
                    </div>
                    <div className="grid grid-cols-3 gap-2 sm:gap-3">
                      {mediaItems.map((item, idx) => (
                        <button
                          key={`${item.src}-${idx}`}
                          type="button"
                          onClick={() => setActiveImageIdx(idx)}
                          className={`relative aspect-[2.3/1] cursor-pointer overflow-hidden rounded-xl border-2 bg-[#121418] transition-all duration-200 ${
                            activeImageIdx === idx
                              ? 'border-[#D7E2EA] opacity-100'
                              : 'border-transparent opacity-60 hover:opacity-90'
                          }`}
                          aria-label={item.label}
                        >
                          {item.thumb ? (
                            <SmartMedia
                              src={item.thumb}
                              alt={`${project.title} ${item.label}`}
                              fallbackTitle={item.label}
                              showVideoBadge={isVideoSource(item.src)}
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <SmartMedia
                              src={item.src}
                              autoPlay={false}
                              preload="metadata"
                              alt={`${project.title} video thumbnail`}
                              fallbackTitle={item.label}
                              showVideoBadge
                              className="h-full w-full object-cover"
                            />
                          )}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Summary & Deliverables */}
                  <div className="grid grid-cols-1 gap-8 md:grid-cols-3 border-t border-[#D7E2EA]/12 pt-6">
                    <div className="md:col-span-2 flex flex-col gap-4">
                      <div>
                        <p className={`text-xs text-[#BBCCD7]/65 mb-1 ${isAmharic ? '' : 'uppercase tracking-widest'}`}>
                          {pickText(lang, project.subtitle, project.subtitleAm)}
                        </p>
                        <p className="text-sm sm:text-base font-light leading-relaxed text-[#D7E2EA]/90">
                          {pickText(lang, project.summary, project.summaryAm)}
                        </p>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                        {project.highlights.map((item) => (
                          <div
                            key={item.label}
                            className="border-t border-[#D7E2EA]/15 pt-3 flex flex-col gap-1"
                          >
                            <span className={`text-xs font-semibold text-white ${isAmharic ? '' : 'uppercase tracking-wider'}`}>
                              {pickText(lang, item.label, item.labelAm)}
                            </span>
                            <span className="text-xs leading-relaxed text-[#BBCCD7]/75">
                              {pickText(lang, item.detail, item.detailAm)}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-col gap-5 border-t md:border-t-0 md:border-l border-[#D7E2EA]/12 pt-5 md:pt-0 md:pl-6">
                      <div>
                        <h4 className={`text-xs font-semibold text-[#BBCCD7]/70 mb-2.5 ${isAmharic ? '' : 'uppercase tracking-widest'}`}>
                          {copy.deliverablesLabel}
                        </h4>
                        <ul className="flex flex-col gap-2 text-xs sm:text-sm font-light text-[#D7E2EA]">
                          {(isAmharic ? project.deliverablesAm : project.deliverables).map((item) => (
                            <li key={item} className="flex items-start gap-2">
                              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#BBCCD7]/80" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h4 className={`text-xs font-semibold text-[#BBCCD7]/70 mb-1.5 ${isAmharic ? '' : 'uppercase tracking-widest'}`}>
                          {copy.stackLabel}
                        </h4>
                        <p className="text-xs leading-relaxed text-[#BBCCD7]/80">
                          {project.stack.join(' · ')}
                        </p>
                      </div>
                    </div>
                  </div>
                </>
              ) : (
                <div className="rounded-2xl sm:rounded-3xl border border-[#D7E2EA]/15 bg-[#121418] p-5 sm:p-7">
                  {project.previewType === 'pos-qr' ? (
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                      <div className="flex flex-col gap-4">
                        <div className="flex items-center gap-2 text-white">
                          <QrCode className="h-5 w-5" />
                          <h4 className="text-base font-semibold">
                            {isAmharic ? 'QR ሜኑ እና የካሸር POS ፍሰት' : 'QR Menu & Cashier POS Flow'}
                          </h4>
                        </div>
                        <p className="text-xs sm:text-sm font-light text-[#BBCCD7]/80 leading-relaxed">
                          {isAmharic
                            ? 'ደንበኛው ከጠረጴዛው QR ስካን አድርጎ ሲመርጥ ትዕዛዙ በቀጥታ ወደ ኪችን እና ካሸር ይደርሳል።'
                            : 'Sample preview showing how table QR selections move directly into the Moments Cafe kitchen & cashier queue.'}
                        </p>
                        <div className="flex flex-col divide-y divide-[#D7E2EA]/10 border-y border-[#D7E2EA]/10">
                          {[
                            { name: 'Special Ful', price: '465 ETB' },
                            { name: 'Pancake', price: '365 ETB' },
                            { name: 'French Toast', price: '275 ETB' },
                          ].map((menuItem) => (
                            <div key={menuItem.name} className="flex items-center justify-between py-3">
                              <div>
                                <p className="text-sm font-medium text-white">{menuItem.name}</p>
                                <p className="text-xs text-[#BBCCD7]/70 tabular-nums">{menuItem.price}</p>
                              </div>
                              <button
                                type="button"
                                onClick={() => setDemoCartCount((c) => c + 1)}
                                className="cursor-pointer rounded-full border border-[#D7E2EA]/35 px-3 py-1 text-xs font-medium text-white hover:bg-[#D7E2EA] hover:text-[#0C0C0C]"
                              >
                                + Add
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="flex flex-col justify-between gap-4 rounded-2xl bg-[#0C0C0C] border border-[#D7E2EA]/15 p-5">
                        <div className="flex flex-col gap-3">
                          <div className="flex items-center gap-2 text-white">
                            <ShieldCheck className="h-5 w-5" />
                            <span className="text-sm font-semibold">
                              {isAmharic ? 'Telebirr / CBE ማረጋገጫ' : 'Telebirr / CBE Verification'}
                            </span>
                          </div>
                          <p className="text-2xl font-bold text-white tabular-nums">
                            {demoCartCount} {isAmharic ? 'የተመረጡ እቃዎች' : 'items in sample order'}
                          </p>
                          <div className="rounded-xl bg-[#15171c] p-3 text-xs text-[#D7E2EA] flex items-center justify-between">
                            <span>Ref: TBR-9023-DEMO</span>
                            <span className="font-medium text-white">
                              {verifyState === 'verified'
                                ? isAmharic ? 'ተረጋግጧል' : 'Confirmed'
                                : isAmharic ? 'በመጠባበቅ ላይ' : 'Pending'}
                            </span>
                          </div>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              setVerifyState((s) => (s === 'pending' ? 'verified' : 'pending'))
                            }
                            className="cursor-pointer rounded-full border border-[#D7E2EA]/40 px-4 py-2 text-xs font-medium text-white hover:bg-[#D7E2EA] hover:text-[#0C0C0C]"
                          >
                            {isAmharic ? 'ማረጋገጫ ሞክር' : 'Toggle Cashier Confirm'}
                          </button>
                          <button
                            type="button"
                            onClick={() => setDemoCartCount(0)}
                            className="cursor-pointer rounded-full border border-[#D7E2EA]/20 px-4 py-2 text-xs text-[#BBCCD7] hover:text-white"
                          >
                            {isAmharic ? 'ዳግም ጀምር' : 'Reset'}
                          </button>
                        </div>
                      </div>
                    </div>
                  ) : null}

                  {project.previewType === 'delivery-menu' ? (
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                      <div className="flex flex-col gap-3 rounded-2xl bg-[#0C0C0C] border border-[#D7E2EA]/15 p-5">
                        <div className="flex items-center gap-2 text-white">
                          <Smartphone className="h-5 w-5" />
                          <h4 className="text-base font-semibold">
                            {isAmharic ? 'Luka Delivery አፕ ማገናኛ' : 'Luka Delivery App Integration'}
                          </h4>
                        </div>
                        <p className="text-xs sm:text-sm leading-relaxed text-[#BBCCD7]/80">
                          {isAmharic
                            ? 'ደንበኞች በቀጥታ ከQR ሜኑው ላይ Android ወይም iPhone ዴሊቨሪ አፑን ማውረድና Takeaway/Dine-in መምረጥ ይችላሉ።'
                            : 'Guests browsing the web menu can switch between Takeaway & Dine-in, or install the Android & iPhone Luka Delivery app in one tap.'}
                        </p>
                      </div>
                      <div className="flex flex-col justify-between gap-4 rounded-2xl bg-[#0C0C0C] border border-[#D7E2EA]/15 p-5">
                        <p className="text-xs sm:text-sm leading-relaxed text-[#D7E2EA]/90">
                          {isAmharic
                            ? 'ቀጥታ ዌብሳይቱን ከፍተው ሂሮ ስላይደሩን፣ የአማርኛ/እንግሊዝኛ መቀየሪያውን እና የፍለጋ ስርዓቱን ይሞክሩ።'
                            : 'Launch the live Luka Coffee deployment to explore the cold-brew hero slider, instant search, and bilingual switcher.'}
                        </p>
                        <a
                          href={project.externalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex w-fit items-center gap-2 rounded-full bg-[#D7E2EA] px-5 py-2.5 text-xs font-semibold text-[#0C0C0C]"
                        >
                          <span>{copy.openLiveSite}</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    </div>
                  ) : null}

                  {project.previewType === 'role-pos' ? (
                    <div className="flex flex-col gap-4">
                      <div className="flex items-center gap-2 text-white">
                        <Users className="h-5 w-5" />
                        <h4 className="text-base font-semibold">
                          {isAmharic ? 'የዳሪክ ቡና Role URLs መዋቅር' : 'Darik Coffee Role URL Architecture'}
                        </h4>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {[
                          { id: 'qr', label: isAmharic ? 'QR ሜኑ' : 'Guest QR' },
                          { id: 'kitchen', label: isAmharic ? 'ኪችን (ሮል 1)' : 'Kitchen (Role 1)' },
                          { id: 'delivery', label: isAmharic ? 'ዴሊቨሪ (ሮል 2)' : 'Delivery (Role 2)' },
                          { id: 'pos', label: isAmharic ? 'ካሸር POS (ሮል 3)' : 'POS & Manager (Role 3)' },
                        ].map((role) => (
                          <button
                            key={role.id}
                            type="button"
                            onClick={() => setActiveRole(role.id as typeof activeRole)}
                            className={`cursor-pointer rounded-full px-4 py-2 text-xs font-medium transition-colors ${
                              activeRole === role.id
                                ? 'bg-[#D7E2EA] text-[#0C0C0C]'
                                : 'border border-[#D7E2EA]/25 text-[#BBCCD7] hover:text-white'
                            }`}
                          >
                            {role.label}
                          </button>
                        ))}
                      </div>
                      <div className="rounded-2xl bg-[#0C0C0C] border border-[#D7E2EA]/15 p-5 text-xs sm:text-sm text-[#D7E2EA]/90 leading-relaxed">
                        {activeRole === 'qr'
                          ? isAmharic
                            ? 'ደንበኞች ጨጨብሳ፣ ፍርፍር፣ ሳንድዊች፣ ተጋቢኖ እና መጠጦችን በፎቶና በዋጋ በቀላሉ መርጠው ያዛሉ።'
                            : 'Guests browse Chechebsa, Special Chechebsa, Firfir, Egg Sandwich, Omelette, Tegabino & drinks with instant search.'
                          : activeRole === 'kitchen'
                            ? isAmharic
                              ? 'የኪችን ሰራተኞች አዳዲስ ትዕዛዞችን ብቻ በቀጥታ ስክሪን ላይ አይተው ሲያዘጋጁ "Ready" ይላሉ።'
                              : 'Focused kitchen screen displaying incoming orders in real time so chefs prepare dishes with zero paper tickets.'
                            : activeRole === 'delivery'
                              ? isAmharic
                                ? 'የዴሊቨሪ ቡድን የሚላኩ ትዕዛዞችን እና የደንበኛ ስልክ/አድራሻ በቀላሉ ይከታተላል።'
                                : 'Dedicated delivery dispatch view tracking pickup-ready orders and customer contact details.'
                              : isAmharic
                                ? 'ካሸር እና ማኔጀር የዕለት ሽያጭ፣ ክፍያ ማረጋገጫ፣ የዋጋ ማስተካከያ እና የክላውድ ሪፖርትን ይቆጣጠራሉ።'
                                : 'Full Cashier POS & Manager controls for checkout, live cloud sync, pricing updates, and daily revenue reports.'}
                      </div>
                    </div>
                  ) : null}

                  <p className="mt-4 text-xs text-[#BBCCD7]/55">
                    {isAmharic
                      ? 'ማሳሰቢያ፡ የቀጥታ ዌብሳይቶቹ በአዲስ ታብ የሚከፈቱት አብዛኞቹ ሰርቨሮች iframe ስለሚከለክሉ ነው።'
                      : 'External live apps open safely in a new browser tab so nothing is blocked by X-Frame-Options headers.'}
                  </p>
                </div>
              )}

              {/* Bottom CTA row */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-t border-[#D7E2EA]/12 pt-5">
                <a
                  href={BRAND.phoneTel}
                  className="inline-flex items-center gap-2 text-sm text-[#BBCCD7] transition-colors hover:text-white"
                >
                  <Phone className="h-4 w-4 text-[#646973]" />
                  <span>{BRAND.phoneLocal} ({BRAND.phoneIntl})</span>
                </a>
                <button
                  type="button"
                  onClick={() => onStartSimilar(project.title)}
                  className={`contact-pill-btn cursor-pointer rounded-full px-7 py-3 text-xs font-medium text-white whitespace-nowrap ${
                    isAmharic ? '' : 'uppercase tracking-widest'
                  }`}
                >
                  {copy.buildSimilar}
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
