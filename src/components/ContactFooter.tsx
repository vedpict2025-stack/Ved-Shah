"use client";

import { ArrowUpRight, Check, Code2, Copy, Sparkles } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { PORTFOLIO } from "@/data/portfolio";
import { openPortfolioAI } from "./PortfolioAI";
import { GithubIcon, LinkedinIcon } from "./ui/BrandIcons";
import { Reveal } from "./ui/Reveal";

export function ContactFooter() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO.personal.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PORTFOLIO.personal.email}`;
    }
  };

  return (
    <footer
      id="contact"
      className="no-print border-t border-white/[0.06] pt-20 pb-14 sm:pt-28"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-white/[0.09] bg-[radial-gradient(ellipse_at_20%_0%,rgba(99,102,241,0.18),transparent_55%),radial-gradient(ellipse_at_90%_100%,rgba(56,189,248,0.14),transparent_55%),#0f121d] px-7 py-12 sm:px-12 sm:py-16">
            <div className="max-w-xl">
              <p className="font-mono text-[12px] text-sky-300">Contact</p>
              <h2 className="mt-2.5 text-2xl font-medium tracking-[-0.02em] text-zinc-100 sm:text-[2rem]">
                Say hello
              </h2>
              <p className="mt-3 text-[15.5px] leading-[1.7] text-zinc-300/85">
                I’m happy to hear about internships, hackathon teams, or
                projects worth working on together. Email is the fastest way to
                reach me.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleCopy}
                aria-live="polite"
                className="btn-sheen inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#f4f4f6] px-5 py-2.5 text-[13.5px] font-medium text-[#090a0f] shadow-[0_8px_24px_-10px_rgba(255,255,255,0.28)] transition-all hover:-translate-y-0.5 hover:bg-[#f2e2be]"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    Email copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    {PORTFOLIO.personal.email}
                  </>
                )}
              </button>

              <a
                href={`mailto:${PORTFOLIO.personal.email}`}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/[0.14] bg-white/[0.03] px-4 py-2.5 text-[13.5px] text-zinc-100 transition-colors hover:border-white/[0.28] hover:bg-white/[0.07]"
              >
                Open mail app
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>

              <Link
                href={PORTFOLIO.personal.resumeUrl}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/[0.14] bg-white/[0.03] px-4 py-2.5 text-[13.5px] text-zinc-100 transition-colors hover:border-white/[0.28] hover:bg-white/[0.07]"
              >
                Resume
              </Link>

              <button
                type="button"
                onClick={() => openPortfolioAI({ tab: "role-fit" })}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-white/[0.14] bg-white/[0.03] px-4 py-2.5 text-[13.5px] text-zinc-200 transition-colors hover:border-amber-200/40 hover:bg-white/[0.07]"
              >
                <Sparkles className="h-3.5 w-3.5 text-amber-200" />
                Check role fit
              </button>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-6 text-[13.5px] text-zinc-400">
              <a
                href={PORTFOLIO.personal.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-indigo-200"
              >
                <LinkedinIcon className="h-3.5 w-3.5" />
                LinkedIn
              </a>
              <a
                href={PORTFOLIO.personal.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-sky-200"
              >
                <GithubIcon className="h-3.5 w-3.5" />
                GitHub
              </a>
              <a
                href={PORTFOLIO.personal.tufUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-amber-200"
              >
                <Code2 className="h-3.5 w-3.5" />
                takeUforward (DSA)
              </a>
            </div>
          </div>
        </Reveal>

        <div className="mt-12 flex flex-col items-start justify-between gap-2 border-t border-white/[0.06] pt-6 text-[12.5px] text-zinc-500 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {PORTFOLIO.personal.name}
          </p>
          <p>{PORTFOLIO.personal.location}</p>
        </div>
      </div>
    </footer>
  );
}
