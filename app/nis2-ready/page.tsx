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
    canonical: "/nis2-ready",
    languages: {
      nl: "/nis2-ready",
      en: "/en/nis2-ready",
      fr: "/fr/nis2-ready",
      "x-default": "/nis2-ready",
    },
  },
  title: "NIS2 Ready-pakket | Vaste prijs, klaar tegen april 2027 | Millecam",
  description:
    "Drie vaste-prijspakketten om klaar te zijn voor de CyFun-deadline van 18 april 2027: Scan, Ready en Ready+. Geen uurtje-factuurtje.",
};

const VOORWIE = [
  {
    titel: "Nog niet begonnen",
    tekst: "U weet dat NIS2 u raakt, maar er is nog niets concreet opgestart richting de deadline.",
  },
  {
    titel: "Geen zin in losse consultancy-uren",
    tekst: "U wil op voorhand weten wat het kost en wat u krijgt, niet achteraf een factuur per uur.",
  },
  {
    titel: "Moet kunnen aantonen, niet enkel uitvoeren",
    tekst: "Technische maatregelen alleen volstaan niet: u heeft ook beleid, een actieplan en bewijsvoering nodig.",
  },
];

const PAKKETTEN = [
  {
    naam: "Scan",
    prijs: "€ 950",
    voor: "Een eerste duidelijk antwoord",
    items: [
      "Valt uw organisatie onder NIS2, en als essentiële of belangrijke entiteit?",
      "Welk CyFun-niveau is op u van toepassing?",
      "Een gap-rapport van 1 pagina met uw grootste tekorten",
    ],
    cta: "Bestel de Scan",
    pakket: "scan",
    accent: "border-terracotta",
    featured: false,
  },
  {
    naam: "Ready",
    prijs: "€ 4.500",
    voor: "Het volledige traject naar aantoonbaarheid",
    items: [
      "Alles uit de Scan",
      "Volledige CyFun self-assessment",
      "Een beleidsset op maat (ongeveer 12 documenten)",
      "Een concreet, geprioriteerd actieplan",
    ],
    cta: "Start met Ready",
    pakket: "ready",
    accent: "border-ink",
    featured: true,
  },
  {
    naam: "Ready+",
    prijs: "€ 8.500",
    voor: "Inclusief begeleiding tot verificatie",
    items: [
      "Alles uit Ready",
      "Begeleiding tot de verificatie door een Trusted NIS Provider",
      "3 maanden support na oplevering",
    ],
    cta: "Bespreek Ready+",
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
              <span className="text-terracotta">NIS2 Ready</span>: klaar tegen 18 april 2027, aan een vaste
              prijs
            </h1>
            <p className="mt-4 max-w-xl text-ink/70">
              Belgische NIS2-entiteiten moeten uiterlijk op 18 april 2027 hun cybersecuritymaatregelen
              volgens CyberFundamentals (CyFun®) geïmplementeerd hebben. Wie koos voor niveau Basic of
              Important moet die self-assessment bovendien laten verifiëren door een Trusted NIS Provider
              en laten goedkeuren door het CCB. Drie pakketten, vaste prijs, geen uurtje-factuurtje.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="/contact?pakket=scan" variant="primary">Bestel de Scan</Button>
              <Button href="/nis2-check" variant="secondary">Niet zeker of dit u raakt?</Button>
            </div>
          </div>
          <IllustrationClock className="hidden h-28 w-28 shrink-0 md:block" />
        </div>
      </Section>

      <Section className="bg-white pt-10">
        <h2 className="font-serif text-3xl font-semibold text-ink">Voor wie is dit relevant?</h2>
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
          Niet zeker of dit jouw organisatie raakt?{" "}
          <Link href="/nis2-check" className="text-terracotta hover:underline">
            Doe de korte NIS2-check
          </Link>
          .
        </p>
      </Section>

      <Section>
        <h2 className="font-serif text-3xl font-semibold text-ink">De pakketten</h2>
        <p className="mt-4 max-w-2xl text-ink/70">
          Begin met de Scan. Beslist u binnen 30 dagen om door te gaan naar Ready of Ready+, dan trekken we
          de kost van de Scan daarvan af.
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
              <p className="mt-1 text-xs text-muted">excl. btw</p>
              <p className="mt-3 text-sm font-medium text-terracotta">{p.voor}</p>
              <ul className="mt-5 flex-1 space-y-3">
                {p.items.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-ink/70">
                    <PillarGlyph className="mt-1 h-4 w-3 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Button href={`/contact?pakket=${p.pakket}`} variant={p.featured ? "primary" : "secondary"} className="mt-6 w-full justify-center">
                {p.cta}
              </Button>
            </div>
          ))}
        </div>
        <p className="mt-6 text-xs text-ink/50">
          Indicatieve prijzen, exclusief eventueel toepasselijke btw. Scope wordt vooraf bepaald in een
          offerte op maat.
        </p>
      </Section>

      <Section dark>
        <div className="grid gap-10 md:grid-cols-2 md:items-center">
          <div>
            <h2 className="max-w-2xl font-serif text-3xl font-semibold">Waarom nu beginnen</h2>
            <p className="mt-4 max-w-xl text-paper/80">
              18 april 2027 ligt dichterbij dan het lijkt. Een CyFun-implementatie, de bijhorende
              beleidsdocumenten en, waar nodig, de verificatie door een Trusted NIS Provider vragen tijd.
              Wie later start, heeft minder ruimte om bevindingen rustig op te lossen voor de deadline.
            </p>
          </div>
          <div>
            <h2 className="max-w-2xl font-serif text-3xl font-semibold">Waarom Millecam</h2>
            <p className="mt-4 max-w-xl text-paper/80">
              Eén vast aanspreekpunt, geen wisselend team. Rechtstreeks contact met wie het werk uitvoert:
              geen junior-consultant, geen escalatieketen.{" "}
              <Link href="/over#credentials" className="text-terracotta-light hover:underline">
                Meer over Robin
              </Link>
              .
            </p>
          </div>
        </div>
      </Section>

      <Section className="bg-white">
        <Reveal className="mx-auto max-w-md text-center">
          <PillarGlyph className="mx-auto h-6 w-5" />
          <h2 className="mt-6 font-serif text-2xl font-semibold text-ink">Klaar om te starten?</h2>
          <p className="mt-3 text-sm text-ink/70">
            Een vrijblijvend gesprek van dertig minuten is genoeg om te bepalen welk pakket past.
          </p>
          <Button href="/contact?pakket=scan" variant="primary" className="mx-auto mt-6 w-fit">
            Bestel de Scan
          </Button>
        </Reveal>
      </Section>
    </>
  );
}
