import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Bricolage_Grotesque, DM_Mono, Instrument_Sans } from "next/font/google";
import "@fortawesome/fontawesome-svg-core/styles.css";
import "@/lib/fontawesome";
import "../globals.css";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { alternates, getLang, locales } from "@/lib/i18n";
import { about } from "@/lib/profile";
import { activeSocials, fullName, site } from "@/lib/site";

// Polices de la charte : titres, texte courant, détails techniques.
const titre = Bricolage_Grotesque({
  variable: "--nf-titre",
  subsets: ["latin"],
  weight: ["600", "800"],
});

const texte = Instrument_Sans({
  variable: "--nf-texte",
  subsets: ["latin"],
  weight: ["400", "600"],
});

const mono = DM_Mono({
  variable: "--nf-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

// Seules /fr et /en existent, générées au build.
export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const lang = await getLang(params);
  return {
    metadataBase: new URL(site.url),
    title: {
      default: `${fullName} — ${site.role[lang]}`,
      template: `%s — ${fullName}`,
    },
    description: site.description[lang],
    alternates: alternates(lang),
    openGraph: {
      siteName: fullName,
      locale: lang === "fr" ? "fr_FR" : "en_US",
      type: "website",
      images: [{ url: `/og/og-${lang}.png`, width: 1200, height: 630, alt: `${fullName}, ${site.role[lang]}` }],
    },
    twitter: { card: "summary_large_image", images: [`/og/og-${lang}.png`] },
  };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const lang = await getLang(params);

  // Fiche d'identité lue par Google (nom, métier, ville, contact, réseaux).
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: fullName,
    jobTitle: site.role[lang],
    url: `${site.url}/${lang}`,
    image: `${site.url}${about.photo}`,
    email: `mailto:${site.email}`,
    ...(site.phone && { telephone: site.phone.replace(/\s/g, "") }),
    address: { "@type": "PostalAddress", addressLocality: "Paris", addressCountry: "FR" },
    knowsAbout:
      lang === "fr"
        ? ["Vidéo", "Photographie", "Motion design", "Montage", "Étalonnage", "Drone"]
        : ["Video", "Photography", "Motion design", "Editing", "Colour grading", "Drone"],
    ...(activeSocials.length > 0 && { sameAs: activeSocials.map((s) => s.url) }),
  };

  return (
    <html lang={lang} className={`${titre.variable} ${texte.variable} ${mono.variable}`}>
      <body>
        <Header lang={lang} />
        <main>{children}</main>
        <Footer lang={lang} />
        <script
          type="application/ld+json"
          // Contenu statique issu de lib/site.ts, sérialisé côté serveur.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }}
        />
        <Analytics />
      </body>
    </html>
  );
}
