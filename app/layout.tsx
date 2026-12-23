import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans, Dancing_Script } from "next/font/google";
import { connection } from "next/server";
import "./globals.css";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { BackToTop } from "@/components/site/BackToTop";
import { MotionPreferences } from "@/components/ui/MotionPreferences";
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
  // Each page's own title and description are used when it is shared.
  openGraph: {
    type: "website",
    siteName: "Shirdi Sai Samsthana",
    locale: "en_IN",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  await connection(); // read the address per request, not at build
  const { url } = readSiteUrl();
  if (!url) return metadata;
  return {
    ...metadata,
    metadataBase: url,
    alternates: { canonical: "./" }, // the address of the page being shown
    openGraph: {
      ...metadata.openGraph,
      images: {
        url: "/images/hero-idol.jpg",
        width: 683,
        height: 1024,
        alt: "The 7-feet white marble idol of Shri Shirdi Sai Baba",
      },
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${display.variable} ${sans.variable} ${script.variable} antialiased`}
    >
      <body className="flex min-h-screen flex-col bg-cream">
        {/* Sections fade in with JavaScript; without it, show them at once. */}
        <noscript>
          <style>{`[style*="opacity:0"]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <MotionPreferences>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <BackToTop />
        </MotionPreferences>
      </body>
    </html>
  );
}
