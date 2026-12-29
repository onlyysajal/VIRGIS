import type { ServiceItem } from "@/lib/types";
import {
  SITE_CEO,
  SITE_CEO_TITLE,
  SITE_COMPANY_NAME,
  SITE_DESCRIPTION,
  SITE_EMAIL,
  SITE_NAME,
  SITE_URL,
} from "@/lib/site";

interface JsonLdProps {
  services: ServiceItem[];
}

export default function JsonLd({ services }: JsonLdProps) {
  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: SITE_COMPANY_NAME,
    legalName: SITE_COMPANY_NAME,
    alternateName: [SITE_NAME, "VIRGIS Studio", "Virgis", "VIRGIS Web Design"],
    url: SITE_URL,
    founder: {
      "@type": "Person",
      name: SITE_CEO,
      jobTitle: SITE_CEO_TITLE,
      worksFor: { "@id": `${SITE_URL}/#organization` },
    },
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
      availableLanguage: ["English", "Hindi"],
    },
    knowsAbout: [
      "Web Design",
      "UI/UX Design",
      "Three.js",
      "WebGL 3D Development",
      "Next.js",
      "Node.js",
      "Full-Stack Development",
      "Web Security",
      "SEO Optimization",
    ],
  };

  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: SITE_COMPANY_NAME,
    alternateName: SITE_NAME,
    url: SITE_URL,
    description: SITE_DESCRIPTION,
    publisher: { "@id": `${SITE_URL}/#organization` },
    inLanguage: "en-US",
  };

  const professionalService = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${SITE_URL}/#service`,
    name: `${SITE_COMPANY_NAME} — Web Design & Development`,
    url: SITE_URL,
    image: `${SITE_URL}/images/virgis-logo.jpg`,
    description: SITE_DESCRIPTION,
    areaServed: "Worldwide",
    email: SITE_EMAIL,
    founder: {
      "@type": "Person",
      name: SITE_CEO,
      jobTitle: SITE_CEO_TITLE,
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `${SITE_COMPANY_NAME} Services`,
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
        name: `Who is the CEO of ${SITE_COMPANY_NAME}?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: `${SITE_CEO} is the CEO & Founder of ${SITE_COMPANY_NAME}, a web design and full-stack development company building fast, secure websites, 3D experiences, and web apps.`,
        },
      },
      {
        "@type": "Question",
        name: `How quickly can ${SITE_COMPANY_NAME} launch my website?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: "Launch Sites (₹4,999) ship in 5–7 days. Signature 3D Flagship builds (₹14,999) take 10–14 days, and custom full-stack web apps (₹29,999+) run 3–5 weeks depending on scope.",
        },
      },
      {
        "@type": "Question",
        name: `Is a custom domain included in ${SITE_COMPANY_NAME} packages?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. All plans are priced + Domain — custom domain purchase and renewals are billed separately at actual registrar cost (.in / .com ~₹600–₹1,000/yr). Free SSL, DNS setup, and hosting setup are included.",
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
        name: "How does VIRGIS PVT LTD secure client websites?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Every build includes HTTPS/SSL encryption, Content Security Policy (CSP), HSTS, XSS/CSRF protections, rate-limited forms, anti-bot filtering, and clean sanitized APIs.",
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
