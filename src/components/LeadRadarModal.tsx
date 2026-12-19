import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Plus,
  Copy,
  Check,
  Mail,
  ExternalLink,
  Phone,
  Trash2,
  Download,
  Upload,
  RotateCcw,
  Database,
  Info,
} from 'lucide-react';
import {
  BRAND,
  DEFAULT_LEADS,
  FIREBASE_SCHEMA_SNIPPET,
  buildGmailComposeUrl,
  buildMailtoUrl,
  buildOutreachDraft,
  scoreLeadPriority,
  type CafeLead,
  type LeadStatus,
} from '../data/portfolio';

const STORAGE_KEY = 'kavod_lead_radar_v1';
const STATUS_OPTIONS: LeadStatus[] = ['New', 'Drafted', 'Contacted', 'Replied', 'Won'];

interface LeadRadarModalProps {
  isOpen: boolean;
  onClose: () => void;
}

function loadInitialLeads(): CafeLead[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_LEADS;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : DEFAULT_LEADS;
  } catch {
    return DEFAULT_LEADS;
  }
}

export function LeadRadarModal({ isOpen, onClose }: LeadRadarModalProps) {
  const [leads, setLeads] = useState<CafeLead[]>(loadInitialLeads);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [tab, setTab] = useState<'leads' | 'import' | 'schema'>('leads');
  const [lang, setLang] = useState<'en' | 'am'>('am');
  const [filterStatus, setFilterStatus] = useState<'All' | 'HighPriority' | LeadStatus>('All');
  const [search, setSearch] = useState('');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Add lead form
  const [newName, setNewName] = useState('');
  const [newDistrict, setNewDistrict] = useState('Bole');
  const [newCategory, setNewCategory] = useState<CafeLead['category']>('Cafe');
  const [newPhone, setNewPhone] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [hasWebsite, setHasWebsite] = useState(false);
  const [hasQrMenu, setHasQrMenu] = useState(false);
  const [acceptsTelebirrCbe, setAcceptsTelebirrCbe] = useState(true);
  const [bulkText, setBulkText] = useState('');
  const [importMessage, setImportMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(leads));
    } catch {
      // Ignore storage quota errors
    }
  }, [leads]);

  useEffect(() => {
    if (!selectedId && leads.length > 0) {
      setSelectedId(leads[0].id);
    }
  }, [leads, selectedId]);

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

  const scoredLeads = useMemo(() => {
    return leads
      .map((lead) => ({ lead, priority: scoreLeadPriority(lead) }))
      .sort((a, b) => b.priority.score - a.priority.score);
  }, [leads]);

  const filteredLeads = useMemo(() => {
    return scoredLeads.filter(({ lead, priority }) => {
      const matchesSearch =
        !search.trim() ||
        lead.name.toLowerCase().includes(search.toLowerCase()) ||
        lead.district.toLowerCase().includes(search.toLowerCase());
      if (!matchesSearch) return false;
      if (filterStatus === 'All') return true;
      if (filterStatus === 'HighPriority') return priority.score >= 80;
      return lead.status === filterStatus;
    });
  }, [scoredLeads, search, filterStatus]);

  const selectedEntry = scoredLeads.find((item) => item.lead.id === selectedId) || filteredLeads[0] || null;
  const activeDraft = selectedEntry ? buildOutreachDraft(selectedEntry.lead, lang) : null;

  const copyText = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  const handleAddLead = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    const now = new Date().toISOString();
    const created: CafeLead = {
      id: `lead-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      name: newName.trim(),
      district: newDistrict.trim() || 'Addis Ababa',
      category: newCategory,
      phone: newPhone.trim(),
      email: newEmail.trim(),
      hasWebsite,
      hasQrMenu,
      acceptsTelebirrCbe,
      status: 'New',
      createdAt: now,
      updatedAt: now,
    };
    setLeads((prev) => [created, ...prev]);
    setSelectedId(created.id);
    setNewName('');
    setNewPhone('');
    setNewEmail('');
    setHasWebsite(false);
    setHasQrMenu(false);
    setTab('leads');
    setImportMessage(`Added "${created.name}" to your local Lead Radar.`);
    window.setTimeout(() => setImportMessage(null), 2600);
  };

  const handleBulkImport = () => {
    const lines = bulkText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);
    if (lines.length === 0) return;

    const now = new Date().toISOString();
    const imported: CafeLead[] = lines.map((line, idx) => {
      const parts = line.split(',').map((p) => p.trim());
      const name = parts[0] || `Venue ${idx + 1}`;
      const district = parts[1] || 'Addis Ababa';
      const emailPart = parts.find((p) => p.includes('@')) || '';
      const phonePart = parts.find((p) => /^(\+?251|09|07)\d{7,}$/.test(p.replace(/\s|-/g, ''))) || '';
      const lower = line.toLowerCase();
      return {
        id: `lead-imp-${Date.now()}-${idx}`,
        name,
        district,
        category: lower.includes('restaurant') || lower.includes('bistro')
          ? 'Restaurant'
          : lower.includes('bakery') || lower.includes('pastry')
            ? 'Bakery'
            : lower.includes('roast')
              ? 'Roastery'
              : lower.includes('lounge')
                ? 'Lounge'
                : 'Cafe',
        phone: phonePart,
        email: emailPart,
        hasWebsite: lower.includes('has-web') || lower.includes('http'),
        hasQrMenu: lower.includes('has-qr'),
        acceptsTelebirrCbe: !lower.includes('cash-only'),
        status: 'New',
        createdAt: now,
        updatedAt: now,
      };
    });

    setLeads((prev) => [...imported, ...prev]);
    setSelectedId(imported[0].id);
    setBulkText('');
    setTab('leads');
    setImportMessage(`Imported ${imported.length} lead${imported.length === 1 ? '' : 's'} into localStorage.`);
    window.setTimeout(() => setImportMessage(null), 3000);
  };

  const handleStatusChange = (id: string, status: LeadStatus) => {
    setLeads((prev) =>
      prev.map((lead) =>
        lead.id === id ? { ...lead, status, updatedAt: new Date().toISOString() } : lead
      )
    );
  };

  const handleDeleteLead = (id: string) => {
    setLeads((prev) => prev.filter((lead) => lead.id !== id));
    if (selectedId === id) setSelectedId(null);
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify({ kavodLeads: leads }, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'kavod-lead-radar-export.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        const list = Array.isArray(parsed)
          ? parsed
          : Array.isArray(parsed?.kavodLeads)
            ? parsed.kavodLeads
            : null;
        if (!list) throw new Error('Invalid format');
        setLeads(list);
        setImportMessage(`Loaded ${list.length} leads from JSON.`);
      } catch {
        setImportMessage('Could not parse JSON file. Expected array or { "kavodLeads": [...] }.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          key="lead-radar-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-2 sm:p-5"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lead-radar-title"
        >
          <motion.div
            key="lead-radar-panel"
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="dark-scroll relative flex max-h-[94vh] w-full max-w-6xl flex-col overflow-y-auto rounded-[24px] sm:rounded-[32px] border border-[#D7E2EA]/25 bg-[#0C0C0C] text-[#D7E2EA] shadow-[0_32px_90px_rgba(0,0,0,0.92)]"
          >
            {/* Header */}
            <div className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-4 border-b border-[#D7E2EA]/12 bg-[#0C0C0C]/95 backdrop-blur-md px-5 py-4 sm:px-7">
              <div>
                <p className="text-xs uppercase tracking-widest text-[#BBCCD7]/65">
                  Client Hub &middot; localStorage + Firebase-ready
                </p>
                <h3 id="lead-radar-title" className="text-lg sm:text-2xl font-bold uppercase tracking-wide text-white">
                  Lead Radar &amp; Outreach Helper
                </h3>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={BRAND.phoneTel}
                  className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-[#D7E2EA]/30 px-4 py-2 text-xs font-medium text-white hover:bg-[#D7E2EA]/10 whitespace-nowrap"
                >
                  <Phone className="h-3.5 w-3.5" />
                  <span>Call {BRAND.phoneLocal}</span>
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#D7E2EA]/25 text-[#D7E2EA] hover:border-white hover:bg-white/10"
                  aria-label="Close Lead Radar"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div className="flex flex-col gap-5 p-5 sm:p-7">
              {/* Honest static-app notice */}
              <div className="flex items-start gap-3 rounded-2xl border border-[#D7E2EA]/15 bg-[#121418] px-4 py-3 text-xs leading-relaxed text-[#BBCCD7]/85">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#BBCCD7]" />
                <span>
                  Static browser apps cannot scrape the live web directly or send bulk cold emails automatically without a backend or Google Apps Script. Use this workspace to paste/import leads, score priority, store records locally (or export to Firebase RTDB), and launch one-click Amharic/English outreach drafts.
                </span>
              </div>

              {/* Navigation Tabs */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="inline-flex items-center gap-1 rounded-full bg-[#15171c] p-1 border border-[#D7E2EA]/12">
                  <button
                    type="button"
                    onClick={() => setTab('leads')}
                    className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-medium uppercase tracking-wider transition-colors whitespace-nowrap ${
                      tab === 'leads' ? 'bg-[#D7E2EA] text-[#0C0C0C]' : 'text-[#BBCCD7] hover:text-white'
                    }`}
                  >
                    Leads ({leads.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setTab('import')}
                    className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-medium uppercase tracking-wider transition-colors whitespace-nowrap ${
                      tab === 'import' ? 'bg-[#D7E2EA] text-[#0C0C0C]' : 'text-[#BBCCD7] hover:text-white'
                    }`}
                  >
                    + Add / Import
                  </button>
                  <button
                    type="button"
                    onClick={() => setTab('schema')}
                    className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-medium uppercase tracking-wider transition-colors whitespace-nowrap ${
                      tab === 'schema' ? 'bg-[#D7E2EA] text-[#0C0C0C]' : 'text-[#BBCCD7] hover:text-white'
                    }`}
                  >
                    Firebase Schema
                  </button>
                </div>

                {importMessage ? (
                  <span className="text-xs text-white font-medium">{importMessage}</span>
                ) : null}
              </div>

              {tab === 'leads' ? (
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                  {/* Lead list */}
                  <div className="lg:col-span-5 flex flex-col gap-3">
                    <div className="flex flex-col sm:flex-row gap-2">
                      <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search cafe or district..."
                        className="flex-1 rounded-xl border border-[#D7E2EA]/20 bg-[#121418] px-3.5 py-2 text-xs text-white placeholder:text-[#646973] focus:border-[#D7E2EA] focus:outline-none"
                      />
                      <select
                        value={filterStatus}
                        onChange={(e) => setFilterStatus(e.target.value as typeof filterStatus)}
                        className="rounded-xl border border-[#D7E2EA]/20 bg-[#121418] px-3 py-2 text-xs text-white focus:border-[#D7E2EA] focus:outline-none"
                      >
                        <option value="All">All Leads</option>
                        <option value="HighPriority">High Priority (80+)</option>
                        {STATUS_OPTIONS.map((status) => (
                          <option key={status} value={status}>
                            {status}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="flex flex-col divide-y divide-[#D7E2EA]/10 rounded-2xl border border-[#D7E2EA]/15 bg-[#121418] overflow-hidden max-h-[440px] overflow-y-auto dark-scroll">
                      {filteredLeads.length === 0 ? (
                        <div className="p-6 text-center text-xs text-[#BBCCD7]/70">
                          No leads match your filter. Add or paste cafes in the Add / Import tab.
                        </div>
                      ) : (
                        filteredLeads.map(({ lead, priority }) => {
                          const isSelected = selectedEntry?.lead.id === lead.id;
                          return (
                            <button
                              key={lead.id}
                              type="button"
                              onClick={() => setSelectedId(lead.id)}
                              className={`flex w-full cursor-pointer flex-col gap-1.5 px-4 py-3.5 text-left transition-colors ${
                                isSelected ? 'bg-[#1e222a]' : 'hover:bg-[#171a20]'
                              }`}
                            >
                              <div className="flex items-start justify-between gap-2">
                                <span className="text-sm font-semibold text-white truncate">
                                  {lead.name}
                                </span>
                                <span className="shrink-0 text-xs font-bold text-[#D7E2EA] tabular-nums">
                                  {priority.score}/100
                                </span>
                              </div>
                              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] text-[#BBCCD7]/70">
                                <span>{lead.district}</span>
                                <span aria-hidden="true">&middot;</span>
                                <span>{lead.category}</span>
                                <span aria-hidden="true">&middot;</span>
                                <span className="text-[#D7E2EA]">{lead.status}</span>
                              </div>
                              <p className="text-[11px] text-[#BBCCD7]/60">
                                {priority.label}
                                {priority.reasons.length > 0 ? ` — ${priority.reasons.join(' · ')}` : ''}
                              </p>
                            </button>
                          );
                        })
                      )}
                    </div>
                  </div>

                  {/* Selected Lead & Outreach Composer */}
                  <div className="lg:col-span-7 flex flex-col gap-4 rounded-2xl border border-[#D7E2EA]/15 bg-[#121418] p-5">
                    {selectedEntry && activeDraft ? (
                      <>
                        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#D7E2EA]/10 pb-4">
                          <div>
                            <p className="text-xs text-[#BBCCD7]/65 uppercase tracking-wider">
                              {selectedEntry.priority.label} &middot; Score{' '}
                              <span className="tabular-nums font-semibold text-white">
                                {selectedEntry.priority.score}/100
                              </span>
                            </p>
                            <h4 className="text-lg font-bold text-white mt-0.5">
                              {selectedEntry.lead.name}
                            </h4>
                            <p className="text-xs text-[#BBCCD7]/75">
                              {selectedEntry.lead.district} &middot; {selectedEntry.lead.category}
                              {selectedEntry.lead.phone ? ` · ${selectedEntry.lead.phone}` : ''}
                              {selectedEntry.lead.email ? ` · ${selectedEntry.lead.email}` : ''}
                            </p>
                          </div>

                          <div className="flex items-center gap-2">
                            <select
                              value={selectedEntry.lead.status}
                              onChange={(e) =>
                                handleStatusChange(selectedEntry.lead.id, e.target.value as LeadStatus)
                              }
                              aria-label="Update lead status"
                              className="rounded-lg border border-[#D7E2EA]/25 bg-[#0C0C0C] px-3 py-1.5 text-xs text-white focus:border-[#D7E2EA] focus:outline-none"
                            >
                              {STATUS_OPTIONS.map((status) => (
                                <option key={status} value={status}>
                                  {status}
                                </option>
                              ))}
                            </select>
                            <button
                              type="button"
                              onClick={() => handleDeleteLead(selectedEntry.lead.id)}
                              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[#D7E2EA]/20 text-[#BBCCD7] hover:border-red-400/60 hover:text-red-300"
                              aria-label="Delete lead"
                              title="Remove lead"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>

                        {/* Language switch */}
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-xs uppercase tracking-widest text-[#BBCCD7]/70">
                            Outreach Draft
                          </span>
                          <div className="inline-flex items-center gap-1 rounded-full bg-[#0C0C0C] p-1 border border-[#D7E2EA]/12">
                            <button
                              type="button"
                              onClick={() => setLang('am')}
                              className={`cursor-pointer rounded-full px-3 py-1 text-xs font-medium font-ethiopic transition-colors ${
                                lang === 'am' ? 'bg-[#D7E2EA] text-[#0C0C0C]' : 'text-[#BBCCD7] hover:text-white'
                              }`}
                            >
                              አማርኛ
                            </button>
                            <button
                              type="button"
                              onClick={() => setLang('en')}
                              className={`cursor-pointer rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                                lang === 'en' ? 'bg-[#D7E2EA] text-[#0C0C0C]' : 'text-[#BBCCD7] hover:text-white'
                              }`}
                            >
                              English
                            </button>
                          </div>
                        </div>

                        <div className="flex flex-col gap-2">
                          <div className="rounded-xl bg-[#0C0C0C] border border-[#D7E2EA]/12 px-3.5 py-2.5 text-xs text-white">
                            <span className="text-[#BBCCD7]/60 mr-2">Subject:</span>
                            <span className={lang === 'am' ? 'font-ethiopic' : ''}>{activeDraft.subject}</span>
                          </div>
                          <pre
                            className={`whitespace-pre-wrap rounded-xl bg-[#0C0C0C] border border-[#D7E2EA]/12 p-4 text-xs sm:text-[13px] leading-relaxed text-[#D7E2EA] max-h-[220px] overflow-y-auto dark-scroll ${
                              lang === 'am' ? 'font-ethiopic' : 'font-sans'
                            }`}
                          >
                            {activeDraft.body}
                          </pre>
                        </div>

                        <div className="flex flex-wrap items-center gap-2.5 pt-1">
                          <button
                            type="button"
                            onClick={() =>
                              copyText(`${activeDraft.subject}\n\n${activeDraft.body}`, 'draft')
                            }
                            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#D7E2EA] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#0C0C0C] transition-opacity hover:opacity-90"
                          >
                            {copiedKey === 'draft' ? (
                              <>
                                <Check className="h-3.5 w-3.5" />
                                <span>Copied Draft</span>
                              </>
                            ) : (
                              <>
                                <Copy className="h-3.5 w-3.5" />
                                <span>Copy Draft</span>
                              </>
                            )}
                          </button>

                          <a
                            href={buildGmailComposeUrl(
                              selectedEntry.lead.email || '',
                              activeDraft.subject,
                              activeDraft.body
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => {
                              if (selectedEntry.lead.status === 'New') {
                                handleStatusChange(selectedEntry.lead.id, 'Drafted');
                              }
                            }}
                            className="inline-flex items-center gap-1.5 rounded-full border border-[#D7E2EA]/35 px-4 py-2.5 text-xs font-medium uppercase tracking-wider text-white hover:bg-[#D7E2EA]/10"
                          >
                            <span>Gmail Draft</span>
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>

                          <a
                            href={buildMailtoUrl(
                              selectedEntry.lead.email || '',
                              activeDraft.subject,
                              activeDraft.body
                            )}
                            onClick={() => {
                              if (selectedEntry.lead.status === 'New') {
                                handleStatusChange(selectedEntry.lead.id, 'Drafted');
                              }
                            }}
                            className="inline-flex items-center gap-1.5 rounded-full border border-[#D7E2EA]/25 px-4 py-2.5 text-xs font-medium uppercase tracking-wider text-[#BBCCD7] hover:text-white"
                          >
                            <Mail className="h-3.5 w-3.5" />
                            <span>Mail App</span>
                          </a>

                          <a
                            href={BRAND.phoneTel}
                            className="inline-flex items-center gap-1.5 rounded-full border border-[#D7E2EA]/25 px-4 py-2.5 text-xs font-medium uppercase tracking-wider text-[#BBCCD7] hover:text-white"
                          >
                            <Phone className="h-3.5 w-3.5" />
                            <span>{BRAND.phoneLocal}</span>
                          </a>
                        </div>
                      </>
                    ) : (
                      <div className="flex h-full min-h-[260px] items-center justify-center text-xs text-[#BBCCD7]/70">
                        Select a lead to generate an Amharic or English outreach draft.
                      </div>
                    )}
                  </div>
                </div>
              ) : null}

              {tab === 'import' ? (
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  {/* Single lead form */}
                  <form
                    onSubmit={handleAddLead}
                    className="flex flex-col gap-4 rounded-2xl border border-[#D7E2EA]/15 bg-[#121418] p-5"
                  >
                    <h4 className="text-sm font-semibold uppercase tracking-wider text-white">
                      Add Single Cafe / Restaurant Lead
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <label className="flex flex-col gap-1 text-xs text-[#BBCCD7]/80">
                        <span>Business Name *</span>
                        <input
                          required
                          type="text"
                          value={newName}
                          onChange={(e) => setNewName(e.target.value)}
                          placeholder="e.g. Bole Aroma Coffee"
                          className="rounded-xl border border-[#D7E2EA]/20 bg-[#0C0C0C] px-3 py-2 text-sm text-white focus:border-[#D7E2EA] focus:outline-none"
                        />
                      </label>
                      <label className="flex flex-col gap-1 text-xs text-[#BBCCD7]/80">
                        <span>District</span>
                        <input
                          type="text"
                          value={newDistrict}
                          onChange={(e) => setNewDistrict(e.target.value)}
                          placeholder="e.g. Sarbet, Kazanchis"
                          className="rounded-xl border border-[#D7E2EA]/20 bg-[#0C0C0C] px-3 py-2 text-sm text-white focus:border-[#D7E2EA] focus:outline-none"
                        />
                      </label>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <label className="flex flex-col gap-1 text-xs text-[#BBCCD7]/80">
                        <span>Category</span>
                        <select
                          value={newCategory}
                          onChange={(e) => setNewCategory(e.target.value as CafeLead['category'])}
                          className="rounded-xl border border-[#D7E2EA]/20 bg-[#0C0C0C] px-3 py-2 text-sm text-white focus:border-[#D7E2EA] focus:outline-none"
                        >
                          <option>Cafe</option>
                          <option>Restaurant</option>
                          <option>Bakery</option>
                          <option>Lounge</option>
                          <option>Roastery</option>
                        </select>
                      </label>
                      <label className="flex flex-col gap-1 text-xs text-[#BBCCD7]/80">
                        <span>Phone (optional)</span>
                        <input
                          type="text"
                          value={newPhone}
                          onChange={(e) => setNewPhone(e.target.value)}
                          placeholder="09..."
                          className="rounded-xl border border-[#D7E2EA]/20 bg-[#0C0C0C] px-3 py-2 text-sm text-white focus:border-[#D7E2EA] focus:outline-none"
                        />
                      </label>
                      <label className="flex flex-col gap-1 text-xs text-[#BBCCD7]/80">
                        <span>Email (optional)</span>
                        <input
                          type="email"
                          value={newEmail}
                          onChange={(e) => setNewEmail(e.target.value)}
                          placeholder="info@..."
                          className="rounded-xl border border-[#D7E2EA]/20 bg-[#0C0C0C] px-3 py-2 text-sm text-white focus:border-[#D7E2EA] focus:outline-none"
                        />
                      </label>
                    </div>

                    <div className="flex flex-wrap gap-4 pt-1 text-xs text-[#D7E2EA]">
                      <label className="inline-flex cursor-pointer items-center gap-2">
                        <input
                          type="checkbox"
                          checked={hasWebsite}
                          onChange={(e) => setHasWebsite(e.target.checked)}
                        />
                        <span>Already has website</span>
                      </label>
                      <label className="inline-flex cursor-pointer items-center gap-2">
                        <input
                          type="checkbox"
                          checked={hasQrMenu}
                          onChange={(e) => setHasQrMenu(e.target.checked)}
                        />
                        <span>Already has QR menu</span>
                      </label>
                      <label className="inline-flex cursor-pointer items-center gap-2">
                        <input
                          type="checkbox"
                          checked={acceptsTelebirrCbe}
                          onChange={(e) => setAcceptsTelebirrCbe(e.target.checked)}
                        />
                        <span>Uses Telebirr / CBE</span>
                      </label>
                    </div>

                    <button
                      type="submit"
                      className="mt-2 inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-[#D7E2EA] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#0C0C0C] hover:bg-white"
                    >
                      <Plus className="h-4 w-4" />
                      <span>Save &amp; Score Lead</span>
                    </button>
                  </form>

                  {/* Bulk paste import */}
                  <div className="flex flex-col gap-4 rounded-2xl border border-[#D7E2EA]/15 bg-[#121418] p-5">
                    <h4 className="text-sm font-semibold uppercase tracking-wider text-white">
                      Bulk Paste Leads (One Per Line)
                    </h4>
                    <p className="text-xs leading-relaxed text-[#BBCCD7]/75">
                      Format: <code className="text-[#D7E2EA]">Name, District, Email or Phone</code>. Add <code className="text-[#D7E2EA]">has-web</code> or <code className="text-[#D7E2EA]">has-qr</code> if they already have them.
                    </p>
                    <textarea
                      rows={6}
                      value={bulkText}
                      onChange={(e) => setBulkText(e.target.value)}
                      placeholder={`Skyline Lounge, Bole Atlas, 0911000000\nMeskel Square Bakery, Piassa, bakery@example.com\nUnity Restaurant, Kazanchis, has-web`}
                      className="resize-none rounded-xl border border-[#D7E2EA]/20 bg-[#0C0C0C] p-3.5 text-xs text-white placeholder:text-[#646973] focus:border-[#D7E2EA] focus:outline-none"
                    />
                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={handleBulkImport}
                        className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#D7E2EA] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#D7E2EA] hover:bg-[#D7E2EA] hover:text-[#0C0C0C] transition-colors"
                      >
                        <Upload className="h-3.5 w-3.5" />
                        <span>Import Pasted Lines</span>
                      </button>
                      <label className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#D7E2EA]/25 px-4 py-2.5 text-xs font-medium text-[#BBCCD7] hover:text-white">
                        <span>Load JSON File</span>
                        <input
                          type="file"
                          accept="application/json"
                          onChange={handleImportJson}
                          className="hidden"
                        />
                      </label>
                    </div>
                  </div>
                </div>
              ) : null}

              {tab === 'schema' ? (
                <div className="flex flex-col gap-4 rounded-2xl border border-[#D7E2EA]/15 bg-[#121418] p-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2 text-white">
                      <Database className="h-4 w-4" />
                      <h4 className="text-sm font-semibold uppercase tracking-wider">
                        Firebase Realtime Database &amp; Auth Schema
                      </h4>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => copyText(FIREBASE_SCHEMA_SNIPPET, 'schema')}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#D7E2EA]/30 px-3.5 py-1.5 text-xs text-white hover:bg-[#D7E2EA]/10"
                      >
                        {copiedKey === 'schema' ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                        <span>{copiedKey === 'schema' ? 'Copied' : 'Copy Rules'}</span>
                      </button>
                      <button
                        type="button"
                        onClick={handleExportJson}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#D7E2EA] px-3.5 py-1.5 text-xs font-semibold text-[#0C0C0C]"
                      >
                        <Download className="h-3.5 w-3.5" />
                        <span>Export Leads JSON</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setLeads(DEFAULT_LEADS);
                          setSelectedId(DEFAULT_LEADS[0].id);
                        }}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#D7E2EA]/20 px-3.5 py-1.5 text-xs text-[#BBCCD7] hover:text-white"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        <span>Reset Sample Data</span>
                      </button>
                    </div>
                  </div>
                  <p className="text-xs leading-relaxed text-[#BBCCD7]/80">
                    All leads currently stay private in your browser&rsquo;s localStorage. Export the JSON above to import directly into your Firebase Realtime Database path <code className="text-white">/kavodLeads</code> with Firebase Auth enabled.
                  </p>
                  <pre className="dark-scroll overflow-x-auto rounded-xl border border-[#D7E2EA]/12 bg-[#0C0C0C] p-4 text-xs leading-relaxed text-[#D7E2EA] font-mono">
                    {FIREBASE_SCHEMA_SNIPPET}
                  </pre>
                </div>
              ) : null}
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
