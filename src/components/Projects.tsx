"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import {
  PORTFOLIO,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/portfolio";
import { ProjectModal } from "./ProjectModal";
import { ProjectPreview } from "./ProjectPreview";
import { Reveal } from "./ui/Reveal";

type FilterOption = "All" | ProjectCategory;

const FILTERS: FilterOption[] = [
  "All",
  "Full-Stack",
  "AI & Hackathons",
  "Community",
];

function statusStyle(status: string) {
  const s = status.toLowerCase();
  if (s === "live" || s === "deployed") {
    return "border-emerald-400/25 bg-emerald-400/10 text-emerald-300";
  }
  if (s === "in progress") {
    return "border-sky-400/25 bg-sky-400/10 text-sky-300";
  }
  if (s === "hackathon") {
    return "border-indigo-400/25 bg-indigo-400/10 text-indigo-200";
  }
  return "border-amber-200/25 bg-amber-200/10 text-amber-200";
}

export function Projects() {
  const [filter, setFilter] = useState<FilterOption>("All");
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  const allProjects: readonly ProjectItem[] = PORTFOLIO.projects;
  const visibleProjects =
    filter === "All"
      ? allProjects
      : allProjects.filter((project) => project.categories.includes(filter));

  return (
    <section
      id="projects"
      className="border-t border-white/[0.06] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <Reveal className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-[12px] text-amber-200/85">Projects</p>
            <h2 className="mt-2.5 text-2xl font-medium tracking-[-0.02em] text-zinc-100 sm:text-[1.8rem]">
              Things I’ve built
            </h2>
            <p className="mt-2 max-w-md text-[15px] text-zinc-400">
              Select any card to read more about the problem, setup, and what I
              worked on.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects"
            className="flex flex-wrap gap-5 border-b border-white/[0.08]"
          >
            {FILTERS.map((option) => {
              const active = filter === option;
              return (
                <button
                  key={option}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setFilter(option)}
                  className={`relative cursor-pointer pb-2.5 text-[13px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-200 ${
                    active
                      ? "font-medium text-zinc-100"
                      : "text-zinc-500 hover:text-zinc-300"
                  }`}
                >
                  {option}
                  {active && (
                    <motion.span
                      layoutId="project-tab-line"
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 34,
                      }}
                      className="absolute inset-x-0 -bottom-px h-[2px] rounded-full bg-gradient-to-r from-amber-200 via-zinc-200 to-sky-300"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </Reveal>

        <motion.div
          layout
          className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2"
        >
          {visibleProjects.map((project, index) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{
                duration: 0.44,
                delay: Math.min(index * 0.04, 0.2),
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <button
                type="button"
                onClick={() => setSelected(project)}
                className="card-surface group flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-2xl text-left hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-200"
              >
                {/* Heading FIRST at the very top */}
                <div className="border-b border-white/[0.07] px-6 pt-5 pb-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h3 className="text-[1.18rem] font-semibold tracking-[-0.015em] text-zinc-100 transition-colors group-hover:text-amber-200">
                        {project.title}
                      </h3>
                      <p className="mt-0.5 text-[13px] text-zinc-400">
                        {project.context}
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-2 pt-0.5">
                      <span
                        className={`rounded-full border px-2 py-0.5 font-mono text-[10px] ${statusStyle(
                          project.status
                        )}`}
                      >
                        {project.status}
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-zinc-500 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-amber-200" />
                    </div>
                  </div>
                </div>

                {/* Visual preview right below heading */}
                <ProjectPreview type={project.previewType} />

                {/* Description + stack tags */}
                <div className="flex flex-1 flex-col justify-between p-6 pt-5">
                  <p className="text-[14.5px] leading-[1.66] text-zinc-400">
                    {project.summary}
                  </p>

                  <div className="mt-5 flex flex-wrap items-center gap-1.5 border-t border-white/[0.07] pt-4">
                    {project.tech.slice(0, 4).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-white/[0.08] bg-white/[0.025] px-2 py-0.5 font-mono text-[11px] text-zinc-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </button>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
