"use client";

import { company } from "@/lib/company";
import Link from "next/link";
import Script from "next/script";
import { Suspense, useState, FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import type { ContactFormDict } from "@/lib/content/types";

const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

const NL_DICT: ContactFormDict = {
  subjects: [
    "GAP-analyse",
    "DPO-ondersteuning",
    "ISO 27001-traject",
    "Tabletop exercise",
    "Andere vraag",
    "NIS2 Ready - Scan (€ 950)",
    "NIS2 Ready - Ready (€ 4.500)",
    "NIS2 Ready - Ready+ (€ 8.500)",
  ],
  packages: {
    scan: {
      subject: "NIS2 Ready - Scan (€ 950)",
      message: "Ik wil graag de NIS2 Ready - Scan (€ 950) bestellen.",
    },
    ready: {
      subject: "NIS2 Ready - Ready (€ 4.500)",
      message: "Ik wil graag starten met het NIS2 Ready - Ready-pakket (€ 4.500).",
    },
    readyPlus: {
      subject: "NIS2 Ready - Ready+ (€ 8.500)",
      message: "Ik wil graag het NIS2 Ready - Ready+-pakket (€ 8.500) bespreken.",
    },
  },
  requiredHint: "* = verplicht veld",
  labels: {
    name: "Naam",
    company: "Bedrijf",
    email: "E-mailadres",
    phone: "Telefoonnummer",
    subject: "Onderwerp",
    message: "Bericht",
  },
  validation: {
    name: "Vul je naam in.",
    email: "Vul een geldig e-mailadres in, bijvoorbeeld naam@bedrijf.be.",
    message: "Vul een bericht in.",
    privacy: "Je moet akkoord gaan met het privacybeleid om te kunnen versturen.",
  },
  privacy: {
    text: "Ik ga akkoord met het",
    linkLabel: "privacybeleid",
    href: "/privacybeleid",
  },
  submit: "Verstuur bericht",
  sending: "Versturen...",
  sentTitle: "Bericht verstuurd.",
  sentSub: "Je krijgt binnen de 24 uur een reactie.",
  error: `Er ging iets mis. Probeer opnieuw, of mail rechtstreeks naar ${company.contactEmail}.`,
};

// Zelfde eenvoudige check als aan de serverkant (app/api/contact/route.ts) —
// hier enkel voor directe feedback, de server blijft de bron van waarheid.
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Status = "idle" | "sending" | "sent" | "error";
type Errors = { naam?: string; email?: string; bericht?: string; privacy?: string };

// Shared underline treatment for text/email/tel/select fields — a ruled
// field instead of a boxed input, closer to a paper form than a default
// web-form control. Focus swaps to a thicker terracotta rule (not just a
// color change) so keyboard focus stays clearly visible without a boxy ring.
const fieldClass =
  "w-full appearance-none rounded-none border-x-0 border-t-0 border-b border-line bg-transparent px-0 py-2 text-sm text-ink " +
  "transition-all focus:border-b-2 focus:border-terracotta focus:!outline-none focus:ring-0";

// Maps the ?pakket= query value used by the /nis2-ready CTA buttons to a
// key in ContactFormDict["packages"].
const PAKKET_KEYS: Record<string, keyof NonNullable<ContactFormDict["packages"]>> = {
  scan: "scan",
  ready: "ready",
  "ready-plus": "readyPlus",
};

export default function ContactForm(props: { dict?: ContactFormDict }) {
  return (
    <Suspense fallback={null}>
      <ContactFormInner {...props} />
    </Suspense>
  );
}

function ContactFormInner({ dict = NL_DICT }: { dict?: ContactFormDict }) {
  const searchParams = useSearchParams();
  const pakketKey = PAKKET_KEYS[searchParams.get("pakket") ?? ""];
  const prefill = pakketKey ? dict.packages?.[pakketKey] : undefined;

  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});

  // Native browservalidatie (type="email"/required) toont een eigen,
  // Engelstalige, ongestileerde melding vóór onze JS de kans krijgt —
  // daarom noValidate op de form en de volledige controle hieronder.
  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    const naam = String(data.naam || "").trim();
    const email = String(data.email || "").trim();
    const bericht = String(data.bericht || "").trim();
    const akkoordPrivacy = data.akkoordPrivacy === "on";

    const nextErrors: Errors = {};
    if (!naam) nextErrors.naam = dict.validation.name;
    if (!EMAIL_RE.test(email)) nextErrors.email = dict.validation.email;
    if (!bericht) nextErrors.bericht = dict.validation.message;
    if (!akkoordPrivacy) nextErrors.privacy = dict.validation.privacy;

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }
    setErrors({});
    setStatus("sending");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Verzenden mislukt");
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  function clearError(field: keyof Errors) {
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }));
  }

  if (status === "sent") {
    return (
      <div className="border-l-2 border-status-conform bg-[#FBF9F4] py-6 pl-5 pr-4">
        <p className="font-serif text-xl font-semibold text-ink">{dict.sentTitle}</p>
        <p className="mt-2 text-sm text-ink/70">{dict.sentSub}</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-7">
      <p className="text-xs text-muted">{dict.requiredHint}</p>
      <div className="grid gap-7 sm:grid-cols-2">
        <Field
          label={dict.labels.name}
          name="naam"
          required
          error={errors.naam}
          onChange={() => clearError("naam")}
        />
        <Field label={dict.labels.company} name="bedrijf" />
      </div>
      <div className="grid gap-7 sm:grid-cols-2">
        <Field
          label={dict.labels.email}
          name="email"
          type="email"
          required
          error={errors.email}
          onChange={() => clearError("email")}
        />
        <Field label={dict.labels.phone} name="telefoon" type="tel" />
      </div>

      <div>
        <label className="block text-xs text-muted" htmlFor="onderwerp">
          {dict.labels.subject}
        </label>
        <div className="relative">
          <select
            id="onderwerp"
            name="onderwerp"
            defaultValue={prefill?.subject}
            className={`${fieldClass} appearance-none pr-6`}
          >
            {dict.subjects.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
          <svg
            className="pointer-events-none absolute right-0 top-1/2 h-2.5 w-2.5 -translate-y-1/2 text-ink/50"
            viewBox="0 0 10 6"
            fill="none"
            aria-hidden="true"
          >
            <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>

      <div>
        <label className="block text-xs text-muted" htmlFor="bericht">
          {dict.labels.message} {"*"}
        </label>
        <textarea
          id="bericht"
          name="bericht"
          rows={5}
          defaultValue={prefill?.message}
          onChange={() => clearError("bericht")}
          aria-required="true"
          aria-invalid={!!errors.bericht}
          aria-describedby={errors.bericht ? "bericht-error" : undefined}
          className="w-full appearance-none resize-none border-x-0 border-t-0 border-b border-line bg-transparent py-2 text-sm leading-7 text-ink transition-all focus:border-b-2 focus:border-terracotta focus:!outline-none"
          style={{
            backgroundImage:
              "repeating-linear-gradient(to bottom, transparent, transparent calc(1.75rem - 1px), #DCD3BF calc(1.75rem - 1px), #DCD3BF 1.75rem)",
            backgroundPositionY: "0.6rem",
          }}
        />
        {errors.bericht && (
          <p id="bericht-error" className="mt-1.5 text-xs text-status-kritiek">
            {errors.bericht}
          </p>
        )}
      </div>

      {/* Honeypot: invisible to people, but scripted spam bots that
          auto-fill every field will fill this one too. Kept out of the
          tab order and off-screen rather than display:none, since some
          bots skip fields that are display:none. */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute left-[-9999px] top-auto h-0 w-0 overflow-hidden"
      />

      <div>
        <label className="flex items-start gap-2.5 text-sm text-ink/80">
          <input
            type="checkbox"
            name="akkoordPrivacy"
            required
            onChange={() => clearError("privacy")}
            aria-invalid={!!errors.privacy}
            aria-describedby={errors.privacy ? "privacy-error" : undefined}
            className="mt-0.5 h-4 w-4 shrink-0 border-line text-terracotta focus:outline-none focus:ring-1 focus:ring-terracotta"
          />
          <span>
            {dict.privacy.text}{" "}
            <Link href={dict.privacy.href} target="_blank" className="text-terracotta hover:underline">
              {dict.privacy.linkLabel}
            </Link>
            . *
          </span>
        </label>
        {errors.privacy && (
          <p id="privacy-error" className="mt-1.5 text-xs text-status-kritiek">
            {errors.privacy}
          </p>
        )}
      </div>

      {TURNSTILE_SITE_KEY && (
        <>
          <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" strategy="afterInteractive" async defer />
          <div className="cf-turnstile" data-sitekey={TURNSTILE_SITE_KEY} />
        </>
      )}

      {status === "error" && (
        <p className="text-sm text-status-kritiek">{dict.error}</p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="inline-flex items-center justify-center bg-terracotta-deep px-6 py-3 text-sm font-medium text-paper transition-colors hover:bg-terracotta-darker disabled:opacity-60"
      >
        {status === "sending" ? dict.sending : dict.submit}
      </button>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required = false,
  error,
  onChange,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  error?: string;
  onChange?: () => void;
}) {
  return (
    <div>
      <label className="block text-xs text-muted" htmlFor={name}>
        {label} {required && "*"}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        onChange={onChange}
        aria-required={required || undefined}
        aria-invalid={!!error}
        aria-describedby={error ? `${name}-error` : undefined}
        className={`${fieldClass} ${error ? "border-status-kritiek" : ""}`}
      />
      {error && (
        <p id={`${name}-error`} className="mt-1.5 text-xs text-status-kritiek">
          {error}
        </p>
      )}
    </div>
  );
}
