"use client";

import { ArrowLeft, ExternalLink, Printer } from "lucide-react";
import Link from "next/link";
import { PORTFOLIO } from "@/data/portfolio";

export default function ResumePage() {
  const { personal, projects, timeline, skills } = PORTFOLIO;
  const experience = timeline.filter((t) => t.category === "experience");
  const education = timeline.filter((t) => t.category === "education");
  const certs = timeline.filter((t) => t.category === "certification");

  return (
    <div className="min-h-screen px-4 py-10 sm:px-6">
      <div className="no-print mx-auto mb-6 flex max-w-3xl flex-wrap items-center justify-between gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-lg border border-white/[0.12] bg-white/[0.03] px-4 py-2 text-[13px] text-zinc-300 transition-colors hover:border-indigo-400/40 hover:text-zinc-100"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to portfolio
        </Link>
        <button
          type="button"
          onClick={() => window.print()}
          className="btn-sheen inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#f4f4f6] px-4 py-2 text-[13px] font-medium text-[#090a0f] transition-colors hover:bg-[#f2e2be]"
        >
          <Printer className="h-3.5 w-3.5" />
          Print / Save PDF
        </button>
      </div>

      <article className="print-sheet mx-auto max-w-3xl rounded-2xl border border-white/[0.09] bg-[#10131e] p-8 text-zinc-200 shadow-2xl sm:p-12">
        <header className="border-b border-white/[0.08] pb-6 print:border-zinc-300">
          <h1 className="text-2xl font-medium tracking-[-0.02em] text-zinc-100 print:text-zinc-900">
            {personal.name}
          </h1>
          <p className="mt-1 text-sm text-indigo-200/85 print:text-zinc-700">
            {personal.degree} · {personal.institution}
          </p>
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[12px] text-zinc-400 print:text-zinc-600">
            <span>{personal.location}</span>
            <span>{personal.email}</span>
            <a
              href={personal.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="underline decoration-white/20 hover:text-sky-200 print:text-zinc-800"
            >
              github.com/{personal.githubHandle}
            </a>
            <a
              href={personal.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="underline decoration-white/20 hover:text-indigo-200 print:text-zinc-800"
            >
              linkedin.com/in/{personal.linkedinHandle}
            </a>
            <a
              href={personal.tufUrl}
              target="_blank"
              rel="noreferrer"
              className="underline decoration-white/20 hover:text-amber-200 print:text-zinc-800"
            >
              takeuforward.org/profile/{personal.tufHandle}
            </a>
          </div>
        </header>

        <section className="mt-7">
          <h2 className="font-mono text-[11.5px] uppercase tracking-[0.12em] text-sky-300 print:text-zinc-900">
            Education
          </h2>
          <div className="mt-3 space-y-3">
            {education.map((edu) => (
              <div key={edu.id}>
                <div className="flex flex-wrap justify-between gap-2">
                  <h3 className="text-sm font-medium text-zinc-100 print:text-zinc-900">
                    {edu.organization}
                  </h3>
                  <span className="font-mono text-xs text-zinc-400 print:text-zinc-600">
                    {edu.date}
                  </span>
                </div>
                <p className="text-[13.5px] text-zinc-300 print:text-zinc-700">
                  {edu.title}
                  {edu.note ? ` · ${edu.note}` : ""}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-7">
          <h2 className="font-mono text-[11.5px] uppercase tracking-[0.12em] text-sky-300 print:text-zinc-900">
            Projects
          </h2>
          <div className="mt-3 space-y-4">
            {projects.map((p) => (
              <div key={p.id}>
                <div className="flex flex-wrap justify-between gap-2">
                  <h3 className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-100 print:text-zinc-900">
                    {p.title}
                    {p.liveUrl && (
                      <a
                        href={p.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="no-print text-sky-300"
                        aria-label={`Open ${p.title}`}
                      >
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </h3>
                  <span className="font-mono text-xs text-zinc-400 print:text-zinc-600">
                    {p.role} · {p.period}
                  </span>
                </div>
                <p className="mt-1 text-[13px] leading-relaxed text-zinc-300/90 print:text-zinc-700">
                  {p.summary}
                </p>
                <p className="mt-1 font-mono text-[11px] text-zinc-500 print:text-zinc-600">
                  {p.tech.join(" · ")}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-7">
          <h2 className="font-mono text-[11.5px] uppercase tracking-[0.12em] text-sky-300 print:text-zinc-900">
            Experience
          </h2>
          <div className="mt-3 space-y-3">
            {experience.map((exp) => (
              <div key={exp.id}>
                <div className="flex flex-wrap justify-between gap-2">
                  <h3 className="text-sm font-medium text-zinc-100 print:text-zinc-900">
                    {exp.title}, {exp.organization}
                  </h3>
                  <span className="font-mono text-xs text-zinc-400 print:text-zinc-600">
                    {exp.date}
                  </span>
                </div>
                <p className="mt-0.5 text-[13px] leading-relaxed text-zinc-300/90 print:text-zinc-700">
                  {exp.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-7">
          <h2 className="font-mono text-[11.5px] uppercase tracking-[0.12em] text-sky-300 print:text-zinc-900">
            Skills
          </h2>
          <div className="mt-3 space-y-1.5 text-[13px] text-zinc-300/90 print:text-zinc-700">
            {skills.map((group) => (
              <p key={group.id}>
                <strong className="font-medium text-zinc-100 print:text-zinc-900">
                  {group.title}:
                </strong>{" "}
                {group.skills.join(", ")}
              </p>
            ))}
          </div>
        </section>

        <section className="mt-7">
          <h2 className="font-mono text-[11.5px] uppercase tracking-[0.12em] text-sky-300 print:text-zinc-900">
            Certifications
          </h2>
          <ul className="mt-3 space-y-1.5 text-[13px] text-zinc-300/90 print:text-zinc-700">
            {certs.map((c) => (
              <li key={c.id} className="flex flex-wrap justify-between gap-2">
                <span>
                  <strong className="font-medium text-zinc-100 print:text-zinc-900">
                    {c.title}
                  </strong>{" "}
                  — {c.organization}
                </span>
                <span className="font-mono text-xs text-zinc-400 print:text-zinc-600">
                  {c.date}
                </span>
              </li>
            ))}
          </ul>
        </section>
      </article>
    </div>
  );
}
