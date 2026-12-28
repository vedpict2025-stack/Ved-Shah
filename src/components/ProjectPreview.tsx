"use client";

import {
  CheckCircle2,
  CloudSun,
  MapPin,
  Shield,
  Users,
  Zap,
} from "lucide-react";
import type { ProjectPreviewType } from "@/data/portfolio";

export function ProjectPreview({
  type,
  compact = false,
}: {
  type: ProjectPreviewType;
  compact?: boolean;
}) {
  const height = compact ? "h-44 sm:h-48" : "h-42 sm:h-44";

  if (type === "finsaathi") {
    return (
      <div
        className={`relative ${height} w-full overflow-hidden border-b border-white/[0.08] bg-[radial-gradient(ellipse_at_85%_15%,rgba(56,189,248,0.22),transparent_60%),linear-gradient(180deg,#111626_0%,#0c0f1a_100%)] p-5`}
      >
        <div className="flex items-center justify-between text-[11px]">
          <span className="font-mono text-sky-300/90">60-day cash flow</span>
          <span className="rounded-md border border-emerald-400/25 bg-emerald-400/10 px-2 py-0.5 font-mono text-[10px] text-emerald-300">
            Score 86.0
          </span>
        </div>
        <p className="mt-1.5 text-2xl font-medium tracking-tight text-zinc-100 tabular-nums">
          ₹1,54,894
        </p>
        <svg
          viewBox="0 0 360 72"
          className="mt-2.5 h-16 w-full"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="finArea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
            </linearGradient>
          </defs>
          <line
            x1="0"
            y1="58"
            x2="360"
            y2="58"
            stroke="#e2c286"
            strokeOpacity="0.45"
            strokeDasharray="4 4"
            strokeWidth="1"
          />
          <path
            d="M0 44 C45 40, 75 48, 120 34 C165 20, 195 30, 240 18 C285 8, 320 14, 360 6 L360 72 L0 72 Z"
            fill="url(#finArea)"
          />
          <path
            d="M0 44 C45 40, 75 48, 120 34 C165 20, 195 30, 240 18 C285 8, 320 14, 360 6"
            stroke="#7dd3fc"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="240" cy="18" r="3.5" fill="#0c0f1a" stroke="#f4f4f6" strokeWidth="2" />
          <circle cx="356" cy="7" r="3.5" fill="#e2c286" />
        </svg>
      </div>
    );
  }

  if (type === "skycast") {
    return (
      <div
        className={`relative ${height} w-full overflow-hidden border-b border-white/[0.08] bg-[radial-gradient(ellipse_at_20%_20%,rgba(226,194,134,0.26),transparent_60%),radial-gradient(ellipse_at_90%_80%,rgba(56,189,248,0.14),transparent_55%),linear-gradient(180deg,#1a1510_0%,#0e0f17_100%)] p-5`}
      >
        <div className="flex items-start justify-between">
          <div>
            <p className="font-mono text-[11px] text-amber-200/85">
              Pune · Open-Meteo Live
            </p>
            <div className="mt-1.5 flex items-center gap-2">
              <CloudSun className="h-6 w-6 text-amber-200" />
              <span className="text-2xl font-medium tracking-tight text-zinc-100 tabular-nums">
                28°C
              </span>
            </div>
          </div>
          <span className="rounded-md border border-white/10 bg-white/[0.05] px-2 py-0.5 font-mono text-[10px] text-zinc-300">
            15-day · AQI
          </span>
        </div>
        <svg
          viewBox="0 0 280 50"
          className="mt-4 h-12 w-full"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M16 42 A 124 88 0 0 1 264 42"
            stroke="#e8cc92"
            strokeOpacity="0.45"
            strokeDasharray="3 4"
            strokeWidth="1.5"
          />
          <line
            x1="8"
            y1="42"
            x2="272"
            y2="42"
            stroke="rgba(255,255,255,0.12)"
            strokeWidth="1"
          />
          <circle cx="176" cy="14" r="4.5" fill="#fde68a" />
          <circle cx="176" cy="14" r="10" fill="#f59e0b" fillOpacity="0.22" />
        </svg>
      </div>
    );
  }

  if (type === "skillpassport") {
    return (
      <div
        className={`relative ${height} w-full overflow-hidden border-b border-white/[0.08] bg-[radial-gradient(ellipse_at_80%_20%,rgba(129,140,248,0.22),transparent_60%),linear-gradient(180deg,#121424_0%,#0c0e18_100%)] p-5`}
      >
        <div className="flex items-center justify-between text-[11px]">
          <span className="inline-flex items-center gap-1.5 font-mono text-indigo-300">
            <Shield className="h-3.5 w-3.5" />
            Skill check
          </span>
          <span className="rounded-md border border-indigo-400/30 bg-indigo-400/10 px-2 py-0.5 font-mono text-[10px] text-indigo-200">
            Round 1 cleared
          </span>
        </div>

        <div className="mt-3.5 space-y-2">
          {[
            { skill: "Next.js", ref: "src/app/page.tsx", ok: true },
            { skill: "Supabase", ref: "lib/supabase.ts", ok: true },
            { skill: "Missing gap", ref: "2 suggested tasks", ok: false },
          ].map((row) => (
            <div
              key={row.skill}
              className="flex items-center justify-between rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-1.5"
            >
              <span className="inline-flex items-center gap-2 font-mono text-[11px] text-zinc-200">
                <CheckCircle2
                  className={`h-3 w-3 ${
                    row.ok ? "text-emerald-400" : "text-zinc-500"
                  }`}
                />
                {row.skill}
              </span>
              <span className="font-mono text-[10px] text-zinc-500">{row.ref}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (type === "matrimonial") {
    return (
      <div
        className={`relative ${height} w-full overflow-hidden border-b border-white/[0.08] bg-[radial-gradient(ellipse_at_15%_80%,rgba(52,211,153,0.16),transparent_60%),linear-gradient(180deg,#10171a_0%,#0c0f16_100%)] p-5`}
      >
        <div className="flex items-center justify-between text-[11px]">
          <span className="inline-flex items-center gap-1.5 font-mono text-emerald-300">
            <Users className="h-3.5 w-3.5" />
            Biodata directory
          </span>
          <span className="font-mono text-[10px] text-zinc-400">PostgreSQL</span>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2.5">
          {["Entry #1042", "Entry #1043"].map((id, i) => (
            <div
              key={id}
              className="rounded-lg border border-white/[0.08] bg-white/[0.03] p-3"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] text-zinc-400">{id}</span>
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    i === 0 ? "bg-emerald-400" : "bg-sky-400"
                  }`}
                />
              </div>
              <div className="mt-2.5 h-1.5 w-3/4 rounded bg-white/12" />
              <div className="mt-1.5 h-1.5 w-1/2 rounded bg-white/[0.07]" />
              <span className="mt-3 block font-mono text-[10px] text-emerald-300">
                View details →
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (type === "travel") {
    return (
      <div
        className={`relative ${height} w-full overflow-hidden border-b border-white/[0.08] bg-[radial-gradient(ellipse_at_75%_20%,rgba(56,189,248,0.2),transparent_60%),linear-gradient(180deg,#101724_0%,#0c0e16_100%)] p-5`}
      >
        <div className="flex items-center justify-between text-[11px]">
          <span className="inline-flex items-center gap-1.5 font-mono text-sky-300">
            <MapPin className="h-3.5 w-3.5" />
            Trip itinerary
          </span>
          <span className="font-mono text-[10px] text-zinc-400">Live API</span>
        </div>

        <div className="relative mt-7 flex items-center justify-between px-4">
          <div
            aria-hidden="true"
            className="absolute inset-x-10 top-[18px] border-t border-dashed border-sky-300/35"
          />
          {["PNQ", "GOA", "COK"].map((code, i) => (
            <div
              key={code}
              className="relative z-10 flex flex-col items-center gap-1.5"
            >
              <span
                className={`flex h-9 w-9 items-center justify-center rounded-full border font-mono text-[10px] ${
                  i === 1
                    ? "border-sky-300/60 bg-[#142033] text-sky-200 shadow-[0_0_16px_rgba(56,189,248,0.28)]"
                    : "border-white/[0.14] bg-[#121622] text-zinc-200"
                }`}
              >
                {code}
              </span>
              <span className="font-mono text-[10px] text-zinc-400">
                Day {i + 1}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative ${height} w-full overflow-hidden border-b border-white/[0.08] bg-[radial-gradient(ellipse_at_50%_20%,rgba(226,194,134,0.2),transparent_60%),linear-gradient(180deg,#181510_0%,#0d0e15_100%)] p-5`}
    >
      <div className="flex items-center justify-between text-[11px]">
        <span className="inline-flex items-center gap-1.5 font-mono text-amber-200">
          <Zap className="h-3.5 w-3.5" />
          Ohm&apos;s Law session
        </span>
        <span className="font-mono text-[10px] text-zinc-400">Grade 8</span>
      </div>

      <div className="mt-5 flex items-center justify-between gap-4">
        <svg
          viewBox="0 0 180 68"
          className="h-14 w-40"
          fill="none"
          aria-hidden="true"
        >
          <rect
            x="14"
            y="12"
            width="148"
            height="44"
            rx="5"
            stroke="rgba(255,255,255,0.22)"
            strokeWidth="1.25"
          />
          <path
            d="M60 12 L66 5 L74 19 L82 5 L90 19 L98 5 L106 12"
            stroke="#e8cc92"
            strokeWidth="1.75"
            strokeLinejoin="round"
            fill="#151310"
          />
          <line x1="82" y1="49" x2="82" y2="63" stroke="#f4f4f6" strokeWidth="2" />
          <line x1="94" y1="52" x2="94" y2="60" stroke="#e8cc92" strokeWidth="1.75" />
        </svg>
        <p className="font-mono text-base text-amber-100">V = I × R</p>
      </div>
    </div>
  );
}
