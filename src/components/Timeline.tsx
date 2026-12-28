"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  Briefcase,
  ChevronDown,
  GraduationCap,
} from "lucide-react";
import { useState } from "react";
import {
  PORTFOLIO,
  type TimelineCategory,
  type TimelineItem,
} from "@/data/portfolio";
import { Reveal } from "./ui/Reveal";

type TimelineFilter = TimelineCategory | "all";

const TABS: { id: TimelineFilter; label: string; count: number }[] = [
  {
    id: "experience",
    label: "Experience",
    count: PORTFOLIO.timeline.filter((i) => i.category === "experience").length,
  },
  {
    id: "education",
    label: "Education",
    count: PORTFOLIO.timeline.filter((i) => i.category === "education").length,
  },
  {
    id: "certification",
    label: "Certifications",
    count: PORTFOLIO.timeline.filter((i) => i.category === "certification")
      .length,
  },
  { id: "all", label: "All", count: PORTFOLIO.timeline.length },
];

function categoryMeta(category: TimelineCategory) {
  if (category === "education") {
    return {
      icon: GraduationCap,
      tint: "border-sky-400/25 bg-sky-400/10 text-sky-300",
    };
  }
  if (category === "certification") {
    return {
      icon: Award,
      tint: "border-amber-200/25 bg-amber-200/10 text-amber-200",
    };
  }
  return {
    icon: Briefcase,
    tint: "border-emerald-400/25 bg-emerald-400/10 text-emerald-300",
  };
}

export function Timeline() {
  const [tab, setTab] = useState<TimelineFilter>("experience");
  const [expandedId, setExpandedId] = useState<string | null>("ganitank");

  const items: TimelineItem[] =
    tab === "all"
      ? PORTFOLIO.timeline
      : PORTFOLIO.timeline.filter((item) => item.category === tab);

  const toggle = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="experience"
      className="border-t border-white/[0.06] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-[12px] text-amber-200/85">
              Background
            </p>
            <h2 className="mt-2.5 text-2xl font-medium tracking-[-0.02em] text-zinc-100 sm:text-[1.8rem]">
              Experience, education &amp; certifications
            </h2>
            <p className="mt-2 text-[14.5px] text-zinc-400">
              Switch tabs or select a card to expand details.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter background"
            className="inline-flex flex-wrap gap-1.5 rounded-xl border border-white/[0.09] bg-white/[0.03] p-1"
          >
            {TABS.map((item) => {
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => {
                    setTab(item.id);
                    const first =
                      item.id === "all"
                        ? PORTFOLIO.timeline[0]
                        : PORTFOLIO.timeline.find((t) => t.category === item.id);
                    setExpandedId(first?.id ?? null);
                  }}
                  className={`relative cursor-pointer rounded-lg px-3 py-1.5 text-[12.5px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-200 ${
                    active
                      ? "font-medium text-[#090a0f]"
                      : "text-zinc-400 hover:text-zinc-100"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="background-active-pill"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 34,
                      }}
                      className="absolute inset-0 rounded-lg bg-[#f4f4f6]"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-1.5">
                    {item.label}
                    <span
                      className={`font-mono text-[10px] ${
                        active ? "text-zinc-600" : "text-zinc-500"
                      }`}
                    >
                      {item.count}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Clean crossfade tab panel — zero sibling layout jump */}
        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 grid grid-cols-1 items-start gap-4 md:grid-cols-2"
          >
            {items.map((item) => {
              const meta = categoryMeta(item.category);
              const Icon = meta.icon;
              const isOpen = expandedId === item.id;

              return (
                <article
                  key={item.id}
                  className={`card-surface rounded-2xl ${
                    isOpen ? "border-white/[0.18]" : ""
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggle(item.id)}
                    aria-expanded={isOpen}
                    className="flex w-full cursor-pointer items-start justify-between gap-4 p-5 text-left"
                  >
                    <div className="flex min-w-0 items-start gap-3.5">
                      <span
                        className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${meta.tint}`}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono text-[11px] tabular-nums text-zinc-400">
                            {item.date}
                          </span>
                          {item.note && (
                            <span className="rounded-full border border-amber-200/25 bg-amber-200/10 px-2 py-0.5 font-mono text-[10px] text-amber-200">
                              {item.note}
                            </span>
                          )}
                        </div>
                        <h3 className="mt-1.5 text-[15.5px] font-medium leading-snug text-zinc-100">
                          {item.title}
                        </h3>
                        <p className="mt-0.5 text-[13.5px] text-zinc-400">
                          {item.organization}
                          {item.location ? (
                            <span className="text-zinc-600">
                              {" "}
                              · {item.location}
                            </span>
                          ) : null}
                        </p>
                      </div>
                    </div>

                    <ChevronDown
                      className={`mt-1 h-4 w-4 shrink-0 text-zinc-500 transition-transform duration-250 ${
                        isOpen ? "rotate-180 text-zinc-100" : ""
                      }`}
                    />
                  </button>

                  {/* Silky pure-CSS grid-row accordion */}
                  <div className="accordion-content" data-open={isOpen}>
                    <div className="accordion-inner">
                      <div className="border-t border-white/[0.07] px-5 pt-4 pb-5">
                        <p className="text-[14px] leading-[1.68] text-zinc-300/90">
                          {item.description}
                        </p>
                        {item.credentialUrl && (
                          <a
                            href={item.credentialUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="mt-3.5 inline-flex items-center gap-1.5 rounded-lg border border-amber-200/25 bg-amber-200/10 px-3 py-1.5 text-[12px] font-medium text-amber-200 transition-colors hover:bg-amber-200/20"
                          >
                            Verify credential
                            {item.credentialId ? (
                              <span className="font-mono text-[10.5px] text-amber-100/70">
                                ({item.credentialId})
                              </span>
                            ) : null}
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>

                  {!isOpen && item.credentialUrl && (
                    <div className="border-t border-white/[0.06] px-5 py-2.5">
                      <a
                        href={item.credentialUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-[12px] text-amber-200/90 transition-colors hover:text-amber-100"
                      >
                        Verify credential
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                    </div>
                  )}
                </article>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
