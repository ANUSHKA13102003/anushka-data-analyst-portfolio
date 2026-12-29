"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  MessageSquareText,
  RotateCcw,
  Send,
  Sparkles,
  X,
} from "lucide-react";
import {
  AssistantResponse,
  DEFAULT_SUGGESTED_QUESTIONS,
  queryKnowledgeBase,
} from "@/data/knowledgeBase";
import { ALL_CASE_STUDIES } from "@/data/projects";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
  bullets?: string[];
  links?: AssistantResponse["links"];
  followUps?: string[];
}

const INITIAL_MESSAGE: ChatMessage = {
  id: "welcome",
  role: "assistant",
  text: "Hi, I'm Ask Anushka — a deterministic portfolio guide backed strictly by verified project repos and resume evidence. Ask about any case study, SQL join, DAX bug, or target role.",
  followUps: DEFAULT_SUGGESTED_QUESTIONS.slice(0, 4),
};

export function AskAnushka() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const currentProjectSlug = pathname?.startsWith("/projects/")
    ? pathname.split("/projects/")[1]?.split("/")[0]
    : undefined;
  const currentProject = currentProjectSlug
    ? ALL_CASE_STUDIES.find((p) => p.slug === currentProjectSlug)
    : undefined;

  const suggestedPrompts = currentProject?.suggestedQuestions
    ? [
        ...currentProject.suggestedQuestions,
        ...DEFAULT_SUGGESTED_QUESTIONS.filter(
          (q) => !currentProject.suggestedQuestions.includes(q)
        ).slice(0, 3),
      ]
    : DEFAULT_SUGGESTED_QUESTIONS;

  useEffect(() => {
    const handleCustomOpen = (event: Event) => {
      const custom = event as CustomEvent<{ question?: string }>;
      setOpen(true);
      if (custom.detail?.question) {
        submitQuestion(custom.detail.question);
      }
    };
    window.addEventListener("open-ask-anushka", handleCustomOpen);
    return () => window.removeEventListener("open-ask-anushka", handleCustomOpen);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentProjectSlug]);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 180);
    }
  }, [open]);

  useEffect(() => {
    if (open) {
      endRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, open]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const submitQuestion = async (questionText: string) => {
    const trimmed = questionText.trim();
    if (!trimmed) return;
    const fallback = queryKnowledgeBase(trimmed, currentProjectSlug);
    const userMsg: ChatMessage = {
      id: `u-${Date.now()}-${Math.random()}`,
      role: "user",
      text: trimmed,
    };
    const history = messages
      .filter((m) => m.id !== "welcome")
      .map((m) => ({ role: m.role, content: m.text }));

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setThinking(true);

    let botMsg: ChatMessage = {
      id: `a-${Date.now()}-${Math.random()}`,
      role: "assistant",
      text: fallback.answer,
      bullets: fallback.bullets,
      links: fallback.links,
      followUps: fallback.followUps,
    };

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...history, { role: "user", content: trimmed }],
        }),
      });
      if (res.ok) {
        const data = (await res.json()) as { answer?: string };
        if (data.answer && data.answer.trim()) {
          botMsg = {
            id: `a-${Date.now()}-${Math.random()}`,
            role: "assistant",
            text: data.answer.trim(),
            links: fallback.links,
            followUps: fallback.followUps,
          };
        }
      }
    } catch {
      // Network failure: fall back to the deterministic portfolio knowledge base.
    }

    const delay = Math.max(0, 260 - 0);
    window.setTimeout(() => {
      setMessages((prev) => [...prev, botMsg]);
      setThinking(false);
    }, delay);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitQuestion(input);
  };

  const handleClear = () => {
    setMessages([INITIAL_MESSAGE]);
    setInput("");
  };

  return (
    <>
      {/* Floating launcher */}
      <AnimatePresence>
        {!open && (
          <motion.button
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.95 }}
            transition={{ duration: 0.22 }}
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open Ask Anushka portfolio assistant"
            className="gradient-button fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full px-4 py-3 text-white shadow-glow transition-all sm:bottom-6 sm:right-6"
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/15 text-white">
              <MessageSquareText className="h-3.5 w-3.5" />
            </span>
            <span className="font-display text-xs font-semibold uppercase tracking-[0.08em]">
              Ask Anushka
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Drawer / Panel */}
      <AnimatePresence>
        {open && (
          <>
            {/* Mobile backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-[2px] sm:hidden"
              aria-hidden="true"
            />
            <motion.aside
              role="dialog"
              aria-modal="true"
              aria-label="Ask Anushka portfolio knowledge assistant"
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.97 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="glass fixed inset-0 z-50 flex h-[100dvh] w-full flex-col overflow-hidden sm:inset-auto sm:bottom-6 sm:right-6 sm:h-[680px] sm:max-h-[86vh] sm:w-[460px] sm:rounded-2xl sm:border sm:border-line-strong sm:shadow-2xl"
            >
              {/* Header */}
              <div className="flex items-start justify-between border-b border-line bg-paper/80 px-5 py-4 text-ink">
                <div>
                  <div className="flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-amber" />
                    <h2 className="font-display text-sm font-bold uppercase tracking-[0.1em]">
                      Ask Anushka
                    </h2>
                  </div>
                  <p className="mt-1 text-[11px] leading-snug text-ink-soft">
                    AI portfolio assistant · answers from verified project data
                  </p>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handleClear}
                    aria-label="Clear conversation"
                    title="Clear chat"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-line-strong text-ink-muted transition-colors hover:border-cobalt hover:text-ink"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    aria-label="Close Ask Anushka assistant"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-line-strong text-ink-muted transition-colors hover:border-cobalt hover:text-ink"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Quick chips strip */}
              <div className="flex gap-1.5 overflow-x-auto border-b border-line bg-ivory px-4 py-2.5">
                {suggestedPrompts.slice(0, 6).map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => submitQuestion(q)}
                    className="shrink-0 rounded-full border border-line-strong bg-paper px-3 py-1 font-sans text-[11px] font-medium text-ink transition-colors hover:border-cobalt hover:text-cobalt"
                  >
                    {q}
                  </button>
                ))}
              </div>

              {/* Messages */}
              <div className="flex-1 space-y-4 overflow-y-auto px-4 py-4">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${
                      msg.role === "user" ? "items-end" : "items-start"
                    }`}
                  >
                    <div
                      className={`rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                        msg.role === "user"
                          ? "max-w-[85%] rounded-br-sm bg-cobalt/25 text-ink"
                          : "max-w-[95%] rounded-bl-sm border border-line bg-ivory text-ink"
                      }`}
                    >
                      <p className="whitespace-pre-line">{msg.text}</p>
                      {msg.bullets && msg.bullets.length > 0 && (
                        <ul className="mt-2.5 space-y-1.5 border-t border-line pt-2.5 text-[13px] text-ink-muted">
                          {msg.bullets.map((b, i) => (
                            <li key={i} className="flex gap-2">
                              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cobalt" />
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                      {msg.links && msg.links.length > 0 && (
                        <div className="mt-3 flex flex-wrap gap-1.5 border-t border-line pt-2.5">
                          {msg.links.map((link) =>
                            link.external ? (
                              <a
                                key={link.href}
                                href={link.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 rounded-full border border-cobalt/30 bg-cobalt/[0.06] px-2.5 py-1 text-[11px] font-semibold text-cobalt transition-colors hover:bg-cobalt hover:text-white"
                              >
                                <span>{link.label}</span>
                                <ArrowUpRight className="h-3 w-3" />
                              </a>
                            ) : (
                              <Link
                                key={link.href}
                                href={link.href}
                                onClick={() => setOpen(false)}
                                className="inline-flex items-center gap-1 rounded-full border border-ink/20 bg-paper px-2.5 py-1 text-[11px] font-semibold text-ink transition-colors hover:border-cobalt hover:text-cobalt"
                              >
                                <span>{link.label}</span>
                                <ArrowUpRight className="h-3 w-3" />
                              </Link>
                            )
                          )}
                        </div>
                      )}
                    </div>
                    {msg.role === "assistant" &&
                      msg.followUps &&
                      msg.followUps.length > 0 &&
                      msg.id === messages[messages.length - 1]?.id && (
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {msg.followUps.map((f) => (
                            <button
                              key={f}
                              type="button"
                              onClick={() => submitQuestion(f)}
                              className="rounded-full border border-line-strong bg-paper px-2.5 py-1 text-[11px] text-ink-muted transition-colors hover:border-cobalt hover:text-cobalt"
                            >
                              {f}
                            </button>
                          ))}
                        </div>
                      )}
                  </div>
                ))}
                {thinking && (
                  <div className="flex items-center gap-1.5 rounded-2xl rounded-bl-sm border border-line bg-ivory px-4 py-3">
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-cobalt [animation-delay:-0.2s]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-cobalt [animation-delay:-0.1s]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-cobalt" />
                  </div>
                )}
                {messages.length === 1 && !thinking && (
                  <div className="grid grid-cols-1 gap-2 pt-1 sm:grid-cols-2">
                    {suggestedPrompts.slice(0, 4).map((q) => (
                      <button
                        key={`starter-${q}`}
                        type="button"
                        onClick={() => submitQuestion(q)}
                        className="rounded-xl border border-line-strong bg-paper/60 px-3.5 py-2.5 text-left font-sans text-xs leading-snug text-ink-muted transition-colors hover:border-cobalt/50 hover:text-ink"
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                )}
                <div ref={endRef} />
              </div>

              {/* Input */}
              <form
                onSubmit={handleSubmit}
                className="flex items-center gap-2 border-t border-line bg-paper px-3.5 py-3"
              >
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about projects or background..."
                  aria-label="Ask a question about Anushka's portfolio"
                  className="flex-1 rounded-full border border-line-strong bg-ivory px-4 py-2 text-sm text-ink placeholder:text-ink-soft focus:border-cobalt focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Send question"
                  disabled={thinking}
                  className="gradient-button flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-white transition-opacity disabled:opacity-50"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

export function AskProjectButton({
  question,
  label = "Ask Anushka about this project",
}: {
  question: string;
  label?: string;
}) {
  return (
    <button
      type="button"
      onClick={() => {
        window.dispatchEvent(
          new CustomEvent("open-ask-anushka", { detail: { question } })
        );
      }}
      className="inline-flex items-center gap-2 rounded-full border border-cobalt/30 bg-cobalt/[0.06] px-4 py-2 font-display text-xs font-semibold text-cobalt transition-colors hover:bg-cobalt hover:text-white"
    >
      <MessageSquareText className="h-3.5 w-3.5" />
      <span>{label}</span>
    </button>
  );
}
