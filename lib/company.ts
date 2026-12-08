const website = "https://millecam.be";
const vatNumber = "1046.152.225";
const enterpriseNumber = vatNumber.replaceAll(".", "");

export const company = {
  legalName: "Millecam BV",
  website,
  domain: new URL(website).hostname,
  contactEmail: "robin@millecam.be",
  footerEmail: "info@millecam.be",
  privacyEmail: "privacy@millecam.be",
  phone: "+32472338990",
  phoneDisplay: { nl: "0472 33 89 90", en: "+32 472 33 89 90", fr: "+32 472 33 89 90" },
  street: "Albert Liénartstraat 24/1",
  postalCode: "9300",
  city: "Aalst",
  countryCode: "BE",
  country: { nl: "België", en: "Belgium", fr: "Belgique" },
  vatDisplay: `BE ${vatNumber}`,
  vatId: `BE${enterpriseNumber}`,
  registry: "RPR Gent, afdeling Dendermonde",
  registryUrl: `https://kbopub.economie.fgov.be/kbopub/toonondernemingps.html?ondernemingsnummer=${enterpriseNumber}`,
};
