import { company } from "@/lib/company";
import type {
  NavDict,
  FooterDict,
  CookieBannerDict,
  ContactFormDict,
  Nis2CheckerDict,
  SelfAssessmentDict,
  FrameworkCheckerDict,
} from "./types";

export const nav: NavDict = {
  links: [
    { href: "/en/services", label: "Services" },
    { href: "/en/approach", label: "Approach" },
    { href: "/en/nis2-check", label: "NIS2 check" },
    { href: "/en/faq", label: "FAQ" },
    { href: "/en/about", label: "About" },
    { href: "/en/contact", label: "Contact" },
  ],
  frameworksHeading: "Frameworks",
  frameworks: ["NIS2", "ISO 27001", "CyFun", "GDPR"],
  servicesHeading: "Services",
  services: ["NIS2 Ready package", "GAP analysis", "Implementation track", "DPO-as-a-Service", "Tabletop exercises", "Fractional GRC"],
  cta: "Book a call",
  homeAriaLabel: "Millecam homepage",
  menuOpen: "Open menu",
  menuClose: "Close menu",
};

export const footer: FooterDict = {
  servicesHeading: "Services",
  frameworks: ["NIS2", "ISO 27001", "CyFun", "GDPR"],
  faqLink: "Frequently asked questions",
  nis2CheckLink: "NIS2 check",
  contactHeading: "Contact",
  linkedinPerson: "LinkedIn: Robin Millecam",
  linkedinCompany: "LinkedIn: Millecam",
  privacy: "Privacy Policy",
  cookies: "Cookie Policy",
  terms: "Terms & Conditions",
  vatLabel: "VAT",
};

export const cookieBanner: CookieBannerDict = {
  title: "This site keeps it simple",
  body: "Millecam doesn't use tracking cookies. For anonymous visitor statistics we use Vercel Analytics, which doesn't set cookies and doesn't collect personal data.",
  accept: "Got it",
  moreInfo: "Learn more",
};

export const contactForm: ContactFormDict = {
  subjects: [
    "GAP analysis",
    "DPO support",
    "ISO 27001 track",
    "Tabletop exercise",
    "Other question",
    "NIS2 Ready - Scan (€ 950)",
    "NIS2 Ready - Ready (€ 4,500)",
    "NIS2 Ready - Ready+ (€ 8,500)",
  ],
  packages: {
    scan: {
      subject: "NIS2 Ready - Scan (€ 950)",
      message: "I'd like to order the NIS2 Ready - Scan (€ 950).",
    },
    ready: {
      subject: "NIS2 Ready - Ready (€ 4,500)",
      message: "I'd like to get started with the NIS2 Ready - Ready package (€ 4,500).",
    },
    readyPlus: {
      subject: "NIS2 Ready - Ready+ (€ 8,500)",
      message: "I'd like to discuss the NIS2 Ready - Ready+ package (€ 8,500).",
    },
  },
  requiredHint: "* = required field",
  labels: {
    name: "Name",
    company: "Company",
    email: "Email address",
    phone: "Phone number",
    subject: "Subject",
    message: "Message",
  },
  validation: {
    name: "Please enter your name.",
    email: "Please enter a valid email address, e.g. name@company.com.",
    message: "Please enter a message.",
    privacy: "You must agree to the privacy policy before sending.",
  },
  privacy: {
    text: "I agree to the",
    linkLabel: "privacy policy",
    href: "/en/privacy-policy",
  },
  submit: "Send message",
  sending: "Sending...",
  sentTitle: "Message sent.",
  sentSub: "You'll hear back within 24 hours.",
  error: `Something went wrong. Please try again, or email us directly at ${company.contactEmail}.`,
};

export const nis2Checker: Nis2CheckerDict = {
  sectoren: [
    "Energy, water or waste management",
    "Transport or logistics",
    "Banking or financial infrastructure",
    "Healthcare",
    "Digital infrastructure (cloud, hosting, data centres)",
    "IT services provided to other businesses",
    "Government",
    "Food industry",
    "Other / none of these",
  ],
  groottes: [
    "Fewer than 50 employees and less than €10 million turnover",
    "50 to 249 employees, or €10 to 50 million turnover",
    "250 or more employees, or more than €50 million turnover",
  ],
  aantoonbaarheid: ["Yes", "No", "Not sure"],
  vragen: [
    "Which sector is your organisation active in?",
    "How many employees (or annual turnover) does your organisation have?",
    "Is a client, insurer, or government body already asking you to demonstrate your cybersecurity measures?",
  ],
  questionOf: "Question {step} of {total}",
  previous: "Previous question",
  possiblePath: "Possible path",
  disclaimer:
    "This is a first indication based on three questions, not a legally binding answer. A GAP analysis provides certainty.",
  ctaPrimary: "Schedule a GAP analysis",
  restart: "Start again",
  verdicts: {
    inSectorAndGroot: {
      titel: "Likely subject to NIS2",
      tekst:
        "Based on your sector and size, you likely fall under NIS2. That requires formal proof of your cybersecurity measures: a GAP analysis maps out exactly what's still needed.",
      tijdlijn: [
        { periode: "Month 1", activiteit: "GAP analysis" },
        { periode: "Months 2–4", activiteit: "Implementation" },
        { periode: "Ongoing", activiteit: "Support" },
      ],
    },
    inSectorNotGroot: {
      titel: "Probably not (yet) subject to NIS2 due to your size",
      tekst:
        "Most organisations in your sector fall below a size threshold, although exceptions exist for critical services. CyFun is often a good, accessible baseline to still be able to demonstrate compliance.",
      tijdlijn: [
        { periode: "Month 1", activiteit: "CyFun self-assessment" },
        { periode: "Month 2", activiteit: "Light implementation" },
        { periode: "Annually", activiteit: "Reassessment" },
      ],
    },
    notInSectorButAsked: {
      titel: "Not necessarily subject to NIS2, but still worth clarifying",
      tekst:
        "NIS2 doesn't seem immediately applicable, but your client's or insurer's request points more towards ISO 27001 or CyFun. A GAP analysis clarifies which framework fits best.",
      tijdlijn: [
        { periode: "Month 1", activiteit: "GAP analysis (ISO 27001/CyFun)" },
        { periode: "Months 2–3", activiteit: "Building demonstrability" },
        { periode: "Ongoing", activiteit: "Maintenance" },
      ],
    },
    fallback: {
      titel: "Probably not subject to NIS2",
      tekst:
        "Based on your answers, NIS2 doesn't seem to apply right now. That may change as you grow. GDPR still applies regardless of sector or size.",
      tijdlijn: [
        { periode: "Now", activiteit: "GDPR still applies" },
        { periode: "As you grow", activiteit: "Re-assess NIS2" },
      ],
    },
  },
};

export const selfAssessment: SelfAssessmentDict = {
  domains: ["Governance", "Access Control", "Incident Response", "Supplier Management"],
  averageLabel: "average score / 5",
  helper:
    "Adjust the scores to see how the average changes: that's how scoring works in every GAP analysis, using your own situation instead of this example.",
};

export const frameworkChecker: FrameworkCheckerDict = {
  sectoren: [
    "Energy, water or waste management",
    "Transport or logistics",
    "Banking or financial infrastructure",
    "Healthcare",
    "Digital infrastructure (cloud, hosting, data centres)",
    "IT services provided to other businesses",
    "Government",
    "Food industry",
    "Other / none of these",
  ],
  groottes: [
    "Fewer than 50 employees and less than €10 million turnover",
    "50 to 249 employees, or €10 to 50 million turnover",
    "250 or more employees, or more than €50 million turnover",
  ],
  jaNeeNietZeker: ["Yes", "No", "Not sure"],
  vragen: [
    "Which sector is your organisation active in?",
    "How many employees (or annual turnover) does your organisation have?",
    "Is a client, insurer, or government body already asking you to demonstrate your cybersecurity or data protection measures?",
    "Does a client, insurer, or tender specifically ask for an ISO 27001 certificate?",
  ],
  questionOf: "Question {step} of {total}",
  previous: "Previous question",
  resultTitle: "Your indication per framework",
  resultIntro:
    "Based on four short questions, not a legally binding answer. A GAP analysis provides certainty.",
  ctaPrimary: "Discuss your situation",
  restart: "Start again",
  relevantieLabels: {
    waarschijnlijk: "Likely relevant",
    mogelijk: "Possibly relevant",
    minderWaarschijnlijk: "Less likely",
    vrijwelAltijd: "Almost always relevant",
  },
  frameworks: {
    nis2: {
      naam: "NIS2",
      waarschijnlijk: {
        titel: "Likely relevant",
        tekst: "Based on your sector and size, you likely fall under NIS2.",
      },
      mogelijkSector: {
        titel: "Possibly relevant",
        tekst: "Your sector is relevant, but your size is below the usual NIS2 threshold: exceptions can apply for critical services.",
      },
      mogelijkGevraagd: {
        titel: "Possibly relevant",
        tekst: "Not your sector as such, but a client's or insurer's request does point towards demonstrability.",
      },
      minderWaarschijnlijk: {
        titel: "Less likely",
        tekst: "Based on sector and size, NIS2 doesn't seem to apply right now.",
      },
    },
    cyfun: {
      naam: "CyFun",
      waarschijnlijk: {
        titel: "Likely relevant",
        tekst: "An accessible alternative to still be demonstrable, without starting a heavy NIS2 track right away.",
      },
      mogelijk: {
        titel: "Possibly relevant",
        tekst: "Even without direct NIS2 pressure, a useful baseline for anyone who wants to tackle cybersecurity structurally.",
      },
    },
    iso27001: {
      naam: "ISO 27001",
      waarschijnlijk: {
        titel: "Likely relevant",
        tekst: "A client or tender specifically asks for it: often the direct starting point for an ISO 27001 track.",
      },
      mogelijk: {
        titel: "Possibly relevant",
        tekst: "No explicit request yet, but often becomes relevant once a client or tender starts requiring it.",
      },
    },
    gdpr: {
      naam: "GDPR",
      tekst: "Applies to virtually every organisation that processes personal data, regardless of sector or size.",
    },
  },
};
