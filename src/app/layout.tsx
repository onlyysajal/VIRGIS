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
