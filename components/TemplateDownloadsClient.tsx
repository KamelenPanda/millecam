"use client";

import { useState, FormEvent } from "react";
import { TEMPLATE_FILES, TEMPLATE_KEYS } from "@/lib/templateDownloads";

type Status = "locked" | "checking" | "unlocked" | "error";

const fieldClass =
  "w-full appearance-none rounded-none border-x-0 border-t-0 border-b border-line bg-transparent px-0 py-2 text-sm text-ink " +
  "transition-all focus:border-b-2 focus:border-terracotta focus:!outline-none focus:ring-0";

export default function TemplateDownloadsClient() {
  const [status, setStatus] = useState<Status>("locked");
  const [error, setError] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const code = new FormData(e.currentTarget).get("code");
    setStatus("checking");
    setError("");
    try {
      const res = await fetch("/api/templates/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => null);
        setError(data?.error || "Onjuiste code.");
        setStatus("error");
        return;
      }
      setStatus("unlocked");
    } catch {
      setError("Er ging iets mis. Probeer opnieuw.");
      setStatus("error");
    }
  }

  if (status !== "unlocked") {
    return (
      <form onSubmit={handleSubmit} className="max-w-sm space-y-5">
        <div>
          <label className="block text-xs text-muted" htmlFor="code">
            Toegangscode
          </label>
          <input
            id="code"
            name="code"
            type="text"
            autoComplete="off"
            required
            className={fieldClass}
          />
        </div>
        {status === "error" && <p className="text-sm text-status-kritiek">{error}</p>}
        <button
          type="submit"
          disabled={status === "checking"}
          className="inline-flex items-center justify-center bg-terracotta-deep px-6 py-3 text-sm font-medium text-paper transition-colors hover:bg-terracotta-darker disabled:opacity-60"
        >
          {status === "checking" ? "Bezig..." : "Ontgrendelen"}
        </button>
      </form>
    );
  }

  return (
    <ul className="divide-y divide-line border-t border-line">
      {TEMPLATE_KEYS.map((key) => {
        const entry = TEMPLATE_FILES[key];
        return (
          <li key={key} className="flex flex-wrap items-center justify-between gap-4 py-5">
            <div>
              <p className="font-serif text-lg font-semibold text-ink">{entry.label}</p>
              <p className="mt-1 text-sm text-ink/70">{entry.description}</p>
            </div>
            <a
              href={`/api/templates/download?file=${key}`}
              download
              className="inline-flex shrink-0 items-center justify-center bg-ink px-5 py-2.5 text-sm font-medium text-paper transition-colors hover:bg-ink/90"
            >
              Downloaden
            </a>
          </li>
        );
      })}
    </ul>
  );
}
