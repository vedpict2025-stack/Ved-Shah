"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  Send,
  Sparkles,
  Target,
  X,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  AI_STARTER_PROMPTS,
  ROLE_PRESETS,
  analyzeRoleFit,
  askPortfolioAI,
  type AIAction,
  type RoleFitResult,
} from "@/lib/portfolio-ai";
import { useLenisControl } from "./SmoothScroll";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  actions?: AIAction[];
  streaming?: boolean;
}

type DrawerTab = "chat" | "role-fit";

function renderFormattedText(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={idx} className="font-medium text-zinc-100">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code
          key={idx}
          className="rounded bg-white/[0.06] px-1 py-0.5 font-mono text-[11.5px] text-sky-200"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

export function openPortfolioAI(options?: {
  tab?: DrawerTab;
  prompt?: string;
}) {
  window.dispatchEvent(
    new CustomEvent("open-portfolio-ai", { detail: options ?? {} })
  );
}

export function PortfolioAI() {
  const { scrollTo } = useLenisControl();
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<DrawerTab>("chat");
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      content:
        "Hi! I’m Ved’s local portfolio assistant. Ask me about his projects, skills, PICT coursework, GanitAnk internship, or try **Role Fit** to compare a job description.",
    },
  ]);

  const [roleText, setRoleText] = useState(ROLE_PRESETS[0].text);
  const [fitResult, setFitResult] = useState<RoleFitResult | null>(null);
  const streamTimer = useRef<ReturnType<typeof setInterval> | null>(null);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  const sendPrompt = (promptText: string) => {
    const trimmed = promptText.trim();
    if (!trimmed) return;

    if (streamTimer.current) {
      clearInterval(streamTimer.current);
      streamTimer.current = null;
    }

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      content: trimmed,
    };

    const reply = askPortfolioAI(trimmed);
    const assistantId = `a-${Date.now() + 1}`;
    const fullText = reply.text;

    setMessages((prev) => [
      ...prev,
      userMsg,
      { id: assistantId, role: "assistant", content: "", streaming: true },
    ]);
    setInput("");

    let cursor = 0;
    const step = Math.max(2, Math.ceil(fullText.length / 42));
    streamTimer.current = setInterval(() => {
      cursor += step;
      if (cursor >= fullText.length) {
        if (streamTimer.current) clearInterval(streamTimer.current);
        streamTimer.current = null;
        setMessages((prev) =>
          prev.map((m) =>
            m.id === assistantId
              ? {
                  ...m,
                  content: fullText,
                  actions: reply.actions,
                  streaming: false,
                }
              : m
          )
        );
      } else {
        setMessages((prev) =>
          prev.map((m) =>
            m.id === assistantId
              ? { ...m, content: fullText.slice(0, cursor) }
              : m
          )
        );
      }
    }, 16);
  };

  useEffect(() => {
    const handler = (event: Event) => {
      const detail = (event as CustomEvent<{ tab?: DrawerTab; prompt?: string }>)
        .detail;
      setOpen(true);
      if (detail?.tab) setTab(detail.tab);
      if (detail?.prompt) {
        setTab("chat");
        setTimeout(() => sendPrompt(detail.prompt!), 120);
      }
    };
    window.addEventListener("open-portfolio-ai", handler);
    return () => window.removeEventListener("open-portfolio-ai", handler);
  }, []);

  useEffect(() => {
    if (open && tab === "chat") {
      bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, open, tab]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  useEffect(() => {
    return () => {
      if (streamTimer.current) clearInterval(streamTimer.current);
    };
  }, []);

  const handleActionClick = (action: AIAction) => {
    if (action.href.startsWith("#")) {
      setOpen(false);
      scrollTo(action.href);
    }
  };

  const handleAnalyze = () => {
    if (!roleText.trim()) return;
    setFitResult(analyzeRoleFit(roleText));
  };

  return (
    <>
      {/* Floating launcher pill */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={open ? "Close AI assistant" : "Open Ask AI assistant"}
        className="no-print group fixed bottom-5 right-5 z-[90] inline-flex cursor-pointer items-center gap-2 rounded-full border border-indigo-400/35 bg-[#111524]/90 px-4 py-2.5 text-[13px] font-medium text-zinc-100 shadow-[0_12px_36px_rgba(0,0,0,0.5),0_0_24px_rgba(99,102,241,0.22)] backdrop-blur-md transition-all hover:scale-[1.03] hover:border-sky-300/60"
      >
        <Sparkles className="h-4 w-4 text-sky-300 transition-transform duration-300 group-hover:rotate-12" />
        <span>Ask AI</span>
        <span className="h-1.5 w-1.5 rounded-full bg-sky-400 animate-pulse-dot" />
      </button>

      {/* Slide-up drawer */}
      <AnimatePresence>
        {open && (
          <motion.aside
            role="dialog"
            aria-label="Ved's portfolio AI assistant"
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="no-print fixed bottom-20 right-4 z-[95] flex h-[min(560px,76vh)] w-[calc(100vw-2rem)] max-w-[400px] flex-col overflow-hidden rounded-2xl border border-white/[0.12] bg-[#0e111b]/95 shadow-[0_24px_80px_rgba(0,0,0,0.72)] backdrop-blur-xl sm:right-5"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/[0.08] px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500/30 to-sky-400/20 text-sky-300 border border-indigo-400/30">
                  <Sparkles className="h-3.5 w-3.5" />
                </span>
                <div>
                  <p className="text-[13.5px] font-medium text-zinc-100 leading-tight">
                    Ved&apos;s Portfolio AI
                  </p>
                  <p className="font-mono text-[10px] text-zinc-500">
                    Instant local assistant
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close assistant"
                className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg text-zinc-400 transition-colors hover:bg-white/[0.06] hover:text-zinc-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Tabs */}
            <div className="grid grid-cols-2 gap-1 border-b border-white/[0.07] bg-white/[0.02] p-1.5">
              <button
                type="button"
                onClick={() => setTab("chat")}
                className={`inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-lg py-1.5 text-[12.5px] font-medium transition-colors ${
                  tab === "chat"
                    ? "bg-indigo-500/20 text-indigo-200 border border-indigo-400/30"
                    : "text-zinc-400 hover:text-zinc-200 border border-transparent"
                }`}
              >
                <Sparkles className="h-3.5 w-3.5" />
                Ask anything
              </button>
              <button
                type="button"
                onClick={() => setTab("role-fit")}
                className={`inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-lg py-1.5 text-[12.5px] font-medium transition-colors ${
                  tab === "role-fit"
                    ? "bg-sky-500/20 text-sky-200 border border-sky-400/30"
                    : "text-zinc-400 hover:text-zinc-200 border border-transparent"
                }`}
              >
                <Target className="h-3.5 w-3.5" />
                Role Fit
              </button>
            </div>

            {/* Content */}
            {tab === "chat" ? (
              <>
                <div className="flex-1 space-y-3 overflow-y-auto p-4 text-[13px] leading-relaxed">
                  {messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex flex-col ${
                        msg.role === "user" ? "items-end" : "items-start"
                      }`}
                    >
                      <div
                        className={`max-w-[90%] whitespace-pre-line rounded-2xl px-3.5 py-2.5 ${
                          msg.role === "user"
                            ? "bg-indigo-500/25 text-zinc-100 border border-indigo-400/30"
                            : "bg-white/[0.04] text-zinc-300 border border-white/[0.07]"
                        }`}
                      >
                        {renderFormattedText(msg.content)}
                        {msg.streaming && (
                          <span className="ml-0.5 inline-block h-3.5 w-1.5 translate-y-0.5 bg-sky-300 animate-caret" />
                        )}
                      </div>

                      {msg.actions && msg.actions.length > 0 && (
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {msg.actions.map((action) =>
                            action.external ? (
                              <a
                                key={action.label}
                                href={action.href}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1 rounded-lg border border-sky-400/25 bg-sky-400/10 px-2.5 py-1 text-[11px] text-sky-200 hover:bg-sky-400/20"
                              >
                                {action.label}
                                <ArrowUpRight className="h-3 w-3" />
                              </a>
                            ) : action.href.startsWith("/") ? (
                              <Link
                                key={action.label}
                                href={action.href}
                                onClick={() => setOpen(false)}
                                className="inline-flex items-center gap-1 rounded-lg border border-white/[0.12] bg-white/[0.04] px-2.5 py-1 text-[11px] text-zinc-200 hover:bg-white/[0.09]"
                              >
                                {action.label}
                              </Link>
                            ) : (
                              <button
                                key={action.label}
                                type="button"
                                onClick={() => handleActionClick(action)}
                                className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-white/[0.12] bg-white/[0.04] px-2.5 py-1 text-[11px] text-zinc-200 hover:bg-white/[0.09]"
                              >
                                {action.label}
                              </button>
                            )
                          )}
                        </div>
                      )}
                    </div>
                  ))}

                  {messages.length <= 1 && (
                    <div className="pt-2">
                      <p className="mb-2 font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                        Quick questions
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {AI_STARTER_PROMPTS.map((q) => (
                          <button
                            key={q}
                            type="button"
                            onClick={() => sendPrompt(q)}
                            className="cursor-pointer rounded-lg border border-white/[0.09] bg-white/[0.025] px-2.5 py-1.5 text-left text-[11.5px] text-zinc-300 transition-colors hover:border-indigo-400/40 hover:bg-indigo-500/10 hover:text-zinc-100"
                          >
                            {q}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                  <div ref={bottomRef} />
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    sendPrompt(input);
                  }}
                  className="flex items-center gap-2 border-t border-white/[0.08] p-3"
                >
                  <input
                    id="portfolio-ai-input"
                    name="portfolio-ai-input"
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask about projects, skills, SGPA..."
                    className="flex-1 rounded-xl border border-white/[0.1] bg-white/[0.03] px-3.5 py-2 text-[13px] text-zinc-100 placeholder:text-zinc-500 focus:border-indigo-400/60 focus:outline-none"
                  />
                  <button
                    type="submit"
                    aria-label="Send message"
                    className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-sky-500 text-white transition-opacity hover:opacity-90"
                  >
                    <Send className="h-3.5 w-3.5" />
                  </button>
                </form>
              </>
            ) : (
              <div className="flex-1 overflow-y-auto p-4 text-[13px]">
                <p className="text-[12.5px] leading-relaxed text-zinc-400">
                  Paste a role description (or pick a preset) to see how Ved&apos;s
                  skills and projects line up.
                </p>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {ROLE_PRESETS.map((preset) => (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => {
                        setRoleText(preset.text);
                        setFitResult(analyzeRoleFit(preset.text));
                      }}
                      className="cursor-pointer rounded-md border border-white/[0.09] bg-white/[0.03] px-2.5 py-1 text-[11px] text-zinc-300 hover:border-sky-400/45 hover:text-sky-200"
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>

                <textarea
                  id="role-fit-input"
                  name="role-fit-input"
                  rows={4}
                  value={roleText}
                  onChange={(e) => setRoleText(e.target.value)}
                  placeholder="Paste internship or job description..."
                  className="mt-3 w-full resize-none rounded-xl border border-white/[0.1] bg-white/[0.03] p-3 text-[12.5px] leading-relaxed text-zinc-200 placeholder:text-zinc-500 focus:border-sky-400/55 focus:outline-none"
                />

                <button
                  type="button"
                  onClick={handleAnalyze}
                  className="btn-sheen mt-2.5 w-full cursor-pointer rounded-xl bg-gradient-to-r from-indigo-500 to-sky-500 py-2 text-[13px] font-medium text-white transition-opacity hover:opacity-95"
                >
                  Check fit
                </button>

                {fitResult && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-4 space-y-3 rounded-xl border border-white/[0.09] bg-white/[0.025] p-3.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[12px] font-medium text-zinc-200">
                        {fitResult.label}
                      </span>
                      <span className="font-mono text-sm font-medium text-sky-300 tabular-nums">
                        {fitResult.score}%
                      </span>
                    </div>

                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/[0.08]">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${fitResult.score}%` }}
                        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                        className="h-full rounded-full bg-gradient-to-r from-indigo-400 via-sky-400 to-amber-200"
                      />
                    </div>

                    {fitResult.matchedSkills.length > 0 && (
                      <div>
                        <p className="mb-1.5 font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                          Matched skills
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {fitResult.matchedSkills.map((s) => (
                            <span
                              key={s}
                              className="inline-flex items-center gap-1 rounded-md border border-emerald-400/25 bg-emerald-400/10 px-2 py-0.5 text-[11px] text-emerald-200"
                            >
                              <CheckCircle2 className="h-3 w-3" />
                              {s}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    <div>
                      <p className="mb-1 font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                        Best projects to show
                      </p>
                      <ul className="space-y-1 text-[12px] text-zinc-300">
                        {fitResult.relevantProjects.map((p) => (
                          <li key={p.title}>
                            <strong className="font-medium text-zinc-100">
                              {p.title}
                            </strong>{" "}
                            <span className="text-zinc-400">— {p.reason}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {fitResult.missingTerms.length > 0 && (
                      <p className="text-[11.5px] text-zinc-400">
                        <span className="text-zinc-500">Worth learning next:</span>{" "}
                        {fitResult.missingTerms.join(", ")}
                      </p>
                    )}

                    <p className="border-t border-white/[0.06] pt-2 text-[11.5px] text-zinc-400">
                      {fitResult.talkingPoints[0]}
                    </p>
                  </motion.div>
                )}
              </div>
            )}
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
