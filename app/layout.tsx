import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans, Dancing_Script } from "next/font/google";
import { connection } from "next/server";
import "./globals.css";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { BackToTop } from "@/components/site/BackToTop";
import { readSiteUrl } from "@/lib/settings.mjs";

const display = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const script = Dancing_Script({
  subsets: ["latin"],
  variable: "--font-dancing",
  display: "swap",
});

const metadata: Metadata = {
  title: {
    default: "Shirdi Sai Samsthana — Shraddha & Saburi",
    template: "%s | Shirdi Sai Samsthana",
  },
  description:
    "Sai Samsthana, established in 2001 by Pujya Sri Dr. Gurumurthy Guruji, is a spiritual movement rooted in the grace of Shirdi Sai Baba — serving Nithya Annadhana, sheltering the aged, and empowering underprivileged students across Karnataka.",
  keywords: [
    "Shirdi Sai Baba",
    "Sai Samsthana",
    "Annadhana",
    "Gurumurthy Guruji",
    "Karnataka temple",
    "donation 80G",
  ],
  icons: {
    icon: "/images/baba-icon.png",
    apple: "/images/baba-icon.png",
  },
  openGraph: {
    title: "Shirdi Sai Samsthana — Shraddha & Saburi",
    description:
      "A spiritual movement rooted in the grace of Shirdi Sai Baba. Build 108 temples, serve Nithya Annadhana, and empower the underprivileged.",
    type: "website",
    locale: "en_IN",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  await connection(); // read the address per request, not at build
  const { url } = readSiteUrl();
  // "./" is the address of the page being shown.
  return url ? { ...metadata, metadataBase: url, alternates: { canonical: "./" } } : metadata;
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${sans.variable} ${script.variable} antialiased`}
    >
      <body className="flex min-h-screen flex-col bg-cream">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <BackToTop />
      </body>
    </html>
  );
}
