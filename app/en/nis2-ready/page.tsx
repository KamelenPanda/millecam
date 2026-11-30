import { Fragment } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Section from "@/components/Section";
import Button from "@/components/Button";
import PillarGlyph from "@/components/PillarGlyph";
import IllustrationClock from "@/components/illustrations/IllustrationClock";
import Reveal from "@/components/Reveal";
import RevealGroup from "@/components/RevealGroup";

export const metadata: Metadata = {
  alternates: {
    canonical: "/en/nis2-ready",
    languages: {
      nl: "/nis2-ready",
      en: "/en/nis2-ready",
      fr: "/fr/nis2-ready",
      "x-default": "/nis2-ready",
    },
  },
  title: "NIS2 Ready package | Fixed price, ready by April 2027 | Millecam",
  description:
    "Three fixed-price packages to be ready for the CyFun deadline of 18 April 2027: Scan, Ready and Ready+. No billable hours.",
};

const VOORWIE = [
  {
    titel: "Haven't started yet",
    tekst: "You know NIS2 applies to you, but nothing concrete has started yet toward the deadline.",
  },
  {
    titel: "No appetite for billable consultancy hours",
    tekst: "You want to know upfront what it costs and what you get, not an hourly invoice afterwards.",
  },
  {
    titel: "Need to demonstrate, not just implement",
    tekst: "Technical measures alone aren't enough: you also need policy, an action plan and evidence.",
  },
];

const PAKKETTEN = [
  {
    naam: "Scan",
    prijs: "€ 950",
    voor: "A first clear answer",
    items: [
      "Does your organisation fall under NIS2, and as an essential or important entity?",
      "Which CyFun level applies to you?",
      "A 1-page gap report with your biggest shortfalls",
    ],
    cta: "Order the Scan",
    pakket: "scan",
    accent: "border-terracotta",
    featured: false,
  },
  {
    naam: "Ready",
    prijs: "€ 4,500",
    voor: "The full track toward demonstrable compliance",
    items: [
      "Everything from the Scan",
      "Full CyFun self-assessment",
      "A tailored policy set (around 12 documents)",
      "A concrete, prioritised action plan",
    ],
    cta: "Start with Ready",
    pakket: "ready",
    accent: "border-ink",
    featured: true,
  },
  {
    naam: "Ready+",
    prijs: "€ 8,500",
    voor: "Including guidance through verification",
    items: [
      "Everything from Ready",
      "Guidance through verification by a Trusted NIS Provider",
      "3 months of support after delivery",
    ],
    cta: "Discuss Ready+",
    pakket: "ready-plus",
    accent: "border-terracotta-light/60",
    featured: false,
  },
];

export default function Nis2ReadyPage() {
  return (
    <>
      <Section className="pb-10 pt-16">
        <div className="grid items-center gap-10 md:grid-cols-[1fr_auto] md:gap-14">
          <div>
            <PillarGlyph className="mb-4 h-6 w-5" />
            <h1 className="max-w-2xl font-serif text-4xl font-bold text-ink">
              <span className="text-terracotta">NIS2 Ready</span>: ready by 18 April 2027, at a fixed price
            </h1>
            <p className="mt-4 max-w-xl text-ink/70">
              Belgian NIS2 entities must have implemented their cybersecurity measures under
              CyberFundamentals (CyFun®) by 18 April 2027 at the latest. Organisations that chose the
              Basic or Important level must also have that self-assessment verified by a Trusted NIS
              Provider and approved by the CCB. Three packages, fixed price, no billable hours.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="/en/contact?pakket=scan" variant="primary">Order the Scan</Button>
              <Button href="/en/nis2-check" variant="secondary">Not sure this applies to you?</Button>
            </div>
          </div>
          <IllustrationClock className="hidden h-28 w-28 shrink-0 md:block" />
        </div>
      </Section>

      <Section className="bg-white pt-10">
        <h2 className="font-serif text-3xl font-semibold text-ink">Who this is for</h2>
        <RevealGroup
          className="mt-10 grid gap-8 md:grid-cols-3 md:divide-x-2 md:divide-terracotta-light"
          itemClassName="md:pl-8 md:first:pl-0"
          items={VOORWIE.map((v) => (
            <Fragment key={v.titel}>
              <h3 className="font-serif text-lg font-semibold text-ink">{v.titel}</h3>
              <p className="mt-3 text-sm text-ink/70">{v.tekst}</p>
            </Fragment>
          ))}
        />
        <p className="mt-8 text-sm text-ink/70">
          Not sure this affects your organisation?{" "}
          <Link href="/en/nis2-check" className="text-terracotta hover:underline">
            Take the short NIS2 check
          </Link>
          .
        </p>
      </Section>

      <Section>
        <h2 className="font-serif text-3xl font-semibold text-ink">The packages</h2>
        <p className="mt-4 max-w-2xl text-ink/70">
          Start with the Scan. If you decide within 30 days to move on to Ready or Ready+, the cost of the
          Scan is deducted from it.
        </p>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {PAKKETTEN.map((p) => (
            <div
              key={p.naam}
              className={`flex flex-col border-t-4 ${p.accent} bg-[#FBF9F4] p-6 shadow-[0_14px_34px_rgba(33,29,24,0.09)] ${
                p.featured ? "md:-mt-4 md:mb-4 md:shadow-[0_20px_50px_rgba(33,29,24,0.14)]" : ""
              }`}
            >
              <h3 className="font-serif text-xl font-semibold text-ink">{p.naam}</h3>
              <p className="mt-1 text-3xl font-bold text-ink">{p.prijs}</p>
              <p className="mt-1 text-xs text-muted">excl. VAT</p>
              <p className="mt-3 text-sm font-medium text-terracotta">{p.voor}</p>
              <ul className="mt-5 flex-1 space-y-3">
                {p.items.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-ink/70">
                    <PillarGlyph className="mt-1 h-4 w-3 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Button href={`/en/contact?pakket=${p.pakket}`} variant={p.featured ? "primary" : "secondary"} className="mt-6 w-full justify-center">
                {p.cta}
              </Button>
            </div>
          ))}
        </div>
        <p className="mt-6 text-xs text-ink/50">
          Indicative prices, excluding any applicable VAT. Scope is defined upfront in a tailored quote.
        </p>
      </Section>

      <Section dark>
        <div className="grid gap-10 md:grid-cols-2 md:items-center">
          <div>
            <h2 className="max-w-2xl font-serif text-3xl font-semibold">Why start now</h2>
            <p className="mt-4 max-w-xl text-paper/80">
              18 April 2027 is closer than it looks. A CyFun implementation, the accompanying policy
              documents and, where needed, verification by a Trusted NIS Provider all take time. Starting
              later leaves less room to resolve findings calmly before the deadline.
            </p>
          </div>
          <div>
            <h2 className="max-w-2xl font-serif text-3xl font-semibold">Why Millecam</h2>
            <p className="mt-4 max-w-xl text-paper/80">
              One fixed point of contact, not a rotating team. Direct contact with whoever does the work:
              no junior consultant, no escalation chain.{" "}
              <Link href="/en/about#credentials" className="text-terracotta-light hover:underline">
                More about Robin
              </Link>
              .
            </p>
          </div>
        </div>
      </Section>

      <Section className="bg-white">
        <Reveal className="mx-auto max-w-md text-center">
          <PillarGlyph className="mx-auto h-6 w-5" />
          <h2 className="mt-6 font-serif text-2xl font-semibold text-ink">Ready to start?</h2>
          <p className="mt-3 text-sm text-ink/70">
            A no-obligation thirty-minute call is enough to determine which package fits.
          </p>
          <Button href="/en/contact?pakket=scan" variant="primary" className="mx-auto mt-6 w-fit">
            Order the Scan
          </Button>
        </Reveal>
      </Section>
    </>
  );
}
