"use client";

import { motion } from "framer-motion";
import { ArrowDown, Check, Code2, Copy, MapPin } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { PORTFOLIO } from "@/data/portfolio";
import { useLenisControl } from "./SmoothScroll";
import { GithubIcon, LinkedinIcon } from "./ui/BrandIcons";

function TypewriterName({ text }: { text: string }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let current = 0;
    let intervalId: ReturnType<typeof setInterval> | undefined;

    const startTimeout = setTimeout(
      () => {
        if (prefersReduced) {
          setCount(text.length);
          return;
        }
        intervalId = setInterval(() => {
          current += 1;
          setCount(current);
          if (current >= text.length && intervalId) {
            clearInterval(intervalId);
          }
        }, 120);
      },
      prefersReduced ? 0 : 180
    );

    return () => {
      clearTimeout(startTimeout);
      if (intervalId) clearInterval(intervalId);
    };
  }, [text]);

  const done = count >= text.length;
  const displayed = text.slice(0, count);

  return (
    <span className="relative inline-flex items-baseline text-3xl font-bold tracking-[-0.025em] md:text-4xl">
      <span className="sr-only">{text}</span>
      <span
        aria-hidden="true"
        className="min-h-[1.2em] bg-gradient-to-r from-white via-amber-50 to-amber-200 bg-clip-text text-transparent"
      >
        {displayed || "\u200B"}
      </span>
      <span
        aria-hidden="true"
        className={`ml-0.5 inline-block h-[0.95em] w-[2.5px] translate-y-[0.06em] rounded-full bg-amber-200 transition-opacity duration-500 ${done ? "opacity-0" : "animate-caret"
          }`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-amber-200/80 via-sky-300/40 to-transparent transition-opacity duration-500 ${done ? "opacity-100" : "opacity-0"
          }`}
      />
    </span>
  );
}

export function Hero() {
  const { scrollTo } = useLenisControl();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO.personal.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PORTFOLIO.personal.email}`;
    }
  };

  return (
    <section
      id="top"
      className="relative flex min-h-[86svh] items-center overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-20"
    >
      {/* Lightweight pure-CSS ambient glow (no expensive filter blur during scroll) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-[14%] h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.05),transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-12 right-[6%] h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle,rgba(226,194,134,0.06),transparent_70%)]"
      />

      <div className="relative mx-auto grid w-full max-w-5xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12">
        {/* Left: expressive, modern personal intro */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          <div className="inline-flex items-center gap-2.5 rounded-full border border-white/[0.1] bg-white/[0.03] px-3.5 py-1 text-[12.5px] text-zinc-300 backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse-dot" />
            <span>{PORTFOLIO.personal.availability}</span>
          </div>

          <p className="mt-6 flex min-h-[2.6rem] flex-wrap items-baseline gap-x-2 gap-y-1 text-left">
            <span className="text-base font-normal text-zinc-400 sm:text-lg">
              Hi, I’m
            </span>
            <TypewriterName text={PORTFOLIO.personal.name} />
          </p>

          {/* Flush-left, larger two-line headline with building underline & creating pill */}
          <h1 className="mt-5 text-left text-[2.1rem] font-semibold leading-[1.16] tracking-[-0.03em] text-zinc-100 sm:text-[2.95rem] lg:text-[3.35rem]">
            <span className="block whitespace-nowrap lg:-ml-3">
              Learning by{" "}
              <span className="relative inline-block">
                <span className="relative z-10 text-amber-200">building</span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 220 14"
                  fill="none"
                  className="pointer-events-none absolute -bottom-1 left-0 h-[10px] w-full overflow-visible"
                >
                  <path
                    d="M2 10C58 3 142 2 218 9"
                    stroke="url(#buildLine)"
                    strokeWidth="3"
                    strokeLinecap="round"
                    className="animate-draw-underline"
                  />
                  <defs>
                    <linearGradient id="buildLine" x1="0" y1="0" x2="220" y2="0">
                      <stop offset="0%" stopColor="#fde68a" />
                      <stop offset="100%" stopColor="#f59e0b" />
                    </linearGradient>
                  </defs>
                </svg>
              </span>
              <span className="text-amber-200">.</span>
            </span>

            <span className="mt-2.5 ml-6 block whitespace-nowrap sm:ml-14 md:ml-20">
              Growing by{" "}
              <span className="inline-flex items-baseline rounded-xl border border-white/[0.12] bg-white/[0.04] px-3 py-0.5 leading-[1.08] align-baseline shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
                <span className="animate-text-gradient">creating.</span>
              </span>
            </span>
          </h1>

          <p className="mt-6 max-w-[54ch] text-[15.5px] leading-[1.72] text-zinc-300/85 sm:text-[16px]">
            {PORTFOLIO.personal.intro}
          </p>

          {/* Clean, refined buttons — no generic AI gradient fill */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                scrollTo("#projects");
              }}
              className="btn-sheen inline-flex items-center gap-2 rounded-xl bg-[#f4f4f6] px-5.5 py-2.5 text-[13.5px] font-medium text-[#090a0f] shadow-[0_8px_24px_-10px_rgba(255,255,255,0.3)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#f2e2be] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-200"
            >
              View projects
              <ArrowDown className="h-3.5 w-3.5" />
            </a>

            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                scrollTo("#contact");
              }}
              className="inline-flex items-center rounded-xl border border-white/[0.14] bg-white/[0.03] px-5 py-2.5 text-[13.5px] font-medium text-zinc-100 transition-all duration-200 hover:-translate-y-0.5 hover:border-white/[0.28] hover:bg-white/[0.07] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-300"
            >
              Contact
            </a>
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-2.5 border-t border-white/[0.08] pt-5 text-[13px] text-zinc-400">
            <a
              href={PORTFOLIO.personal.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-zinc-100"
            >
              <GithubIcon className="h-3.5 w-3.5" />
              GitHub
            </a>
            <a
              href={PORTFOLIO.personal.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-zinc-100"
            >
              <LinkedinIcon className="h-3.5 w-3.5" />
              LinkedIn
            </a>
            <a
              href={PORTFOLIO.personal.tufUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-zinc-100"
              title="Striver / takeUforward DSA profile"
            >
              <Code2 className="h-3.5 w-3.5" />
              takeUforward
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex cursor-pointer items-center gap-1.5 transition-colors hover:text-amber-200"
              aria-label="Copy email address"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  <span className="text-emerald-400">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  {PORTFOLIO.personal.email}
                </>
              )}
            </button>
          </div>
        </motion.div>

        {/* Right: circular original portrait photo */}
        <motion.figure
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center lg:col-span-5 lg:items-end"
        >
          <div className="animate-float-slow relative p-[3px]">
            {/* Clean circular accent ring */}
            <div
              aria-hidden="true"
              className="animate-border-breath absolute inset-0 rounded-full bg-gradient-to-tr from-amber-200/55 via-white/20 to-sky-300/45"
            />
            <div className="relative h-[270px] w-[270px] overflow-hidden rounded-full bg-[#10131e] ring-4 ring-[#08090e] sm:h-[310px] sm:w-[310px] lg:h-[340px] lg:w-[340px]">
              <Image
                src={PORTFOLIO.personal.photo}
                alt={PORTFOLIO.personal.photoAlt}
                width={756}
                height={1344}
                priority
                className="h-full w-full object-cover object-[50%_64%] transition-transform duration-700 hover:scale-[1.04]"
              />
            </div>
          </div>

          <figcaption className="mt-4 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-[12.5px] text-zinc-400">
            <a
              href={PORTFOLIO.personal.collegeMapUrl}
              target="_blank"
              rel="noreferrer"
              title="Open PICT, Pune on Google Maps"
              className="group inline-flex items-center gap-1.5 rounded transition-colors hover:text-amber-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-200"
            >
              <MapPin className="h-3.5 w-3.5 text-amber-200/90 transition-transform duration-200 group-hover:-translate-y-0.5" />
              <span className="underline-offset-4 group-hover:underline">
                {PORTFOLIO.personal.photoCaption}
              </span>
            </a>
            <span aria-hidden="true" className="text-zinc-600">
              ·
            </span>
            <span className="font-mono text-[11px] text-amber-200/90">
              SGPA {PORTFOLIO.personal.sgpa}
            </span>
          </figcaption>
        </motion.figure>
      </div>
    </section>
  );
}
