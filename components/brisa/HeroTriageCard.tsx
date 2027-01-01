'use client';

import { useState } from 'react';
import { HERO_TRIAGE_TABS, type TriageTabId } from '@/lib/site-data';

export default function HeroTriageCard() {
  const [activeId, setActiveId] = useState<TriageTabId>('repair');
  const activeTab =
    HERO_TRIAGE_TABS.find((t) => t.id === activeId) ?? HERO_TRIAGE_TABS[0];

  return (
    <div className="relative z-3 w-full max-w-[356px] rounded-[24px] border border-line-dark bg-surface p-5 sm:p-6 shadow-[0_18px_48px_rgba(15,42,32,0.12)]">
      <div
        role="tablist"
        aria-label="Service visit options"
        className="flex items-center justify-between gap-1 rounded-full bg-bone p-1"
      >
        {HERO_TRIAGE_TABS.map((tab) => {
          const isSelected = tab.id === activeId;
          return (
            <button
              key={tab.id}
              role="tab"
              type="button"
              id={`triage-tab-${tab.id}`}
              aria-selected={isSelected}
              aria-controls={`triage-panel-${tab.id}`}
              onClick={() => setActiveId(tab.id)}
              className={`flex-1 rounded-full px-3 py-1.5 text-[11px] font-semibold transition-all duration-200 whitespace-nowrap ${
                isSelected
                  ? 'bg-surface text-ink shadow-[0_1px_2px_rgba(15,42,32,0.08)]'
                  : 'text-sage hover:text-ink'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id={`triage-panel-${activeTab.id}`}
        aria-labelledby={`triage-tab-${activeTab.id}`}
        className="mt-4"
      >
        <p className="text-[11px] font-medium uppercase tracking-[0.06em] text-sage">
          {activeTab.label === 'Repair'
            ? 'Diagnostic & repair'
            : activeTab.label === 'Maintenance'
              ? 'Routine pumping'
              : 'Installation quote'}
        </p>
        <div className="mt-1 flex items-baseline gap-1.5">
          <span className="font-display text-[28px] font-bold leading-none tracking-[-0.03em] text-ink tabular-nums">
            {activeTab.headlineFigure}
          </span>
          <span className="text-xs font-medium text-sage">
            {activeTab.headlineUnit}
          </span>
        </div>

        <dl className="mt-3.5 divide-y divide-divider/80 border-t border-divider/80 text-xs">
          {activeTab.rows.map((row) => (
            <div
              key={row.label}
              className="flex items-center justify-between gap-2 py-2"
            >
              <dt className="text-sage">{row.label}</dt>
              <dd className="font-semibold text-ink tabular-nums text-right">
                {row.value}
              </dd>
            </div>
          ))}
        </dl>

        <p className="mt-2.5 text-[11px] leading-snug text-sage">
          {activeTab.footnote}
        </p>
      </div>
    </div>
  );
}
