import type { Metadata } from "next";
import { connection } from "next/server";
import { Fraunces, Plus_Jakarta_Sans, Dancing_Script } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { BackToTop } from "@/components/site/BackToTop";
import { MotionPreferences } from "@/components/site/MotionPreferences";
import { siteUrl } from "@/lib/site-url";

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

// Everything except the site address, which is only known at run time.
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
  // Title and description are left out so each page shares its own.
  openGraph: {
    siteName: "Shirdi Sai Samsthana",
    images: [
      {
        url: "/images/hero-idol.jpg",
        width: 683,
        height: 1024,
        alt: "The 7-feet white marble idol of Shri Shirdi Sai Baba, adorned with garlands",
      },
    ],
    type: "website",
    locale: "en_IN",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  await connection(); // per request, so the address is never baked in at build
  return {
    ...metadata,
    metadataBase: siteUrl(),
    alternates: { canonical: "./" }, // each page's own path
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
