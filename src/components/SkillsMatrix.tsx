"use client";

import { PORTFOLIO } from "@/data/portfolio";
import { Reveal } from "./ui/Reveal";

const ACCENT_STYLES = [
  "hover:border-indigo-400/45 hover:bg-indigo-500/10 hover:text-indigo-100",
  "hover:border-sky-400/45 hover:bg-sky-500/10 hover:text-sky-100",
  "hover:border-emerald-400/45 hover:bg-emerald-500/10 hover:text-emerald-100",
  "hover:border-amber-200/45 hover:bg-amber-200/10 hover:text-amber-100",
];

export function SkillsMatrix() {
  return (
    <section
      id="skills"
      className="border-t border-white/[0.06] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <Reveal>
          <p className="font-mono text-[12px] text-indigo-300">Skills</p>
          <h2 className="mt-2.5 text-2xl font-medium tracking-[-0.02em] text-zinc-100 sm:text-[1.8rem]">
            Tools and subjects I work with
          </h2>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {PORTFOLIO.skills.map((group, idx) => (
            <Reveal key={group.id} delay={idx * 0.05}>
              <div className="card-surface h-full rounded-2xl p-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-[14.5px] font-medium text-zinc-100">
                    {group.title}
                  </h3>
                  <span className="font-mono text-[11px] text-zinc-500">
                    0{idx + 1}
                  </span>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className={`rounded-lg border border-white/[0.09] bg-white/[0.03] px-3 py-1.5 text-[12.5px] text-zinc-300 transition-all duration-200 hover:-translate-y-0.5 ${
                        ACCENT_STYLES[idx % ACCENT_STYLES.length]
                      }`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal
          delay={0.12}
          className="mt-6 flex flex-col gap-2 rounded-2xl border border-white/[0.07] bg-white/[0.02] px-6 py-4 sm:flex-row sm:items-center sm:justify-between"
        >
          <span className="font-mono text-[11.5px] text-zinc-500">
            Outside code
          </span>
          <div className="flex flex-wrap gap-x-5 gap-y-1 text-[13.5px] text-zinc-300">
            {PORTFOLIO.outsideCode.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
