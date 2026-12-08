import { company } from "@/lib/company";
import type { Metadata } from "next";
import Section from "@/components/Section";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  alternates: {
    canonical: "/contact",
    languages: {
      nl: "/contact",
      en: "/en/contact",
      fr: "/fr/contact",
      "x-default": "/contact",
    },
  },
  title: "Contact | Millecam",
  description: "Plan een vrijblijvend gesprek met Millecam.",
};

export default function ContactPage() {
  return (
    <Section className="pb-24 pt-16">
      <h1 className="max-w-2xl font-serif text-4xl font-bold text-ink">
        Klaar voor een vrijblijvend gesprek?
      </h1>
      <p className="mt-4 max-w-xl text-ink/70">
        Stuur een bericht of plan direct een moment in de agenda. Je krijgt binnen de 24 uur een reactie.
      </p>

      <div className="mt-12 grid gap-12 md:grid-cols-[1fr_320px]">
        <ContactForm />

        <div className="space-y-6 text-sm text-ink/70">
          <div>
            <p className="font-semibold text-ink">E-mail</p>
            <a href={`mailto:${company.contactEmail}`} className="hover:text-terracotta hover:underline">{company.contactEmail}</a>
          </div>
          <div>
            <p className="font-semibold text-ink">Adres</p>
            <p>{company.street}, {company.postalCode} {company.city}, {company.country.nl}</p>
          </div>
          <div>
            <p className="font-semibold text-ink">Telefoon</p>
            <a href={`tel:${company.phone}`} className="hover:text-terracotta hover:underline">{company.phoneDisplay.nl}</a>
          </div>
          <div>
            <p className="font-semibold text-ink">LinkedIn</p>
            <a href="https://www.linkedin.com/in/robin-millecam-909156b2/" target="_blank" rel="noreferrer" className="block hover:text-terracotta hover:underline">Robin Millecam</a>
            <a href="https://www.linkedin.com/company/108526083" target="_blank" rel="noreferrer" className="block hover:text-terracotta hover:underline">Millecam</a>
          </div>
          {/* Optioneel: agenda-link (bv. Calendly) hier toevoegen zodra beschikbaar */}
        </div>
      </div>
    </Section>
  );
}
