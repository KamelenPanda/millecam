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
    canonical: "/fr/nis2-ready",
    languages: {
      nl: "/nis2-ready",
      en: "/en/nis2-ready",
      fr: "/fr/nis2-ready",
      "x-default": "/nis2-ready",
    },
  },
  title: "Pack NIS2 Ready | Prix fixe, prêt pour avril 2027 | Millecam",
  description:
    "Trois forfaits à prix fixe pour être prêt pour l'échéance CyFun du 18 avril 2027 : Scan, Ready et Ready+. Pas de facturation à l'heure.",
};

const VOORWIE = [
  {
    titel: "Pas encore commencé",
    tekst: "Vous savez que NIS2 vous concerne, mais rien de concret n'a encore démarré vers l'échéance.",
  },
  {
    titel: "Pas envie d'heures de consultance facturées séparément",
    tekst: "Vous voulez savoir à l'avance ce que cela coûte et ce que vous obtenez, pas une facture après coup.",
  },
  {
    titel: "Devoir démontrer, pas seulement mettre en œuvre",
    tekst: "Les mesures techniques seules ne suffisent pas : il faut aussi une politique, un plan d'action et des preuves.",
  },
];

const PAKKETTEN = [
  {
    naam: "Scan",
    prijs: "950 €",
    voor: "Une première réponse claire",
    items: [
      "Votre organisation relève-t-elle de NIS2, et en tant qu'entité essentielle ou importante ?",
      "Quel niveau CyFun vous concerne ?",
      "Un rapport d'écart d'une page avec vos principales lacunes",
    ],
    cta: "Commander le Scan",
    pakket: "scan",
    accent: "border-terracotta",
    featured: false,
  },
  {
    naam: "Ready",
    prijs: "4 500 €",
    voor: "Le trajet complet vers la conformité démontrable",
    items: [
      "Tout ce qui est inclus dans le Scan",
      "Auto-évaluation CyFun complète",
      "Un ensemble de politiques sur mesure (environ 12 documents)",
      "Un plan d'action concret et priorisé",
    ],
    cta: "Démarrer avec Ready",
    pakket: "ready",
    accent: "border-ink",
    featured: true,
  },
  {
    naam: "Ready+",
    prijs: "8 500 €",
    voor: "Accompagnement jusqu'à la vérification inclus",
    items: [
      "Tout ce qui est inclus dans Ready",
      "Accompagnement jusqu'à la vérification par un Trusted NIS Provider",
      "3 mois de support après livraison",
    ],
    cta: "Discuter de Ready+",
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
              <span className="text-terracotta">NIS2 Ready</span> : prêt pour le 18 avril 2027, à prix fixe
            </h1>
            <p className="mt-4 max-w-xl text-ink/70">
              Les entités NIS2 belges doivent avoir mis en œuvre leurs mesures de cybersécurité selon
              CyberFundamentals (CyFun®) au plus tard le 18 avril 2027. Les organisations ayant choisi le
              niveau Basic ou Important doivent en plus faire vérifier cette auto-évaluation par un
              Trusted NIS Provider et la faire approuver par le CCB. Trois forfaits, prix fixe, pas de
              facturation à l'heure.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="/fr/contact?pakket=scan" variant="primary">Commander le Scan</Button>
              <Button href="/fr/verification-nis2" variant="secondary">Pas sûr que cela vous concerne ?</Button>
            </div>
          </div>
          <IllustrationClock className="hidden h-28 w-28 shrink-0 md:block" />
        </div>
      </Section>

      <Section className="bg-white pt-10">
        <h2 className="font-serif text-3xl font-semibold text-ink">Pour qui est-ce pertinent ?</h2>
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
          Vous n'êtes pas sûr que cela concerne votre organisation ?{" "}
          <Link href="/fr/verification-nis2" className="text-terracotta hover:underline">
            Faites la courte vérification NIS2
          </Link>
          .
        </p>
      </Section>

      <Section>
        <h2 className="font-serif text-3xl font-semibold text-ink">Les forfaits</h2>
        <p className="mt-4 max-w-2xl text-ink/70">
          Commencez par le Scan. Si vous décidez dans les 30 jours de passer à Ready ou Ready+, le coût du
          Scan en est déduit.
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
              <p className="mt-1 text-xs text-muted">hors TVA</p>
              <p className="mt-3 text-sm font-medium text-terracotta">{p.voor}</p>
              <ul className="mt-5 flex-1 space-y-3">
                {p.items.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-ink/70">
                    <PillarGlyph className="mt-1 h-4 w-3 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Button href={`/fr/contact?pakket=${p.pakket}`} variant={p.featured ? "primary" : "secondary"} className="mt-6 w-full justify-center">
                {p.cta}
              </Button>
            </div>
          ))}
        </div>
        <p className="mt-6 text-xs text-ink/50">
          Prix indicatifs, hors TVA éventuellement applicable. Le périmètre est défini au préalable dans
          une offre sur mesure.
        </p>
      </Section>

      <Section dark>
        <div className="grid gap-10 md:grid-cols-2 md:items-center">
          <div>
            <h2 className="max-w-2xl font-serif text-3xl font-semibold">Pourquoi commencer maintenant</h2>
            <p className="mt-4 max-w-xl text-paper/80">
              Le 18 avril 2027 est plus proche qu'il n'y paraît. Une mise en œuvre CyFun, les documents de
              politique qui l'accompagnent et, si nécessaire, la vérification par un Trusted NIS Provider
              demandent du temps. Commencer plus tard laisse moins de marge pour résoudre sereinement les
              constats avant l'échéance.
            </p>
          </div>
          <div>
            <h2 className="max-w-2xl font-serif text-3xl font-semibold">Pourquoi Millecam</h2>
            <p className="mt-4 max-w-xl text-paper/80">
              Un seul point de contact fixe, pas une équipe qui change. Contact direct avec la personne qui
              exécute le travail : pas de consultant junior, pas de chaîne d'escalade.{" "}
              <Link href="/fr/a-propos#credentials" className="text-terracotta-light hover:underline">
                En savoir plus sur Robin
              </Link>
              .
            </p>
          </div>
        </div>
      </Section>

      <Section className="bg-white">
        <Reveal className="mx-auto max-w-md text-center">
          <PillarGlyph className="mx-auto h-6 w-5" />
          <h2 className="mt-6 font-serif text-2xl font-semibold text-ink">Prêt à démarrer ?</h2>
          <p className="mt-3 text-sm text-ink/70">
            Un entretien de trente minutes, sans engagement, suffit pour déterminer quel forfait convient.
          </p>
          <Button href="/fr/contact?pakket=scan" variant="primary" className="mx-auto mt-6 w-fit">
            Commander le Scan
          </Button>
        </Reveal>
      </Section>
    </>
  );
}
