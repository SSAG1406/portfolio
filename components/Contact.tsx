"use client";

import { useState } from "react";
import { profile } from "@/lib/profile";
import Reveal from "./Reveal";
import { Mail, Linkedin, Github, Loader2, CheckCircle2, AlertCircle } from "lucide-react";

type Status = "idle" | "sending" | "sent" | "error";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg("");

    const form = e.currentTarget;
    const data = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      message: (form.elements.namedItem("message") as HTMLTextAreaElement).value,
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Something went wrong.");
      setStatus("sent");
      form.reset();
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  return (
    <section id="contact" className="section-pad border-t hairline">
      <div className="container-tight grid md:grid-cols-2 gap-12">
        <Reveal>
          <p className="eyebrow mb-4">Contact</p>
          <h2 className="font-display text-3xl md:text-4xl text-parchment leading-tight">
            Working on something in speech, ML, or hardware?
            <br />
            <span className="italic text-parchment-dim">Let&apos;s talk.</span>
          </h2>

          <div className="flex flex-col gap-4 mt-8">
            <a
              href={`mailto:${profile.email}`}
              className="flex items-center gap-3 font-mono text-sm text-parchment-dim hover:text-brass transition-colors"
            >
              <Mail size={16} /> {profile.email}
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 font-mono text-sm text-parchment-dim hover:text-brass transition-colors"
            >
              <Linkedin size={16} /> linkedin.com/in/ssag
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 font-mono text-sm text-parchment-dim hover:text-brass transition-colors"
            >
              <Github size={16} /> github.com/SSAG1406
            </a>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <label htmlFor="name" className="font-mono text-xs uppercase tracking-widest2 text-parchment-dim">
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                className="w-full mt-2 bg-ink-raised border hairline rounded-sm px-4 py-3 font-sans text-sm text-parchment focus:border-brass outline-none"
              />
            </div>

            <div>
              <label htmlFor="email" className="font-mono text-xs uppercase tracking-widest2 text-parchment-dim">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                className="w-full mt-2 bg-ink-raised border hairline rounded-sm px-4 py-3 font-sans text-sm text-parchment focus:border-brass outline-none"
              />
            </div>

            <div>
              <label htmlFor="message" className="font-mono text-xs uppercase tracking-widest2 text-parchment-dim">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={4}
                className="w-full mt-2 bg-ink-raised border hairline rounded-sm px-4 py-3 font-sans text-sm text-parchment focus:border-brass outline-none resize-none"
              />
            </div>

            <button type="submit" disabled={status === "sending"} className="btn-primary justify-center mt-2">
              {status === "sending" ? (
                <>
                  <Loader2 size={15} className="animate-spin" /> Sending…
                </>
              ) : (
                "Send message"
              )}
            </button>

            {status === "sent" && (
              <p className="flex items-center gap-2 font-sans text-sm text-brass mt-1">
                <CheckCircle2 size={16} /> Thanks — I&apos;ll get back to you soon.
              </p>
            )}
            {status === "error" && (
              <p className="flex items-center gap-2 font-sans text-sm text-wine mt-1">
                <AlertCircle size={16} /> {errorMsg}
              </p>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  );
}
