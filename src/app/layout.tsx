import type { Metadata, Viewport } from "next";
import { Inter, Oswald, IBM_Plex_Mono } from "next/font/google";
import JsonLd from "@/components/JsonLd";
import { getServices } from "@/lib/store";
import {
  SITE_CEO,
  SITE_COMPANY_NAME,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TITLE,
  SITE_URL,
} from "@/lib/site";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const oswald = Oswald({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-oswald",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#09090b",
  colorScheme: "light dark",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: `%s | ${SITE_COMPANY_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_COMPANY_NAME,
  keywords: [
    "VIRGIS",
    "VIRGIS PVT LTD",
    "Sajal Srivastava",
    "VIRGIS Studio",
    "VIRGIS web design",
    "web design company India",
    "web development company",
    "Three.js studio",
    "WebGL 3D websites",
    "Next.js agency",
    "Node.js development",
    "UI UX design agency",
    "business website design",
  ],
  authors: [
    { name: SITE_CEO, url: SITE_URL },
    { name: SITE_COMPANY_NAME, url: SITE_URL },
  ],
  creator: `${SITE_CEO} — ${SITE_COMPANY_NAME}`,
  publisher: SITE_COMPANY_NAME,
  category: "technology",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.png", type: "image/png", sizes: "64x64" },
      { url: "/images/virgis-mark.png", type: "image/png", sizes: "256x256" },
    ],
    shortcut: "/favicon.png",
    apple: "/apple-icon.png",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: "/images/virgis-logo.jpg",
        width: 1254,
        height: 1254,
        alt: `${SITE_COMPANY_NAME} — Web Design & Development Logo`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ["/images/virgis-logo.jpg"],
  },
  verification: {
    google:
      process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ||
      "v5LJIGs1eTA-6iXKP2JvSfYfK7CVVzSV626wPVGVSl0",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const services = await getServices();

  return (
    <html
      lang="en"
      className={`${inter.variable} ${oswald.variable} ${plexMono.variable}`}
    >
      <body className="bg-[#f6f6f3] font-sans text-[#09090b] antialiased selection:bg-[#09090b] selection:text-[#f6f6f3]">
        <JsonLd services={services} />
        {children}
      </body>
    </html>
  );
}
