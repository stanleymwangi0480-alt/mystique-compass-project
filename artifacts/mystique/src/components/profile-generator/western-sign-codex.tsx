'use client';

import React, { useMemo, useState } from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { AccordionContentWithPlayer } from './accordion-content-with-player';
import {
  POWER_POINT_MAP,
  WESTERN_CATEGORIES,
  WESTERN_CATEGORY_MAP,
  WESTERN_SIGN_CODEX,
  WESTERN_SIGN_ORDER,
  WESTERN_SYSTEM_RULES,
  filterWesternEntries,
  westernElementAccent,
  type WesternCategoryId,
  type WesternCodexEntry,
  type WesternSignName,
} from '@/lib/western-codex';
import { BookOpen, Scale, Search, Sparkles, X } from 'lucide-react';

interface Props {
  westernSign?: string;
  chineseSign?: string;
  combinedSign?: string;
}

const isWesternSign = (value?: string): value is WesternSignName =>
  !!value && (WESTERN_SIGN_ORDER as string[]).includes(value);

function SectionRule({ title, icon }: { title: string; icon?: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3 my-5">
      <div className="flex-1 h-px bg-gradient-to-r from-transparent via-amber-500/25 to-transparent" />
      <h3 className="font-cinzel text-[0.66rem] uppercase tracking-[0.26em] text-amber-300/90 flex items-center gap-2">
        {icon}
        {title}
      </h3>
      <div className="flex-1 h-px bg-gradient-to-r from-transparent via-amber-500/25 to-transparent" />
    </div>
  );
}

function EntryAccordion({
  entries,
  defaultOpen,
  resetKey,
}: {
  entries: WesternCodexEntry[];
  defaultOpen?: string;
  resetKey?: string;
}) {
  if (!entries.length) {
    return (
      <div className="text-center py-10 text-slate-400 font-cinzel text-[0.68rem] uppercase tracking-widest">
        No entries match this filter.
      </div>
    );
  }
  return (
    <Accordion
      key={resetKey}
      type="single"
      collapsible
      defaultValue={defaultOpen}
      className="w-full space-y-2"
    >
      {entries.map((entry) => {
        const meta = WESTERN_CATEGORY_MAP[entry.category];
        return (
          <AccordionItem
            key={entry.id}
            value={entry.id}
            className="rounded-xl overflow-hidden"
            style={{
              background: 'rgba(255,255,255,0.02)',
              border: '1px solid rgba(255,255,255,0.07)',
            }}
          >
            <AccordionTrigger className="px-4 py-3 hover:no-underline group">
              <div className="flex items-center gap-3 text-left min-w-0">
                <span
                  className="shrink-0 px-2 py-0.5 rounded-full font-cinzel text-[0.5rem] uppercase tracking-[0.14em] font-bold"
                  style={{
                    color: meta.accent,
                    background: `${meta.accent}18`,
                    border: `1px solid ${meta.accent}44`,
                  }}
                >
                  {meta.short}
                </span>
                <span className="font-cinzel text-[0.74rem] text-amber-100/90 group-hover:text-amber-200 transition-colors">
                  {entry.title}
                </span>
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-4 pb-4 pt-1">
              <div className="pl-1 border-l border-amber-400/20">
                <AccordionContentWithPlayer text={entry.text} />
              </div>
            </AccordionContent>
          </AccordionItem>
        );
      })}
    </Accordion>
  );
}

function FilterBar({
  category,
  onCategory,
  query,
  onQuery,
  count,
}: {
  category: WesternCategoryId | 'all';
  onCategory: (c: WesternCategoryId | 'all') => void;
  query: string;
  onQuery: (q: string) => void;
  count: number;
}) {
  return (
    <div className="space-y-3">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-amber-300/50" />
        <input
          type="text"
          value={query}
          onChange={(e) => onQuery(e.target.value)}
          placeholder="Search sign codes, anatomy, Venus placements…"
          aria-label="Search the Western Sign Codex"
          className="w-full h-9 pl-9 pr-9 rounded-lg bg-black/40 border border-amber-400/20 text-[0.72rem] text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-amber-400/50 font-body"
        />
        {query && (
          <button
            onClick={() => onQuery('')}
            aria-label="Clear search"
            className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-amber-200"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
      <div className="flex flex-wrap gap-1.5">
        <button
          onClick={() => onCategory('all')}
          className={`px-2.5 py-1 rounded-full font-cinzel text-[0.55rem] uppercase tracking-[0.12em] transition-all ${
            category === 'all'
              ? 'bg-amber-400/20 text-amber-200 border border-amber-400/50'
              : 'bg-white/[0.03] text-slate-400 border border-white/10 hover:text-amber-200/80'
          }`}
        >
          All · {count}
        </button>
        {WESTERN_CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            onClick={() => onCategory(cat.id)}
            className="px-2.5 py-1 rounded-full font-cinzel text-[0.55rem] uppercase tracking-[0.12em] transition-all"
            style={
              category === cat.id
                ? {
                    color: cat.accent,
                    background: `${cat.accent}20`,
                    border: `1px solid ${cat.accent}66`,
                  }
                : {
                    color: 'rgba(148,163,184,0.85)',
                    background: 'rgba(255,255,255,0.025)',
                    border: '1px solid rgba(255,255,255,0.08)',
                  }
            }
          >
            {cat.short}
          </button>
        ))}
      </div>
    </div>
  );
}

export function WesternSignCodex({
  westernSign,
  chineseSign,
  combinedSign,
}: Props) {
  const personalSign = isWesternSign(westernSign) ? westernSign : undefined;
  const [view, setView] = useState<'signs' | 'rules'>('signs');
  const [selected, setSelected] = useState<WesternSignName>(personalSign || 'Aries');
  const [category, setCategory] = useState<WesternCategoryId | 'all'>('all');
  const [query, setQuery] = useState('');
  const [ruleCategory, setRuleCategory] = useState<WesternCategoryId | 'all'>('all');
  const [ruleQuery, setRuleQuery] = useState('');

  const sign = WESTERN_SIGN_CODEX[selected];
  const accent = westernElementAccent(sign.element);
  const entries = useMemo(
    () => filterWesternEntries(sign.entries, category, query),
    [sign, category, query],
  );
  const rules = useMemo(
    () => filterWesternEntries(WESTERN_SYSTEM_RULES, ruleCategory, ruleQuery),
    [ruleCategory, ruleQuery],
  );

  const selectSign = (name: WesternSignName) => {
    setSelected(name);
    setCategory('all');
    setQuery('');
    setView('signs');
  };

  return (
    <div className="glass-card p-4 sm:p-5 space-y-2">
      <div className="flex items-center gap-4">
        <div className="flex-1 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
        <h2 className="font-decorative text-lg sm:text-xl text-primary flex items-center gap-2 text-center">
          <BookOpen className="h-4 w-4" />
          Western Sign Codex
        </h2>
        <div className="flex-1 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      </div>
      <p className="text-center text-[0.66rem] italic text-slate-400 font-cinzel tracking-wider">
        Twelve archetypes · Anatomy &amp; power points · Bonds · Wealth · Cross-system laws
      </p>

      {combinedSign && (
        <div className="text-center font-cinzel text-[0.6rem] uppercase tracking-[0.2em] text-amber-200/70 pt-1">
          {combinedSign}
          {chineseSign ? ` · ${chineseSign} Current` : ''}
        </div>
      )}

      {/* View switch */}
      <div className="grid grid-cols-2 gap-2 pt-2">
        <button
          onClick={() => setView('signs')}
          className={`flex items-center justify-center gap-2 py-2 rounded-lg font-cinzel text-[0.6rem] uppercase tracking-[0.15em] transition-all ${
            view === 'signs'
              ? 'bg-amber-400/15 border border-amber-400/45 text-amber-200'
              : 'bg-white/[0.02] border border-white/10 text-slate-400 hover:text-slate-200'
          }`}
        >
          <Sparkles className="h-3 w-3" /> Twelve Signs
        </button>
        <button
          onClick={() => setView('rules')}
          className={`flex items-center justify-center gap-2 py-2 rounded-lg font-cinzel text-[0.6rem] uppercase tracking-[0.15em] transition-all ${
            view === 'rules'
              ? 'bg-amber-400/15 border border-amber-400/45 text-amber-200'
              : 'bg-white/[0.02] border border-white/10 text-slate-400 hover:text-slate-200'
          }`}
        >
          <Scale className="h-3 w-3" /> System Rules
        </button>
      </div>

      {view === 'signs' && (
        <>
          {/* Personal sign banner */}
          {personalSign && (
            <div
              className="mt-4 p-3 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              style={{
                background: `linear-gradient(135deg, ${accent}16, rgba(255,255,255,0.02))`,
                border: `1px solid ${accent}33`,
              }}
            >
              <div className="min-w-0">
                <div className="font-cinzel text-[0.55rem] uppercase tracking-[0.22em] text-amber-300/70">
                  Your Western Current
                </div>
                <div className="font-decorative text-base text-amber-100">
                  {WESTERN_SIGN_CODEX[personalSign].glyph} {personalSign}
                  <span className="font-cinzel text-[0.58rem] text-slate-400 ml-2 tracking-wider">
                    {WESTERN_SIGN_CODEX[personalSign].powerPoint}
                  </span>
                </div>
              </div>
              <button
                onClick={() => selectSign(personalSign)}
                className="self-start sm:self-center shrink-0 px-3 py-1.5 rounded-full font-cinzel text-[0.55rem] uppercase tracking-[0.14em] border transition-colors"
                style={
                  selected === personalSign
                    ? { color: accent, borderColor: `${accent}66`, background: `${accent}18` }
                    : { color: '#f1d98a', borderColor: 'rgba(212,175,55,0.4)', background: 'rgba(212,175,55,0.08)' }
                }
              >
                {selected === personalSign ? 'Viewing Your Sign' : 'Open Your Sign'}
              </button>
            </div>
          )}

          <SectionRule title="Select a Sign" />

          {/* 12-sign selector */}
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2">
            {WESTERN_SIGN_ORDER.map((name) => {
              const s = WESTERN_SIGN_CODEX[name];
              const a = westernElementAccent(s.element);
              const active = selected === name;
              const isPersonal = personalSign === name;
              return (
                <button
                  key={name}
                  onClick={() => selectSign(name)}
                  className="relative p-2.5 rounded-xl text-center transition-all hover:scale-[1.03]"
                  style={{
                    background: active ? `${a}18` : 'rgba(255,255,255,0.025)',
                    border: `1px solid ${active ? `${a}88` : 'rgba(255,255,255,0.08)'}`,
                    boxShadow: active ? `0 0 18px ${a}26` : undefined,
                  }}
                >
                  {isPersonal && (
                    <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 px-1.5 py-0.5 rounded-full bg-amber-400 text-[#04001a] font-cinzel text-[0.42rem] font-bold uppercase tracking-widest whitespace-nowrap">
                      Your Sign
                    </span>
                  )}
                  <div className="text-xl leading-none mb-1" style={{ color: a }}>
                    {s.glyph}
                  </div>
                  <div className="font-cinzel text-[0.62rem] text-slate-100 leading-tight">
                    {s.name}
                  </div>
                  <div className="text-[0.48rem] text-slate-500 mt-0.5 leading-tight">
                    {s.dates}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Selected sign hero */}
          <div
            className="mt-5 p-4 rounded-2xl"
            style={{
              background: `linear-gradient(140deg, ${accent}14, rgba(9,12,28,0.85))`,
              border: `1px solid ${accent}40`,
            }}
          >
            <div className="flex flex-col sm:flex-row sm:items-center gap-3">
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl shrink-0"
                style={{ background: `${accent}1c`, border: `1px solid ${accent}55`, color: accent }}
              >
                {sign.glyph}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-baseline gap-2">
                  <h3 className="font-decorative text-xl text-amber-100">{sign.name}</h3>
                  <span className="font-cinzel text-[0.56rem] uppercase tracking-[0.18em] text-slate-400">
                    {sign.dates} · {sign.element} · {sign.ruling}
                  </span>
                </div>
                <p className="text-[0.78rem] text-slate-300/90 italic mt-1 leading-relaxed">
                  {sign.archetype}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-1.5 mt-3">
              {sign.keywords.map((kw) => (
                <span
                  key={kw}
                  className="px-2 py-0.5 rounded-full font-cinzel text-[0.5rem] uppercase tracking-[0.12em]"
                  style={{ color: accent, background: `${accent}14`, border: `1px solid ${accent}30` }}
                >
                  {kw}
                </span>
              ))}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mt-3">
              {[
                { label: 'Power Point', value: sign.powerPoint },
                { label: 'Chinese Parallel', value: sign.chineseParallel },
                ...(sign.rankNote ? [{ label: 'Rank / Signature', value: sign.rankNote }] : []),
              ].map((chip) => (
                <div
                  key={chip.label}
                  className="p-2 rounded-lg bg-black/35 border border-white/[0.06]"
                >
                  <div className="font-cinzel text-[0.48rem] uppercase tracking-[0.16em] text-amber-300/60">
                    {chip.label}
                  </div>
                  <div className="text-[0.68rem] text-slate-200 mt-0.5">{chip.value}</div>
                </div>
              ))}
            </div>
            {sign.letterCode && (
              <div className="mt-2 font-cinzel text-[0.52rem] uppercase tracking-[0.16em] text-amber-200/70">
                Letter Code · {sign.letterCode}
              </div>
            )}
          </div>

          <SectionRule title={`Classified Knowledge — ${sign.name}`} />
          <FilterBar
            category={category}
            onCategory={setCategory}
            query={query}
            onQuery={setQuery}
            count={sign.entries.length}
          />
          <div className="pt-3">
            <EntryAccordion
              entries={entries}
              defaultOpen={entries[0]?.id}
              resetKey={`${selected}-${category}-${query}`}
            />
          </div>
        </>
      )}

      {view === 'rules' && (
        <>
          <SectionRule
            title="Anatomy & Power Points"
            icon={<Sparkles className="h-3 w-3 text-amber-300/80" />}
          />
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
            {POWER_POINT_MAP.map((item) => {
              const a = westernElementAccent(WESTERN_SIGN_CODEX[item.sign].element);
              return (
                <button
                  key={item.sign}
                  onClick={() => selectSign(item.sign)}
                  className="p-2.5 rounded-xl text-left transition-all hover:scale-[1.02] bg-white/[0.025] border border-white/[0.07] hover:border-amber-400/40"
                >
                  <div className="flex items-center gap-1.5">
                    <span className="text-base" style={{ color: a }}>
                      {item.glyph}
                    </span>
                    <span className="font-cinzel text-[0.6rem] text-amber-100">{item.sign}</span>
                  </div>
                  <div className="text-[0.64rem] text-slate-300 mt-1">{item.point}</div>
                </button>
              );
            })}
          </div>

          <SectionRule
            title="Universal Cross-Sign Laws"
            icon={<Scale className="h-3 w-3 text-amber-300/80" />}
          />
          <FilterBar
            category={ruleCategory}
            onCategory={setRuleCategory}
            query={ruleQuery}
            onQuery={setRuleQuery}
            count={WESTERN_SYSTEM_RULES.length}
          />
          <div className="pt-3">
            <EntryAccordion
              entries={rules}
              defaultOpen={rules[0]?.id}
              resetKey={`rules-${ruleCategory}-${ruleQuery}`}
            />
          </div>
        </>
      )}
    </div>
  );
}
