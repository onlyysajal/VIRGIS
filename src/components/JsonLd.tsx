import type { ServiceItem } from "@/lib/types";
import { SITE_DESCRIPTION, SITE_EMAIL, SITE_NAME, SITE_URL } from "@/lib/site";

interface JsonLdProps {
  services: ServiceItem[];
}

export default function JsonLd({ services }: JsonLdProps) {
  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: SITE_NAME,
    alternateName: ["VIRGIS Studio", "Virgis", "VIRGIS Web Design"],
    url: SITE_URL,
    logo: {
      "@type": "ImageObject",
      url: `${SITE_URL}/images/virgis-logo.jpg`,
      width: 1254,
      height: 1254,
    },
    image: `${SITE_URL}/images/virgis-logo.jpg`,
    description: SITE_DESCRIPTION,
    email: SITE_EMAIL,
    contactPoint: {
      "@type": "ContactPoint",
      email: SITE_EMAIL,
      contactType: "sales",
      availableLanguage: "English",
    },
    knowsAbout: [
      "Web Design",
      "UI/UX Design",
      "Three.js",
      "WebGL 3D Development",
      "Next.js",
      "Node.js",
      "Full-Stack Development",
      "Brand Systems",
    ],
  };

  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: SITE_NAME,
    alternateName: "VIRGIS Studio",
    url: SITE_URL,
    description: SITE_DESCRIPTION,
    publisher: { "@id": `${SITE_URL}/#organization` },
    inLanguage: "en-US",
  };

  const professionalService = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${SITE_URL}/#service`,
    name: `${SITE_NAME} — Web Design & Development Studio`,
    url: SITE_URL,
    image: `${SITE_URL}/images/virgis-logo.jpg`,
    description: SITE_DESCRIPTION,
    areaServed: "Worldwide",
    email: SITE_EMAIL,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "VIRGIS Studio Services",
      itemListElement: services.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.title,
          description: service.description,
        },
      })),
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "How quickly can VIRGIS launch my website?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Launch Sites (₹4,999) ship in 5–7 days. Signature 3D Flagship builds (₹14,999) take 10–14 days, and custom full-stack web apps (₹29,999+) run 3–5 weeks depending on scope.",
        },
      },
      {
        "@type": "Question",
        name: "Is a custom domain included in VIRGIS packages?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Both the 3D Flagship (₹14,999) and Full-Stack App (₹29,999+) packages include a free 1st-year .in or .com domain (up to ₹1,000) plus free SSL and hosting setup.",
        },
      },
      {
        "@type": "Question",
        name: "Do I own the full source code and domain?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes — 100%. Once complete, the GitHub repository, code, assets, and deployment belong completely to you with zero vendor lock-in.",
        },
      },
      {
        "@type": "Question",
        name: "Will a 3D Three.js website be slow on phones?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. Every WebGL scene automatically pauses off-screen, adapts pixel ratios and geometry per device, and uses GPU-composited animations so scrolling stays fast everywhere.",
        },
      },
      {
        "@type": "Question",
        name: "Do you work with international clients?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. VIRGIS works remotely worldwide with async updates, clear milestones, and fast 24-hour responses.",
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(website) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(professionalService) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  );
}
