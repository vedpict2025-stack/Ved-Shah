"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Info,
  MapPin,
  Sparkles,
  Target,
} from "lucide-react";
import { useState } from "react";
import { PORTFOLIO } from "@/data/portfolio";
import { AI_STARTER_PROMPTS } from "@/lib/portfolio-ai";
import { openPortfolioAI } from "./PortfolioAI";
import { Reveal } from "./ui/Reveal";

export function AboutBento() {
  const [showCollegeInfo, setShowCollegeInfo] = useState(false);
  const { collegeAccreditation, collegeMapUrl } = PORTFOLIO.personal;

  return (
    <section id="about" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left: short personal story */}
          <Reveal className="lg:col-span-7">
            <p className="font-mono text-[12px] text-indigo-300">About</p>
            <h2 className="mt-2.5 text-2xl font-medium tracking-[-0.02em] text-zinc-100 sm:text-[1.8rem]">
              A bit about me
            </h2>

            <div className="mt-5 max-w-[60ch] space-y-4 text-[15.5px] leading-[1.75] text-zinc-300/85">
              {PORTFOLIO.personal.aboutParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </Reveal>

          {/* Right: crisp surface facts list with interactive PICT hover card */}
          <Reveal delay={0.08} className="lg:col-span-5 lg:pt-8">
            <dl className="card-surface relative divide-y divide-white/[0.07] overflow-visible rounded-2xl px-6 py-2">
              {PORTFOLIO.personal.facts.map((fact) => {
                const isCollege = fact.label === "College";
                return (
                  <div
                    key={fact.label}
                    className="relative flex flex-col gap-0.5 py-3.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                  >
                    <dt className="text-[12.5px] text-zinc-500">
                      {fact.label}
                    </dt>

                    {isCollege ? (
                      <dd
                        className="relative sm:text-right"
                        onMouseEnter={() => setShowCollegeInfo(true)}
                        onMouseLeave={() => setShowCollegeInfo(false)}
                      >
                        <button
                          type="button"
                          onClick={() => setShowCollegeInfo((prev) => !prev)}
                          onFocus={() => setShowCollegeInfo(true)}
                          onBlur={() => setShowCollegeInfo(false)}
                          aria-expanded={showCollegeInfo}
                          className="inline-flex cursor-pointer items-center gap-1.5 rounded text-[13.5px] text-zinc-100 underline decoration-amber-200/45 decoration-dashed underline-offset-4 transition-colors hover:text-amber-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-200"
                        >
                          <span>{fact.value}</span>
                          <Info className="h-3.5 w-3.5 text-amber-200/80" />
                        </button>

                        <AnimatePresence>
                          {showCollegeInfo && (
                            <motion.div
                              role="tooltip"
                              initial={{ opacity: 0, y: 6, scale: 0.97 }}
                              animate={{ opacity: 1, y: 0, scale: 1 }}
                              exit={{ opacity: 0, y: 4, scale: 0.97 }}
                              transition={{
                                duration: 0.16,
                                ease: [0.22, 1, 0.36, 1],
                              }}
                              className="absolute right-0 bottom-full z-40 mb-3 w-[min(340px,84vw)] rounded-xl border border-amber-200/25 bg-[#12141c] p-4 text-left shadow-[0_18px_50px_rgba(0,0,0,0.75)] sm:text-center"
                            >
                              <p className="text-[11px] font-medium tracking-wide text-amber-200/90">
                                {collegeAccreditation.society}
                              </p>
                              <p className="mt-1 text-[13px] font-semibold tracking-wide text-white">
                                {collegeAccreditation.name}
                              </p>
                              <p className="mt-1 text-[11.5px] leading-snug text-zinc-300">
                                {collegeAccreditation.affiliation}
                              </p>
                              <p className="mt-2.5 border-t border-white/[0.08] pt-2 font-mono text-[10px] leading-relaxed text-amber-100/85">
                                {collegeAccreditation.badges}
                              </p>
                              <a
                                href={collegeMapUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="mt-2.5 inline-flex items-center gap-1 text-[11px] font-medium text-sky-300 transition-colors hover:text-sky-200"
                              >
                                <MapPin className="h-3 w-3" />
                                Open in Google Maps
                                <ArrowUpRight className="h-3 w-3" />
                              </a>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </dd>
                    ) : (
                      <dd className="text-[13.5px] text-zinc-100 sm:text-right">
                        {fact.value}
                      </dd>
                    )}
                  </div>
                );
              })}
            </dl>
          </Reveal>
        </div>

        {/* Interactive AI Quick-Ask strip */}
        <Reveal delay={0.12} className="mt-14">
          <div className="relative overflow-hidden rounded-2xl border border-indigo-400/20 bg-[radial-gradient(ellipse_at_0%_0%,rgba(99,102,241,0.14),transparent_55%),radial-gradient(ellipse_at_100%_100%,rgba(56,189,248,0.1),transparent_55%),rgba(14,17,28,0.92)] p-6 sm:p-7">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="inline-flex items-center gap-2 text-[12.5px] font-medium text-sky-300">
                  <Sparkles className="h-3.5 w-3.5" />
                  Interactive AI Explorer
                </p>
                <h3 className="mt-1.5 text-lg font-medium tracking-[-0.015em] text-zinc-100">
                  Skip the scrolling — ask about Ved or check a job fit.
                </h3>
                <p className="mt-1 text-[13.5px] text-zinc-400">
                  Runs directly in your browser using his real project and
                  profile data.
                </p>
              </div>

              <div className="flex shrink-0 flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => openPortfolioAI({ tab: "chat" })}
                  className="btn-sheen inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-zinc-100 px-4 py-2 text-[13px] font-medium text-zinc-950 transition-colors hover:bg-white"
                >
                  Open chat
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => openPortfolioAI({ tab: "role-fit" })}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-sky-400/30 bg-sky-400/10 px-4 py-2 text-[13px] font-medium text-sky-200 transition-colors hover:bg-sky-400/20"
                >
                  <Target className="h-3.5 w-3.5" />
                  Match a role
                </button>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-2 border-t border-white/[0.08] pt-4">
              {AI_STARTER_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => openPortfolioAI({ tab: "chat", prompt })}
                  className="cursor-pointer rounded-full border border-white/[0.1] bg-white/[0.03] px-3 py-1.5 text-[12px] text-zinc-300 transition-all hover:-translate-y-0.5 hover:border-indigo-400/45 hover:bg-indigo-500/15 hover:text-white"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
