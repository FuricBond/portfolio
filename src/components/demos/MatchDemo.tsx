'use client';

import { useRef, useState } from 'react';
import { foundItems, lostReport } from '@/content/demos';
import { PROJECT_COLORS } from '@/lib/palette';
import { CUT_OFF, RADIUS_KM, WEIGHTS, locationScore, rankMatches, type SignalKey, type Signals } from '@/lib/match-score';
import { DemoFrame } from './DemoFrame';
import { useFlip } from './useFlip';

const SIGNALS: { key: SignalKey; field: keyof Signals; label: string; color: string }[] = [
  { key: 'clip', field: 'clip', label: 'Looks alike (CLIP)', color: PROJECT_COLORS['lost-and-found'] },
  { key: 'phash', field: 'phash', label: 'Same structure (pHash)', color: PROJECT_COLORS['research-connect-ai'] },
  { key: 'orb', field: 'orb', label: 'Matching keypoints (ORB)', color: PROJECT_COLORS.etaflow },
  { key: 'location', field: 'distanceKm', label: 'Distance', color: PROJECT_COLORS['smart-agriculture'] },
];

/** Drag one found item's signals and watch the ranking change, using the project's real scoring. */
export function MatchDemo() {
  const [items, setItems] = useState(foundItems);
  const [selectedId, setSelectedId] = useState(foundItems[0].id);
  const listRef = useRef<HTMLOListElement>(null);

  const ranked = rankMatches(items);
  useFlip(listRef, ranked.map((r) => r.id).join());

  const selected = items.find((i) => i.id === selectedId)!;
  const best = ranked[0];
  const lookalike = items.reduce((a, b) => (b.signals.clip > a.signals.clip ? b : a));

  const setSignal = (field: keyof Signals, value: number) =>
    setItems((all) => all.map((i) => (i.id === selectedId ? { ...i, signals: { ...i.signals, [field]: value } } : i)));
  const reset = () => {
    setItems(foundItems);
    setSelectedId(foundItems[0].id);
  };

  let verdict = `No item reaches ${CUT_OFF.toFixed(2)}, so no match would be shown.`;
  if (best.total >= CUT_OFF) {
    verdict = `Best match: ${best.name}.`;
    if (lookalike.id !== best.id) verdict += ` On looks alone it would have been the ${lookalike.name.toLowerCase()}.`;
  }

  return (
    <DemoFrame
      title="Find the owner's backpack."
      intro={`${lostReport} Pick a found item, then drag its signals and watch the ranking change.`}
      source="Sample items and values. The weights, the 50 km radius and the 0.70 cut-off are the ones in the project's code."
    >
      <div className="grid gap-8 lg:grid-cols-[1.15fr_1fr] lg:gap-12">
        <div>
          <p role="status" className="min-h-12 text-sm leading-relaxed">
            {verdict}
          </p>
          <ol ref={listRef} aria-label="Ranked matches" className="mt-3 space-y-2">
            {ranked.map((item, i) => (
              <li key={item.id} data-flip={item.id}>
                <button
                  type="button"
                  aria-pressed={item.id === selectedId}
                  onClick={() => setSelectedId(item.id)}
                  className={`block w-full rounded-xl border p-3.5 text-left transition-colors ${
                    item.id === selectedId ? 'border-accent bg-bg' : 'border-line bg-bg hover:border-edge'
                  }`}
                >
                  <span className="flex items-baseline justify-between gap-3">
                    <span className="font-medium">
                      <span className="mr-2 font-mono text-xs text-muted">{i + 1}</span>
                      {item.name}
                    </span>
                    <span className={`font-mono text-sm ${item.total >= CUT_OFF ? 'text-text' : 'text-muted'}`}>
                      {item.total.toFixed(2)}
                    </span>
                  </span>
                  <span className="mt-0.5 flex justify-between gap-3 text-xs text-muted">
                    <span>{item.note}</span>
                    <span>{item.total >= CUT_OFF ? 'match' : 'too low'}</span>
                  </span>
                  {/* Each signal's share of the score; the tick is the cut-off. */}
                  <span aria-hidden className="relative mt-2.5 flex h-2 gap-0.5 rounded-full bg-line">
                    {SIGNALS.map((s) => (
                      <span
                        key={s.key}
                        className="h-full first:rounded-l-full"
                        style={{ width: `${item.parts[s.key] * 100}%`, background: s.color }}
                      />
                    ))}
                    <span className="absolute -top-1 -bottom-1 w-0.5 bg-text" style={{ left: `${CUT_OFF * 100}%` }} />
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </div>

        <div>
          <div className="flex min-h-12 items-start justify-between gap-4">
            <p className="text-sm leading-relaxed">
              <span className="text-muted">Signals for</span> {selected.name}
            </p>
            <button
              type="button"
              onClick={reset}
              className="shrink-0 rounded-full bg-raised px-3.5 py-1.5 text-sm font-medium transition-colors hover:bg-edge"
            >
              Reset
            </button>
          </div>
          <div className="mt-3 space-y-5">
            {SIGNALS.map((s) => {
              const value = selected.signals[s.field];
              const isKm = s.key === 'location';
              const score = isKm ? locationScore(value) : value;
              return (
                <label key={s.key} className="block">
                  <span className="flex items-baseline justify-between gap-3 text-sm">
                    <span className="flex items-center gap-2">
                      <span aria-hidden className="h-2.5 w-2.5 shrink-0 rounded-[3px]" style={{ background: s.color }} />
                      {s.label}
                      {isKm && <span className="text-muted">{value} km</span>}
                    </span>
                    <span aria-hidden className="shrink-0 font-mono text-xs text-muted">
                      {score.toFixed(2)} × {Math.round(WEIGHTS[s.key] * 100)}%
                    </span>
                  </span>
                  <input
                    type="range"
                    min={0}
                    max={isKm ? RADIUS_KM : 1}
                    step={isKm ? 1 : 0.01}
                    value={value}
                    aria-label={s.label}
                    aria-valuetext={isKm ? `${value} km` : value.toFixed(2)}
                    onChange={(e) => setSignal(s.field, Number(e.target.value))}
                    className="mt-2 block h-6 w-full cursor-pointer"
                    style={{ accentColor: s.color }}
                  />
                </label>
              );
            })}
          </div>
        </div>
      </div>
    </DemoFrame>
  );
}
