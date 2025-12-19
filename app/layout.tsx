import type { Metadata } from "next";
import { Barlow, Barlow_Condensed } from "next/font/google";
import "./globals.css";
import { seoConfig, siteConfig } from "@/data/content";

// ============================================
// TIPOGRAFÍAS
// ============================================
const barlow = Barlow({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-barlow",
  display: "swap",
});

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["700", "900"],
  variable: "--font-barlow-condensed",
  display: "swap",
});

// ============================================
// SEO METADATA GLOBAL
// ============================================
export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.domain),
  title: {
    default: seoConfig.title,
    template: `%s | ${siteConfig.name}`,
  },
  description: seoConfig.description,
  keywords: seoConfig.keywords,
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: siteConfig.domain,
    siteName: siteConfig.name,
    title: seoConfig.title,
    description: seoConfig.description,
    images: [
      {
        url: seoConfig.ogImage,
        width: 1200,
        height: 630,
        alt: siteConfig.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: seoConfig.title,
    description: seoConfig.description,
    images: [seoConfig.ogImage],
    creator: siteConfig.twitterHandle,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: siteConfig.domain,
  },
};

// ============================================
// SCHEMA.ORG - LOCAL BUSINESS + SERVICE
// ============================================
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LocalBusiness",
      "@id": `${siteConfig.domain}/#organization`,
      name: siteConfig.name,
      description: seoConfig.description,
      url: siteConfig.domain,
      logo: `${siteConfig.domain}/logo.png`,
      image: `${siteConfig.domain}${seoConfig.ogImage}`,
      telephone: "+34600000000", // TODO: Añadir teléfono real
      address: {
        "@type": "PostalAddress",
        addressLocality: "Madrid",
        addressRegion: "Comunidad de Madrid",
        addressCountry: "ES",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 40.4168,
        longitude: -3.7038,
      },
      areaServed: {
        "@type": "Place",
        name: "Comunidad de Madrid",
      },
      priceRange: "€€€",
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "09:00",
        closes: "18:00",
      },
    },
    {
      "@type": "Service",
      "@id": `${siteConfig.domain}/#service`,
      name: "Robot Sprint 14D™",
      description: "3 oportunidades de intervención técnica validadas en 14 días para empresas de pocería sin zanja",
      provider: {
        "@id": `${siteConfig.domain}/#organization`,
      },
      areaServed: {
        "@type": "Place",
        name: "Comunidad de Madrid",
      },
      serviceType: "Lead Generation para Pocería Técnica",
      offers: {
        "@type": "Offer",
        availability: "https://schema.org/LimitedAvailability",
        eligibleRegion: {
          "@type": "Place",
          name: "Comunidad de Madrid",
        },
      },
    },
    {
      "@type": "WebPage",
      "@id": `${siteConfig.domain}/#webpage`,
      url: siteConfig.domain,
      name: seoConfig.title,
      description: seoConfig.description,
      isPartOf: {
        "@id": `${siteConfig.domain}/#website`,
      },
      about: {
        "@id": `${siteConfig.domain}/#organization`,
      },
    },
    {
      "@type": "WebSite",
      "@id": `${siteConfig.domain}/#website`,
      url: siteConfig.domain,
      name: siteConfig.name,
      publisher: {
        "@id": `${siteConfig.domain}/#organization`,
      },
    },
  ],
};

// ============================================
// ROOT LAYOUT
// ============================================
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={`${barlow.variable} ${barlowCondensed.variable}`}>
      <head>
        <link rel="canonical" href={siteConfig.domain} />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#1A1A1A" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
