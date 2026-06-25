"use client";

import { useEffect, useState } from "react";
import { Lock, Save, CheckCircle2, AlertCircle } from "lucide-react";

export default function AdminPage() {
  const [token, setToken] = useState("");
  const [unlocked, setUnlocked] = useState(false);
  const [json, setJson] = useState("");
  const [status, setStatus] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [kvConfigured, setKvConfigured] = useState(true);

  useEffect(() => {
    const saved = typeof window !== "undefined" ? window.localStorage.getItem("admin-token") : null;
    if (saved) {
      setToken(saved);
      setUnlocked(true);
    }
  }, []);

  useEffect(() => {
    if (!unlocked) return;
    fetch("/api/content")
      .then((r) => r.json())
      .then((data) => {
        setJson(JSON.stringify(data.projects, null, 2));
        setKvConfigured(Boolean(data.kvConfigured));
      });
  }, [unlocked]);

  function unlock() {
    window.localStorage.setItem("admin-token", token);
    setUnlocked(true);
  }

  async function save() {
    setStatus("saving");
    setErrorMsg("");
    let parsed: unknown;
    try {
      parsed = JSON.parse(json);
    } catch {
      setStatus("error");
      setErrorMsg("That's not valid JSON — check for a stray comma or bracket.");
      return;
    }

    try {
      const res = await fetch("/api/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json", "x-admin-token": token },
        body: JSON.stringify({ projects: parsed }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Save failed.");
      setStatus("saved");
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Save failed.");
    }
  }

  if (!unlocked) {
    return (
      <main className="min-h-screen bg-ink flex items-center justify-center px-6">
        <div className="w-full max-w-sm border hairline rounded-sm p-8 bg-ink-raised">
          <div className="flex items-center gap-2 mb-6">
            <Lock size={16} className="text-brass" />
            <p className="font-mono text-xs uppercase tracking-widest2 text-parchment-dim">Admin</p>
          </div>
          <input
            type="password"
            value={token}
            onChange={(e) => setToken(e.target.value)}
            placeholder="Admin token"
            className="w-full bg-ink border hairline rounded-sm px-4 py-3 font-sans text-sm text-parchment focus:border-brass outline-none"
          />
          <button onClick={unlock} className="btn-primary justify-center w-full mt-4">
            Unlock
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-ink px-6 py-12">
      <div className="max-w-3xl mx-auto">
        <p className="eyebrow mb-2">Admin</p>
        <h1 className="font-display text-2xl text-parchment mb-6">Edit projects</h1>

        {!kvConfigured && (
          <p className="flex items-center gap-2 font-sans text-sm text-wine mb-4">
            <AlertCircle size={16} />
            Upstash KV isn&apos;t configured — saving won&apos;t persist yet. See README.md.
          </p>
        )}

        <textarea
          value={json}
          onChange={(e) => setJson(e.target.value)}
          rows={24}
          className="w-full bg-ink-raised border hairline rounded-sm px-4 py-3 font-mono text-xs text-parchment focus:border-brass outline-none"
        />

        <div className="flex items-center gap-4 mt-4">
          <button onClick={save} disabled={status === "saving"} className="btn-primary">
            <Save size={15} />
            {status === "saving" ? "Saving…" : "Save changes"}
          </button>
          {status === "saved" && (
            <p className="flex items-center gap-2 font-sans text-sm text-brass">
              <CheckCircle2 size={16} /> Saved — live immediately, no redeploy needed.
            </p>
          )}
          {status === "error" && (
            <p className="flex items-center gap-2 font-sans text-sm text-wine">
              <AlertCircle size={16} /> {errorMsg}
            </p>
          )}
        </div>
      </div>
    </main>
  );
}
