'use client';

import { useRef, useState } from 'react';
import { fusionQueries, papers } from '@/content/demos';
import { RRF_K, fuse, type Channel } from '@/lib/rrf';
import { DemoFrame } from './DemoFrame';
import { useFlip } from './useFlip';

const CHANNELS: { key: Channel; label: string; hint: string }[] = [
  { key: 'keyword', label: 'Keyword search', hint: 'finds the same words' },
  { key: 'meaning', label: 'Meaning search', hint: 'finds the same idea' },
];
/** The highest possible score: first place in both searches. */
const MAX_SCORE = 2 / (RRF_K + 1);

/** Two ranked lists merge into one with the project's real fusion formula. */
export function FusionDemo() {
  const [queryId, setQueryId] = useState(fusionQueries[0].id);
  const [on, setOn] = useState<Record<Channel, boolean>>({ keyword: true, meaning: true });
  const [hot, setHot] = useState<string | null>(null);
  const listRef = useRef<HTMLOListElement>(null);

  const query = fusionQueries.find((q) => q.id === queryId)!;
  const fused = fuse({
    keyword: on.keyword ? query.keyword : [],
    meaning: on.meaning ? query.meaning : [],
  });
  useFlip(listRef, fused.map((f) => f.id).join());

  const hover = (id: string) => ({ onPointerEnter: () => setHot(id), onPointerLeave: () => setHot(null) });
  const lit = (id: string) => (hot === id ? 'border-accent bg-accent/15' : 'border-line bg-bg/40');

  const top = fused[0];
  const foundByBoth = top?.ranks.keyword && top.ranks.meaning;
  let verdict = 'Both searches are off, so there is nothing to fuse.';
  if (foundByBoth) verdict = `"${papers[top.id]}" comes first because both searches found it.`;
  else if (top) verdict = 'With one search on, the fused list is just that list. The other half of the results is missing.';

  return (
    <DemoFrame
      title="Fuse two searches into one."
      intro="Pick a search. A paper that both lists rank well beats one that only a single list ranks first. Switch a search off to see what gets lost."
      source={`Sample papers, not real ones. The formula is the one in the project's code: each list adds 1 / (${RRF_K} + rank).`}
    >
      <fieldset>
        <legend className="text-sm text-muted">Search for</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {fusionQueries.map((q) => (
            <label
              key={q.id}
              className="cursor-pointer rounded-full border border-line px-4 py-2 text-sm transition-colors hover:border-accent has-checked:border-accent has-checked:bg-accent has-checked:font-medium has-checked:text-accent-ink has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-accent"
            >
              <input
                type="radio"
                name="fusion-query"
                value={q.id}
                checked={q.id === queryId}
                onChange={() => setQueryId(q.id)}
                className="sr-only"
              />
              {q.text}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_1.15fr] lg:gap-12">
        <div className="space-y-6">
          {CHANNELS.map((c) => (
            <div key={c.key}>
              <button
                type="button"
                role="switch"
                aria-checked={on[c.key]}
                aria-label={c.label}
                onClick={() => setOn((s) => ({ ...s, [c.key]: !s[c.key] }))}
                className="group flex w-full items-center justify-between gap-3 text-left text-sm"
              >
                <span>
                  {c.label} <span className="text-muted">{c.hint}</span>
                </span>
                <span
                  aria-hidden
                  className={`relative h-5 w-9 shrink-0 rounded-full border transition-colors ${
                    on[c.key] ? 'border-accent bg-accent' : 'border-line bg-bg group-hover:border-accent'
                  }`}
                >
                  <span
                    className={`absolute top-0.5 left-0.5 h-3.5 w-3.5 rounded-full transition-transform ${
                      on[c.key] ? 'translate-x-4 bg-accent-ink' : 'bg-text'
                    }`}
                  />
                </span>
              </button>
              {on[c.key] ? (
                <ol aria-label={`${c.label} results`} className="mt-3 space-y-1.5">
                  {query[c.key].map((id, i) => (
                    <li
                      key={id}
                      {...hover(id)}
                      className={`flex gap-2.5 rounded-lg border px-3 py-2 text-sm leading-snug transition-colors ${lit(id)}`}
                    >
                      <span className="font-mono text-xs leading-5 text-muted">{i + 1}</span>
                      {papers[id]}
                    </li>
                  ))}
                </ol>
              ) : (
                <p className="mt-3 text-sm text-muted">Switched off.</p>
              )}
            </div>
          ))}
        </div>

        <div>
          <p className="text-sm">
            Fused results <span className="text-muted">best of both</span>
          </p>
          <ol ref={listRef} aria-label="Fused results" className="mt-3 space-y-1.5">
            {fused.map((f, i) => (
              <li
                key={f.id}
                data-flip={f.id}
                {...hover(f.id)}
                className={`rounded-lg border px-3 py-2 transition-colors ${lit(f.id)}`}
              >
                <span className="flex gap-2.5 text-sm leading-snug">
                  <span className="font-mono text-xs leading-5 text-muted">{i + 1}</span>
                  <span className="flex-1">{papers[f.id]}</span>
                  <span className="font-mono text-xs leading-5 text-accent">{f.score.toFixed(4)}</span>
                </span>
                <span className="mt-1 flex flex-wrap gap-x-3 pl-5 font-mono text-[11px] text-muted">
                  {CHANNELS.map((c) => f.ranks[c.key] && <span key={c.key}>{`${c.key} #${f.ranks[c.key]}`}</span>)}
                </span>
                <span aria-hidden className="mt-1.5 ml-5 block h-1 rounded-full bg-line">
                  <span
                    className="block h-full rounded-full bg-accent transition-[width] duration-300"
                    style={{ width: `${(f.score / MAX_SCORE) * 100}%` }}
                  />
                </span>
              </li>
            ))}
          </ol>
          <p role="status" className="mt-4 text-sm leading-relaxed text-muted">
            {verdict}
          </p>
        </div>
      </div>
    </DemoFrame>
  );
}
