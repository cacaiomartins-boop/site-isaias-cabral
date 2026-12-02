import { clinic, faq } from "../data/clinic";

/**
 * Dados estruturados para o Google e para as IAs (schema.org, JSON-LD).
 * É renderizado direto no HTML (também na pré-renderização), sem depender de JavaScript no navegador.
 * Só entram dados que aparecem no site. Não há avaliações próprias (o Google não aceita).
 */
export default function JsonLd() {
  const url = clinic.siteUrl;
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${url}/#website`,
        url: `${url}/`,
        name: clinic.name,
        inLanguage: "pt-BR",
        publisher: { "@id": `${url}/#negocio` },
      },
      {
        "@type": "ProfessionalService",
        "@id": `${url}/#negocio`,
        name: `${clinic.name} | Psicólogo`,
        description:
          "Psicólogo clínico. Atendimento online para todo o Brasil, para adultos e adolescentes a partir de 12 anos.",
        url: `${url}/`,
        image: `${url}/og-image.jpg`,
        telephone: "+55 21 98399-4616",
        areaServed: { "@type": "Country", name: "Brasil" },
        availableLanguage: "pt-BR",
        audience: { "@type": "PeopleAudience", suggestedMinAge: 12 },
        serviceType: "Psicoterapia online",
        founder: { "@id": `${url}/#profissional` },
        sameAs: [clinic.doctoraliaUrl],
      },
      {
        "@type": "Person",
        "@id": `${url}/#profissional`,
        name: clinic.fullName,
        alternateName: clinic.name,
        jobTitle: "Psicólogo clínico",
        identifier: { "@type": "PropertyValue", name: "Registro no CRP", value: clinic.registry },
        url: `${url}/`,
        image: `${url}/img/isaias-retrato.webp`,
        telephone: "+55 21 98399-4616",
        worksFor: { "@id": `${url}/#negocio` },
        sameAs: [clinic.doctoraliaUrl],
      },
      {
        "@type": "FAQPage",
        "@id": `${url}/#duvidas`,
        mainEntity: faq.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
