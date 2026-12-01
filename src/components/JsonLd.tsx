import { useEffect } from "react";
import { clinic, faq } from "../data/clinic";

/** Dados estruturados para o Google (Psicólogo + perguntas frequentes). */
export default function JsonLd() {
  useEffect(() => {
    const url = clinic.siteUrl || undefined;
    const data = [
      {
        "@context": "https://schema.org",
        "@type": ["Psychologist", "ProfessionalService"],
        name: clinic.fullName,
        alternateName: clinic.name,
        description:
          "Psicólogo clínico com orientação psicanalítica. Atendimento online para todo o Brasil e presencial no Rio de Janeiro, para adultos e adolescentes a partir de 12 anos.",
        url,
        image: url ? `${url}/og-image.jpg` : undefined,
        telephone: "+55 21 98399-4616",
        areaServed: ["Brasil", "Rio de Janeiro"],
        sameAs: [clinic.doctoraliaUrl],
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: 5,
          reviewCount: clinic.rating.count,
          bestRating: 5,
        },
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faq.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ];
    const s = document.createElement("script");
    s.type = "application/ld+json";
    s.text = JSON.stringify(data);
    document.head.appendChild(s);
    return () => {
      s.remove();
    };
  }, []);
  return null;
}
