import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import QRCode from 'qrcode';
import {
  X,
  Download,
  Copy,
  Check,
  QrCode,
  FileCode2,
  UserPlus,
  ExternalLink,
} from 'lucide-react';
import { BRAND } from '../data/portfolio';
import { useLanguage } from '../context/LanguageContext';
import { UI_COPY, pickText } from '../data/bilingual';

interface BusinessCardQRModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function BusinessCardQRModal({ isOpen, onClose }: BusinessCardQRModalProps) {
  const { lang, isAmharic } = useLanguage();
  const copy = UI_COPY[lang];
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [pngUrl, setPngUrl] = useState<string>('');
  const [svgMarkup, setSvgMarkup] = useState<string>('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    let active = true;

    const darkColor = theme === 'light' ? '#0C0C0C' : '#FFFFFF';
    const lightColor = theme === 'light' ? '#FFFFFF' : '#0C0C0C';

    const generate = async () => {
      try {
        const [dataUrl, svg] = await Promise.all([
          QRCode.toDataURL(BRAND.portfolioUrl, {
            errorCorrectionLevel: 'H',
            margin: 2,
            width: 1200,
            color: { dark: darkColor, light: lightColor },
          }),
          QRCode.toString(BRAND.portfolioUrl, {
            type: 'svg',
            errorCorrectionLevel: 'H',
            margin: 2,
            color: { dark: darkColor, light: lightColor },
          }),
        ]);
        if (active) {
          setPngUrl(dataUrl);
          setSvgMarkup(svg);
        }
      } catch {
        // Ignore generation failure
      }
    };

    generate();
    return () => {
      active = false;
    };
  }, [isOpen, theme]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose]);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(BRAND.portfolioUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const handleDownloadPng = () => {
    if (!pngUrl) return;
    const a = document.createElement('a');
    a.href = pngUrl;
    a.download = `teshale-kavod-qr-${theme}.png`;
    a.click();
  };

  const handleDownloadSvg = () => {
    if (!svgMarkup) return;
    const blob = new Blob([svgMarkup], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `teshale-kavod-qr-${theme}.svg`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleDownloadVcf = () => {
    const vcf = [
      'BEGIN:VCARD',
      'VERSION:3.0',
      `FN:${BRAND.legalName}`,
      `N:Alemu;Teshale;Taye;;`,
      `ORG:${BRAND.studioName} (${BRAND.designLabel})`,
      'TITLE:Founder & 3D / Web Systems Creator',
      `TEL;TYPE=CELL,VOICE:${BRAND.phoneIntl.replace(/\s+/g, '')}`,
      `EMAIL:${BRAND.email}`,
      `URL:${BRAND.portfolioUrl}`,
      `ADR;TYPE=WORK:;;Addis Ababa;;;Ethiopia`,
      'END:VCARD',
    ].join('\r\n');
    const blob = new Blob([vcf], { type: 'text/vcard;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Teshale-Taye-Kavod-Tech.vcf';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          key="qr-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/82 backdrop-blur-md p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="qr-modal-title"
        >
          <motion.div
            key="qr-modal-panel"
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className={`dark-scroll relative flex max-h-[92vh] w-full max-w-3xl flex-col overflow-y-auto rounded-[28px] sm:rounded-[34px] border border-[#D7E2EA]/25 bg-[#0C0C0C] text-[#D7E2EA] shadow-[0_32px_90px_rgba(0,0,0,0.9)] ${
              isAmharic ? 'font-ethiopic' : ''
            }`}
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-4 border-b border-[#D7E2EA]/12 px-5 py-4 sm:px-8 sm:py-5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D7E2EA]/25 bg-[#15171c]">
                  <QrCode className="h-5 w-5 text-[#D7E2EA]" />
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-widest text-[#BBCCD7]/60">
                    {BRAND.studioName}
                  </p>
                  <h3 id="qr-modal-title" className={`text-lg sm:text-xl font-bold text-white ${isAmharic ? '' : 'uppercase tracking-wide'}`}>
                    {copy.qrCardTitle}
                  </h3>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#D7E2EA]/25 text-[#D7E2EA] hover:border-white hover:bg-white/10"
                aria-label={copy.closeLabel}
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex flex-col gap-6 p-5 sm:p-8">
              <p className="text-xs sm:text-sm font-light leading-relaxed text-[#BBCCD7]/80">
                {copy.qrCardSubtitle}
              </p>

              {/* Theme toggle */}
              <div className="inline-flex w-fit items-center gap-1 rounded-full border border-[#D7E2EA]/15 bg-[#15171c] p-1">
                <button
                  type="button"
                  onClick={() => setTheme('light')}
                  className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
                    theme === 'light'
                      ? 'bg-white text-[#0C0C0C]'
                      : 'text-[#BBCCD7] hover:text-white'
                  }`}
                >
                  {copy.qrLightTheme}
                </button>
                <button
                  type="button"
                  onClick={() => setTheme('dark')}
                  className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
                    theme === 'dark'
                      ? 'bg-[#D7E2EA] text-[#0C0C0C]'
                      : 'text-[#BBCCD7] hover:text-white'
                  }`}
                >
                  {copy.qrDarkTheme}
                </button>
              </div>

              {/* Business card mockup preview */}
              <div className="flex flex-col gap-2">
                <span className="text-[11px] uppercase tracking-widest text-[#BBCCD7]/55">
                  {copy.qrPreviewLabel}
                </span>
                <div
                  className={`grid grid-cols-1 sm:grid-cols-12 items-center gap-6 rounded-2xl border p-6 sm:p-7 transition-colors ${
                    theme === 'light'
                      ? 'border-black/15 bg-white text-[#0C0C0C]'
                      : 'border-[#D7E2EA]/25 bg-[#0C0C0C] text-[#D7E2EA]'
                  }`}
                >
                  <div className="sm:col-span-7 flex flex-col gap-2">
                    <p
                      className={`text-[11px] uppercase tracking-[0.2em] ${
                        theme === 'light' ? 'text-[#0C0C0C]/55' : 'text-[#BBCCD7]/60'
                      }`}
                    >
                      {BRAND.studioName} &middot; {BRAND.designLabel}
                    </p>
                    <h4
                      className={`text-2xl sm:text-3xl font-black uppercase tracking-tight leading-none ${
                        theme === 'light' ? 'text-[#0C0C0C]' : 'text-white'
                      }`}
                    >
                      {BRAND.displayName}
                    </h4>
                    <p
                      className={`text-xs sm:text-sm font-medium ${
                        theme === 'light' ? 'text-[#0C0C0C]/70' : 'text-[#BBCCD7]/80'
                      }`}
                    >
                      3D Creator &middot; E-Commerce &amp; Paperless Web Systems
                    </p>
                    <div
                      className={`mt-3 flex flex-col gap-1 border-t pt-3 text-xs tabular-nums ${
                        theme === 'light'
                          ? 'border-[#0C0C0C]/15 text-[#0C0C0C]/80'
                          : 'border-[#D7E2EA]/15 text-[#BBCCD7]/85'
                      }`}
                    >
                      <span>{BRAND.phoneLocal} &middot; {BRAND.phoneIntl}</span>
                      <span>{BRAND.email}</span>
                      <span>{pickText(lang, BRAND.location, BRAND.locationAm)}</span>
                      <span className="font-semibold pt-0.5 break-all">
                        {BRAND.portfolioDisplayUrl}
                      </span>
                    </div>
                  </div>

                  <div className="sm:col-span-5 flex flex-col items-center justify-center gap-2">
                    <div
                      className={`flex h-44 w-44 sm:h-48 sm:w-48 items-center justify-center rounded-xl p-2 border ${
                        theme === 'light'
                          ? 'bg-white border-black/10'
                          : 'bg-[#0C0C0C] border-[#D7E2EA]/20'
                      }`}
                    >
                      {pngUrl ? (
                        <img
                          src={pngUrl}
                          alt={`QR code for ${BRAND.portfolioUrl}`}
                          className="h-full w-full object-contain"
                        />
                      ) : (
                        <QrCode className="h-12 w-12 opacity-40" />
                      )}
                    </div>
                    <span
                      className={`text-[10px] uppercase tracking-widest ${
                        theme === 'light' ? 'text-[#0C0C0C]/55' : 'text-[#BBCCD7]/55'
                      }`}
                    >
                      Scan to view portfolio
                    </span>
                  </div>
                </div>
              </div>

              {/* Exact print link row */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-[#D7E2EA]/15 bg-[#121418] px-4 py-3">
                <div className="min-w-0">
                  <p className="text-[11px] text-[#BBCCD7]/60">{copy.qrPrintTextLabel}</p>
                  <a
                    href={BRAND.portfolioUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-white hover:underline break-all"
                  >
                    <span>{BRAND.portfolioUrl}</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-70" />
                  </a>
                </div>
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-full border border-[#D7E2EA]/30 px-4 py-2 text-xs font-medium text-[#D7E2EA] hover:border-white hover:bg-white/10"
                >
                  {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>{copied ? copy.qrCopied : copy.qrCopyLink}</span>
                </button>
              </div>

              {/* Download actions */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <button
                  type="button"
                  onClick={handleDownloadPng}
                  disabled={!pngUrl}
                  className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-[#D7E2EA] px-5 py-3 text-xs font-semibold text-[#0C0C0C] transition-colors hover:bg-white disabled:opacity-50"
                >
                  <Download className="h-4 w-4" />
                  <span>{copy.qrDownloadPng}</span>
                </button>
                <button
                  type="button"
                  onClick={handleDownloadSvg}
                  disabled={!svgMarkup}
                  className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border border-[#D7E2EA]/35 px-5 py-3 text-xs font-semibold text-[#D7E2EA] transition-colors hover:border-white hover:bg-white/10 disabled:opacity-50"
                >
                  <FileCode2 className="h-4 w-4" />
                  <span>{copy.qrDownloadSvg}</span>
                </button>
                <button
                  type="button"
                  onClick={handleDownloadVcf}
                  className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border border-[#D7E2EA]/25 px-5 py-3 text-xs font-medium text-[#BBCCD7] transition-colors hover:border-white hover:text-white hover:bg-white/10"
                >
                  <UserPlus className="h-4 w-4" />
                  <span>{copy.qrDownloadVcf}</span>
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
