import React, { useEffect, useRef, useState } from 'react';
import { Search, ChevronDown, Check, SlidersHorizontal, X } from 'lucide-react';
import type { ExamPreset, ToolTargetMode } from '../../types';

interface Props {
  presets: ExamPreset[];
  allPresets?: ExamPreset[];
  selected: ExamPreset | null;
  mode: ToolTargetMode;
  width: number;
  height: number;
  minKb: number;
  maxKb: number;
  onSelect: (preset: ExamPreset) => void;
}

export function WorkspacePresetPicker({ presets, allPresets, selected, mode, width, height, minKb, maxKb, onSelect }: Props) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'all' | 'SSC' | 'Banking' | 'Railways' | 'UPSC/PSC' | 'Defense' | 'BD'>('all');
  const trigger = useRef<HTMLButtonElement>(null);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) input.current?.focus({ preventScroll: true });
  }, [open]);

  useEffect(() => {
    setOpen(false);
    setQuery('');
    setCategoryFilter('all');
  }, [mode, selected?.id]);

  // Check if current context is United States
  const isUS =
    selected?.country === 'US' ||
    selected?.id?.startsWith('us-') ||
    (typeof window !== 'undefined' && window.location.pathname.startsWith('/us'));

  // Known duplicate photo preset aliases to filter from dropdown picker
  const duplicateAliasIds = new Set(['teletalk-photo-bd', 'bpsc-photo-bd', 'dpe-primary-teacher-photo-bd', 'ntrca-teacher-photo-bd']);

  // Scope available presets: when in US context, only surface US presets
  const scopeList = (list: ExamPreset[]) =>
    (isUS ? list.filter(p => p.country === 'US' || p.id.startsWith('us-')) : list).filter(p => !duplicateAliasIds.has(p.id));
  const scopedPresets = scopeList(presets);

  // Robust search splitting on spaces and hyphens; fall back across all modes if current tab has 0 matches
  const terms = query.trim().toLowerCase().split(/[\s-]+/).filter(Boolean);
  const matchesQuery = (p: ExamPreset) =>
    terms.every(term =>
      `${p.country === 'BD' ? 'bangladesh bd ' : ''}${p.id} ${p.name} ${p.shortCode} ${p.authority} ${p.category} ${p.searchTerms || ''} ${p.notes || ''} ${p.minKb} to ${p.maxKb} kb resize resizer`
        .toLowerCase()
        .includes(term)
    );
  const matchesCategory = (p: ExamPreset) => {
    if (categoryFilter === 'all') return true;
    if (categoryFilter === 'BD') return p.country === 'BD';
    if (categoryFilter === 'UPSC/PSC') return p.category === 'UPSC' || p.category === 'State PSC';
    return p.category === categoryFilter;
  };
  const scopedMatches = scopedPresets.filter(p => matchesCategory(p) && matchesQuery(p));
  const fallbackMatches =
    terms.length > 0 && scopedMatches.length === 0 && allPresets
      ? scopeList(allPresets)
          .filter((p, idx, arr) => arr.findIndex(x => x.id === p.id) === idx)
          .filter(matchesQuery)
      : [];
  const matches = scopedMatches.length > 0 ? scopedMatches : fallbackMatches;

  const categoryTabs: Array<{ id: typeof categoryFilter; label: string }> = [
    { id: 'all', label: `All (${scopedPresets.length})` },
    { id: 'SSC', label: 'SSC' },
    { id: 'Banking', label: 'Banking' },
    { id: 'Railways', label: 'Railways' },
    { id: 'UPSC/PSC', label: 'UPSC / PSC' },
    { id: 'Defense', label: 'Defense' },
    { id: 'BD', label: 'Bangladesh' },
  ];

  const choose = (preset: ExamPreset) => {
    onSelect(preset);
    setOpen(false);
    setQuery('');
    trigger.current?.focus({ preventScroll: true });
  };

  const close = () => {
    setOpen(false);
    trigger.current?.focus({ preventScroll: true });
  };

  return (
    <div
      id="exam-preset-selector"
      className="workspace-exam-select preset-picker"
      onKeyDown={event => {
        if (event.key === 'Escape' && open) {
          event.stopPropagation();
          close();
        }
      }}
    >
      <div className="preset-selector-heading">
        <label htmlFor="workspace-exam-select">
          {isUS ? 'US Portal & Document Preset' : 'Exam or document preset'}
        </label>
        <a href={isUS ? '/us/' : '#exam-specs'}>
          {isUS ? 'All US tools ↗' : 'Browse all presets ↗'}
        </a>
      </div>

      {!isUS && (
        <div className="preset-quick-chips" role="tablist" aria-label="Filter presets by exam category">
          {categoryTabs.map(tab => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={categoryFilter === tab.id}
              aria-pressed={categoryFilter === tab.id}
              onClick={() => {
                setCategoryFilter(tab.id);
                setQuery('');
                setOpen(true);
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>
      )}

      <button
        ref={trigger}
        id="workspace-exam-select"
        className="preset-picker-trigger"
        type="button"
        aria-expanded={open}
        aria-controls="workspace-preset-panel"
        aria-describedby="workspace-preset-specs"
        onClick={() => {
          setQuery('');
          setOpen(!open);
        }}
      >
        <span className="preset-picker-icon">
          <SlidersHorizontal size={16} aria-hidden="true" />
        </span>
        <span className="preset-picker-title">
          <strong>{selected?.name || 'Custom settings'}</strong>
          <span id="workspace-preset-specs" className="preset-inline-meta">
            {width}×{height} px · {minKb}–{maxKb} KB{mode === 'signature' && selected ? ` · ${selected.inkRequirement}` : ''}
          </span>
        </span>
        <span className="preset-picker-change">{open ? 'Close' : 'Select'}</span>
        <ChevronDown size={16} aria-hidden="true" />
      </button>

      {open && (
        <section
          id="workspace-preset-panel"
          className="preset-picker-panel"
          aria-label={isUS ? 'Choose a US portal preset' : 'Choose an exam preset'}
        >
          <div className="preset-picker-search">
            <Search size={18} aria-hidden="true" />
            <input
              ref={input}
              type="search"
              aria-label={isUS ? 'Search US presets' : `Search ${mode} presets`}
              placeholder={
                isUS
                  ? 'Search DS-160, Passport, OPT EAD, Green Card…'
                  : 'Search SSC CGL, UPSC, IBPS, marksheet…'
              }
              value={query}
              onChange={event => setQuery(event.target.value)}
            />
            <button type="button" aria-label="Close preset search" onClick={close}>
              <X size={18} />
            </button>
          </div>
          <p role="status" className="preset-picker-count">
            {matches.length} {isUS ? 'US' : mode} presets · select to apply
          </p>
          <div className="preset-picker-results">
            {matches.map(p => (
              <button
                className="preset-picker-option"
                key={p.id}
                type="button"
                aria-pressed={selected?.id === p.id}
                onClick={() => choose(p)}
              >
                <span>
                  <strong>{p.name}</strong>
                  <small>
                    {p.widthPx} × {p.heightPx} px <i>·</i> {p.minKb}–{p.maxKb} KB <i>·</i>{' '}
                    {p.format}
                  </small>
                </span>
                <span aria-hidden="true">{selected?.id === p.id ? <Check size={18} /> : '→'}</span>
              </button>
            ))}
            {!matches.length && (
              <div className="preset-picker-empty">
                <strong>No matching {isUS ? 'US' : mode} presets</strong>
                <p>
                  {isUS
                    ? 'Try searching "DS-160", "Passport", "OPT", or "Green Card".'
                    : 'Try a shorter exam name. Use the Photo, Signature or Documents tabs to change the file type.'}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setQuery('');
                    input.current?.focus();
                  }}
                >
                  Clear search
                </button>
              </div>
            )}
          </div>
          <p className="preset-picker-note">
            {isUS
              ? 'Meets official US Department of State & USCIS specifications.'
              : 'Check the current exam notice before submitting.'}
          </p>
        </section>
      )}
    </div>
  );
}
