import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk, Libre_Caslon_Display, Noto_Serif_Kannada } from "next/font/google";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { MotionProvider } from "@/components/motion-provider";
import { MotionRoot } from "@/components/motion-root";
import { PageTransition } from "@/components/page-transition";
import { QuickContact } from "@/components/quick-contact";
import { ScrollProgress } from "@/components/scroll-progress";
import { clinic, isLive, siteUrl } from "@/content/site";
import { clinicJsonLd, JsonLd } from "@/lib/json-ld";
import "./globals.css";

const caslon = Libre_Caslon_Display({ weight: "400", subsets: ["latin"], variable: "--font-caslon" });
const hanken = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-hanken" });
const kannada = Noto_Serif_Kannada({ weight: "500", subsets: ["kannada"], variable: "--font-kannada-serif", preload: false });

const description =
  "Family dental clinic on Dr Rajkumar Road, Rajajinagar, Bengaluru. Rated 4.9 on Google from 117 reviews. Book on WhatsApp or call +91 76765 07538.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `${clinic.name} | Dentist in Rajajinagar, Bengaluru`, template: `%s | ${clinic.name}` },
  description,
  alternates: { canonical: "./" },
  robots: isLive ? { index: true, follow: true } : { index: false, follow: false },
  openGraph: { type: "website", locale: "en_IN", siteName: clinic.name, url: "./" },
  twitter: { card: "summary_large_image" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = { themeColor: "#0a1a38" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" data-scroll-behavior="smooth" className={`${caslon.variable} ${hanken.variable} ${kannada.variable}`}>
      <body>
        <JsonLd data={clinicJsonLd} />
        <a href="#main" className="btn btn-gold !fixed left-4 top-4 z-[100] -translate-y-24 focus:translate-y-0">Skip to content</a>
        <MotionProvider>
          <Header />
          <main id="main" tabIndex={-1} className="outline-none">{children}</main>
          <Footer />
          <QuickContact />
          <ScrollProgress />
          <PageTransition />
        </MotionProvider>
        <MotionRoot />
      </body>
    </html>
  );
}
