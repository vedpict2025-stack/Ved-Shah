"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Sparkles, X } from "lucide-react";
import { useEffect } from "react";
import type { ProjectItem } from "@/data/portfolio";
import { openPortfolioAI } from "./PortfolioAI";
import { ProjectPreview } from "./ProjectPreview";
import { useLenisControl } from "./SmoothScroll";
import { GithubIcon } from "./ui/BrandIcons";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const { pause, resume } = useLenisControl();

  useEffect(() => {
    if (!project) return;
    pause();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      resume();
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose, pause, resume]);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.button
            type="button"
            aria-label="Close modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 cursor-default bg-black/75 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/[0.12] bg-[#0f121d] shadow-[0_28px_90px_rgba(0,0,0,0.8)]"
          >
            {/* Title FIRST in modal header too */}
            <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] px-6 py-5 sm:px-8">
              <div>
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[12px] text-zinc-400">
                  <span className="font-mono text-amber-200">
                    {project.status}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{project.context}</span>
                </div>
                <h3
                  id="project-modal-title"
                  className="mt-1.5 text-2xl font-semibold tracking-[-0.02em] text-zinc-100"
                >
                  {project.title}
                </h3>
                <p className="mt-0.5 text-[14.5px] text-zinc-400">
                  {project.subtitle}
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/[0.14] bg-white/[0.03] text-zinc-200 transition-colors hover:border-amber-200/50 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <ProjectPreview type={project.previewType} compact />

            <div className="p-6 sm:p-8">
              <dl className="grid grid-cols-1 gap-4 rounded-xl border border-white/[0.08] bg-white/[0.025] p-4 sm:grid-cols-3">
                <div>
                  <dt className="text-[11.5px] text-zinc-500">Role</dt>
                  <dd className="mt-0.5 text-[13.5px] text-zinc-100">
                    {project.role}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11.5px] text-zinc-500">Team</dt>
                  <dd className="mt-0.5 text-[13.5px] text-zinc-100">
                    {project.team}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11.5px] text-zinc-500">Timeline</dt>
                  <dd className="mt-0.5 text-[13.5px] text-zinc-100">
                    {project.period}
                  </dd>
                </div>
              </dl>

              <div className="mt-6 space-y-5 text-[14.5px] leading-[1.72]">
                <div>
                  <h4 className="text-[12.5px] font-medium text-amber-200/90">
                    The problem
                  </h4>
                  <p className="mt-1.5 text-zinc-300/90">{project.problem}</p>
                </div>

                <div>
                  <h4 className="text-[12.5px] font-medium text-amber-200/90">
                    How it’s built
                  </h4>
                  <p className="mt-1.5 text-zinc-300/90">
                    {project.architecture}
                  </p>
                </div>

                <div>
                  <h4 className="text-[12.5px] font-medium text-amber-200/90">
                    Outcome
                  </h4>
                  <p className="mt-1.5 text-zinc-300/90">{project.outcome}</p>
                </div>

                <div>
                  <h4 className="text-[12.5px] font-medium text-zinc-200">
                    Highlights
                  </h4>
                  <ul className="mt-2 list-disc space-y-1.5 pl-4 text-zinc-300/90 marker:text-amber-200/70">
                    {project.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 border-t border-white/[0.08] pt-5">
                <p className="text-[12px] text-zinc-500">Stack</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {project.tech.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-white/[0.1] bg-white/[0.035] px-2.5 py-1 font-mono text-[11px] text-zinc-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-sheen inline-flex items-center gap-1.5 rounded-lg bg-[#f4f4f6] px-4 py-2 text-[13px] font-medium text-[#090a0f] transition-colors hover:bg-[#f2e2be]"
                  >
                    Open live site
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.14] px-4 py-2 text-[13px] text-zinc-200 transition-colors hover:border-white/[0.28]"
                  >
                    <GithubIcon className="h-3.5 w-3.5" />
                    Source code
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => {
                    const title = project.title;
                    onClose();
                    openPortfolioAI({
                      tab: "chat",
                      prompt: `Tell me about ${title}`,
                    });
                  }}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-white/[0.12] bg-white/[0.03] px-4 py-2 text-[13px] text-zinc-300 transition-colors hover:border-amber-200/40 hover:text-zinc-100"
                >
                  <Sparkles className="h-3.5 w-3.5 text-amber-200" />
                  Ask AI about this
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
