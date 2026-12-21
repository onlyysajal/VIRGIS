import type { Metadata } from "next";
import { Inter, Oswald, IBM_Plex_Mono } from "next/font/google";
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

export const metadata: Metadata = {
  title: "VIRGIS — Web Design, Three.js & Full-Stack Studio",
  description:
    "Avant-garde web designing company crafting interactive 3D WebGL experiences, Next.js applications, and scalable Node.js platforms.",
  icons: {
    icon: [
      { url: "/favicon.png", type: "image/png", sizes: "64x64" },
      { url: "/images/virgis-mark.png", type: "image/png", sizes: "256x256" },
    ],
    shortcut: "/favicon.png",
    apple: "/apple-icon.png",
  },
  openGraph: {
    title: "VIRGIS — Web Design, Three.js & Full-Stack Studio",
    description:
      "Web design & development studio crafting interactive 3D WebGL experiences, Next.js apps, and scalable Node.js platforms.",
    images: [{ url: "/images/virgis-logo.jpg", width: 1254, height: 1254, alt: "VIRGIS Logo" }],
  },
  twitter: {
    card: "summary",
    title: "VIRGIS — Web Design & Development Studio",
    images: ["/images/virgis-logo.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${oswald.variable} ${plexMono.variable}`}
    >
      <body className="bg-[#f6f6f3] font-sans text-[#09090b] antialiased selection:bg-[#09090b] selection:text-[#f6f6f3]">
        {children}
      </body>
    </html>
  );
}
