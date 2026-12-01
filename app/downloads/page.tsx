import type { Metadata } from "next";
import Section from "@/components/Section";
import PillarGlyph from "@/components/PillarGlyph";
import TemplateDownloadsClient from "@/components/TemplateDownloadsClient";

export const metadata: Metadata = {
  title: "Downloads | Millecam",
  description: "Toegang tot NIS2 Ready-templates met toegangscode.",
  robots: { index: false, follow: false },
};

export default function DownloadsPage() {
  return (
    <Section className="pb-24 pt-16">
      <PillarGlyph className="mb-4 h-6 w-5" />
      <h1 className="max-w-xl font-serif text-4xl font-bold text-ink">NIS2 Ready-templates</h1>
      <p className="mt-4 max-w-xl text-ink/70">
        Vul de toegangscode in die je van Millecam kreeg om de templates te downloaden.
      </p>
      <div className="mt-10">
        <TemplateDownloadsClient />
      </div>
    </Section>
  );
}
