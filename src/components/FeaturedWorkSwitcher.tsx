"use client";

import { useState } from "react";
import type { WorkHighlight } from "@/data/profile";

export function FeaturedWorkSwitcher({ items }: { items: WorkHighlight[] }) {
  const [selectedId, setSelectedId] = useState(items[0]?.id ?? "");
  const active = items.find((item) => item.id === selectedId) ?? items[0];

  if (!active) return null;

  return (
    <div className="grid gap-8 lg:grid-cols-[280px_1fr] lg:items-start">
      {/* Selection list */}
      <div
        role="tablist"
        aria-label="Featured work"
        className="flex flex-wrap gap-2 lg:flex-col lg:gap-1.5"
      >
        {items.map((item) => {
          const isSelected = item.id === active.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedId(item.id)}
              className={`rounded-xl px-4 py-3 text-left transition-colors ${
                isSelected
                  ? "bg-[#183b4e] text-white"
                  : "border border-[#e2dfd6] bg-white text-[#16181d] hover:border-[#183b4e]"
              }`}
            >
              <span className="block text-sm font-semibold">{item.label}</span>
              <span
                className={`block text-xs ${
                  isSelected ? "text-[#d5e5ed]" : "text-[#525864]"
                }`}
              >
                {item.period}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active detail panel */}
      <article
        role="tabpanel"
        className="rounded-2xl border border-[#e2dfd6] bg-white p-6 sm:p-8"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#e2dfd6] pb-4">
          <div>
            <h3 className="ts-title text-xl text-[#16181d] sm:text-2xl">
              {active.company}
            </h3>
            <p className="mt-1 text-sm font-medium text-[#183b4e]">
              {active.role} · {active.location}
            </p>
          </div>
          {active.link && (
            <a
              href={active.link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold text-[#183b4e] underline underline-offset-4 hover:text-[#0f2938]"
            >
              {active.link.label} ↗
            </a>
          )}
        </div>

        <p className="mt-5 text-base leading-relaxed text-[#525864]">
          {active.summary}
        </p>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <div>
            <h4 className="text-sm font-semibold text-[#16181d]">
              Scope and decisions
            </h4>
            <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#525864]">
              {active.decisions.map((point) => (
                <li key={point} className="flex gap-2.5">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#183b4e]"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl bg-[#f8f7f4] p-5 border border-[#e2dfd6]">
            <h4 className="text-sm font-semibold text-[#16181d]">
              Verified results
            </h4>
            <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#16181d]">
              {active.outcomes.map((outcome) => (
                <li key={outcome} className="flex gap-2.5">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#183b4e]"
                    aria-hidden="true"
                  />
                  <span>{outcome}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </article>
    </div>
  );
}
