import { company } from "@/lib/company";
import type { Metadata } from "next";
import Image from "next/image";
import Section from "@/components/Section";
import Button from "@/components/Button";
import PillarGlyph from "@/components/PillarGlyph";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  alternates: {
    canonical: "/over",
    languages: {
      nl: "/over",
      en: "/en/about",
      fr: "/fr/a-propos",
      "x-default": "/over",
    },
  },
  title: "Over | Millecam",
  description: "Millecam is het onafhankelijke GRC-adviesbureau van Robin Millecam.",
};

export default function OverPage() {
  return (
    <Section className="pb-24 pt-16">
      <div className="grid gap-10 md:grid-cols-[1.3fr_0.9fr] md:items-start md:gap-14">
        <div className="order-2 md:order-1">
          <h1 className="max-w-2xl font-serif text-4xl font-bold text-ink">Over Millecam</h1>

          <Reveal className="mt-8 max-w-2xl space-y-6 text-ink/80">
            <p>
              Millecam is een onafhankelijk GRC-advieskantoor, geleid door Robin Millecam. Je hebt één vast
              aanspreekpunt, geen wisselend team. Zo haal je compliance-expertise in huis zonder er een
              interne functie voor te creëren.
            </p>
            <p>
              Robin heeft praktijkervaring met NIS2-scoping, CyFun-gapanalyses, ISO 27001-documentatie en
              GDPR-vraagstukken bij KMO&apos;s. Dat ging onder meer om bedrijven in SaaS en tech, productie,
              logistiek, professionele dienstverlening, accountancy, voeding en reclame.
            </p>
            <div>
              <PillarGlyph className="h-5 w-4" />
              <p className="mt-3 font-serif text-xl italic text-terracotta">
                Compliance is geen doel op zich. Het is een manier om aan te tonen dat je in controle bent:
                tegenover een toezichthouder, een klant of jezelf.
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal className="order-1 mx-auto w-full max-w-xs md:order-2 md:max-w-none">
          <div className="bg-white p-3 shadow-[0_28px_70px_rgba(33,29,24,0.14)]">
            <Image
              src="/images/robin.jpg"
              alt="Robin Millecam"
              width={900}
              height={1125}
              className="w-full"
              sizes="(min-width: 768px) 30vw, 320px"
            />
          </div>
        </Reveal>
      </div>

      <Reveal className="mt-14 max-w-2xl">
        <h2 id="credentials" className="font-serif text-lg font-semibold text-ink">Credentials</h2>

        <div className="mt-4 border-l-2 border-terracotta bg-[#FBF9F4] py-5 pl-5 pr-4 shadow-[0_14px_34px_rgba(33,29,24,0.09)]">
          <div className="flex items-baseline justify-between gap-4">
            <p className="font-serif text-lg font-semibold text-ink">
              Erkend Data Protection Officer
            </p>
            <p className="whitespace-nowrap text-xs text-muted">Sinds februari 2025</p>
          </div>
          <p className="mt-1 text-sm text-ink/70">
            Data Protection Institute (DPI): het certificaat is drie jaar geldig en wordt daarna hernieuwd.
          </p>
        </div>

        <div className="mt-4 border-l-2 border-terracotta bg-[#FBF9F4] py-5 pl-5 pr-4 shadow-[0_14px_34px_rgba(33,29,24,0.09)]">
          <p className="font-serif text-lg font-semibold text-ink">Kaderexpertise</p>
          <p className="mt-1 text-sm text-ink/70">
            NIS2, ISO/IEC 27001:2022, CyberFundamentals (CyFun) en GDPR/AVG: praktijkervaring opgebouwd bij
            KMO&apos;s.
          </p>
        </div>

        <div className="mt-4 border-l-2 border-terracotta bg-[#FBF9F4] py-5 pl-5 pr-4 shadow-[0_14px_34px_rgba(33,29,24,0.09)]">
          <p className="font-serif text-lg font-semibold text-ink">Vertrouwelijkheid &amp; gegevensverwerking</p>
          <p className="mt-1 text-sm text-ink/70">
            Zakelijke communicatie en documenten lopen via een professionele Microsoft 365-omgeving.
            Waar AI-ondersteuning wordt ingezet, gebeurt dat met dataminimalisatie en passende contractuele
            en technische waarborgen. Details in het{" "}
            <a href="/privacybeleid" className="text-terracotta hover:underline">
              privacybeleid
            </a>
            .
          </p>
        </div>

        <div className="mt-4 border-l-2 border-terracotta bg-[#FBF9F4] py-5 pl-5 pr-4 shadow-[0_14px_34px_rgba(33,29,24,0.09)]">
          <p className="font-serif text-lg font-semibold text-ink">Onderneming</p>
          <p className="mt-1 text-sm text-ink/70">
            {company.legalName} · {company.street}, {company.postalCode} {company.city}, {company.country.nl}.{" "}
            <a
              href={company.registryUrl}
              target="_blank"
              rel="noreferrer"
              className="text-terracotta hover:underline"
            >
              KBO {company.vatDisplay}
            </a>
            .
          </p>
        </div>
      </Reveal>

      <Button href="/contact" variant="primary" className="mt-10">
        Robin rechtstreeks spreken? Plan een kennismaking.
      </Button>

      {/*
        Redactienotitie: bewust geen naam van de vorige werkgever vermeld — generiek
        gehouden uit professionele koerantie tijdens de overgang. Pas gerust aan.
      */}
    </Section>
  );
}
