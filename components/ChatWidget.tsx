"use client";

import { useEffect, useRef, useState } from "react";
import { MessageCircle, X, Send, Loader2 } from "lucide-react";

type ChatMessage = { role: "user" | "assistant"; content: string };

const SUGGESTIONS = [
  "What does Siva work on at LTRC?",
  "What's the F0-HiFi-GAN project?",
  "Is he open to internships?",
];

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content: "Hi — I can answer questions about Siva's research, projects, and background. What would you like to know?",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = () => setOpen(true);
    window.addEventListener("open-chat", handler);
    return () => window.removeEventListener("open-chat", handler);
  }, []);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, loading]);

  async function send(text: string) {
    if (!text.trim() || loading) return;
    const next: ChatMessage[] = [...messages, { role: "user", content: text }];
    setMessages(next);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next }),
      });
      const json = await res.json();
      setMessages((m) => [...m, { role: "assistant", content: json.reply || "Sorry, I couldn't find an answer to that." }]);
    } catch {
      setMessages((m) => [
        ...m,
        { role: "assistant", content: "Something went wrong reaching the server — try again in a moment." },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <button
        aria-label={open ? "Close chat" : "Open chat"}
        onClick={() => setOpen((v) => !v)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-brass text-ink flex items-center justify-center shadow-lg hover:scale-105 transition-transform"
      >
        {open ? <X size={22} /> : <MessageCircle size={22} />}
      </button>

      {open && (
        <div className="fixed bottom-24 right-6 z-50 w-[min(92vw,380px)] h-[min(70vh,520px)] bg-ink-raised border hairline rounded-md shadow-2xl flex flex-col overflow-hidden">
          <div className="border-b hairline px-4 py-3">
            <p className="font-display text-sm text-parchment">Ask about Siva</p>
            <p className="font-mono text-[0.65rem] text-parchment-dim uppercase tracking-widest2 mt-0.5">
              Answers grounded in his actual profile
            </p>
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`max-w-[88%] rounded-sm px-3 py-2 font-sans text-sm leading-relaxed ${
                  m.role === "user"
                    ? "bg-brass-soft text-parchment ml-auto"
                    : "bg-ink text-parchment-dim border hairline"
                }`}
              >
                {m.content}
              </div>
            ))}
            {loading && (
              <div className="flex items-center gap-2 text-parchment-dim font-mono text-xs">
                <Loader2 size={14} className="animate-spin" /> thinking…
              </div>
            )}
          </div>

          {messages.length < 2 && (
            <div className="px-4 pb-2 flex flex-wrap gap-2">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  onClick={() => send(s)}
                  className="font-mono text-[0.68rem] border hairline rounded-full px-3 py-1.5 text-parchment-dim hover:border-brass hover:text-brass transition-colors"
                >
                  {s}
                </button>
              ))}
            </div>
          )}

          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
            className="border-t hairline p-3 flex items-center gap-2"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type a question…"
              className="flex-1 bg-ink border hairline rounded-sm px-3 py-2 font-sans text-sm text-parchment focus:border-brass outline-none"
            />
            <button
              type="submit"
              aria-label="Send"
              disabled={loading}
              className="w-9 h-9 flex items-center justify-center rounded-sm bg-brass text-ink disabled:opacity-50"
            >
              <Send size={15} />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
