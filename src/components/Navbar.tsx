"use client";

import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Menu, Sparkles, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { PORTFOLIO } from "@/data/portfolio";
import { openPortfolioAI } from "./PortfolioAI";
import { useLenisControl } from "./SmoothScroll";

export function Navbar() {
  const { scrollTo } = useLenisControl();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (href.startsWith("#")) {
      event.preventDefault();
      setMobileOpen(false);
      scrollTo(href);
    }
  };

  return (
    <header
      className={`no-print fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled
        ? "border-b border-white/[0.08] bg-[#08090e]/85 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.35)]"
        : "border-b border-transparent bg-transparent"
        }`}
    >
      <motion.div
        style={{ scaleX }}
        className="h-[2px] w-full origin-left bg-gradient-to-r from-indigo-400 via-sky-400 to-amber-200 opacity-85"
      />

      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-5 sm:px-8">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            setMobileOpen(false);
            scrollTo(0);
          }}
          className="group inline-flex items-center gap-2.5 text-[18px] font-semibold tracking-[-0.025em] text-white transition-opacity hover:opacity-90 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-200"
        >
          <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-tr from-amber-300 via-amber-200 to-sky-300 shadow-[0_0_12px_rgba(253,230,138,0.5)]" />
          <span className="bg-gradient-to-r from-white via-zinc-100 to-amber-100 bg-clip-text text-transparent">
            {PORTFOLIO.personal.name}
          </span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {PORTFOLIO.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
              className="text-[13.5px] text-zinc-400 transition-colors hover:text-zinc-100 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <button
            type="button"
            onClick={() => openPortfolioAI({ tab: "chat" })}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-indigo-400/25 bg-indigo-500/10 px-3 py-1.5 text-[12.5px] font-medium text-indigo-200 transition-colors hover:border-sky-300/45 hover:bg-sky-400/15"
          >
            <Sparkles className="h-3.5 w-3.5 text-sky-300" />
            Ask AI
          </button>
          <Link
            href={PORTFOLIO.personal.resumeUrl}
            className="text-[13px] text-zinc-400 transition-colors hover:text-zinc-100 px-1.5"
          >
            Resume
          </Link>
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, "#contact")}
            className="btn-sheen rounded-lg bg-zinc-100 px-3.5 py-1.5 text-[13px] font-medium text-zinc-950 transition-colors hover:bg-white"
          >
            Contact
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.12] text-zinc-300 transition-colors hover:bg-white/[0.05] md:hidden"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
            className="border-b border-white/[0.08] bg-[#0b0d15]/98 px-5 pb-5 pt-2 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-1">
              {PORTFOLIO.nav.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className="rounded-lg px-2 py-2.5 text-sm text-zinc-300 hover:bg-white/[0.05]"
                >
                  {item.label}
                </a>
              ))}
              <Link
                href={PORTFOLIO.personal.resumeUrl}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-2 py-2.5 text-sm text-zinc-300 hover:bg-white/[0.05]"
              >
                Resume
              </Link>
              <div className="mt-2 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    openPortfolioAI({ tab: "chat" });
                  }}
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-indigo-400/30 bg-indigo-500/15 py-2.5 text-sm font-medium text-indigo-200"
                >
                  <Sparkles className="h-3.5 w-3.5 text-sky-300" />
                  Ask AI
                </button>
                <a
                  href="#contact"
                  onClick={(e) => handleNavClick(e, "#contact")}
                  className="rounded-lg bg-zinc-100 py-2.5 text-center text-sm font-medium text-zinc-950"
                >
                  Contact
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
