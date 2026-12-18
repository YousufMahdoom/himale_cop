import type { Metadata, Viewport } from "next";
import "./globals.css";
import ClientLayoutWrapper from "@/components/ClientLayoutWrapper";
import { assetPath } from "@/lib/assetPath";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL("http://himaletrade.com"),
  title: {
    default: "Himale Group | Industrial Power Solutions, Cold Chain & Cool Rooms Sri Lanka",
    template: "%s | Himale Group",
  },
  description:
    "Himale Group is Sri Lanka's leading industrial solutions provider based in Kurunegala. Supplying Welland Power (UK) and LEEGA diesel generators (5-4375 kVA), solar water heaters, refrigerated freezer trucks (-20°C), and modular walk-in cool rooms (-22°C to +8°C).",
  keywords: [
    "Himale Group",
    "Himale Trading Company",
    "Power Solutions Sri Lanka",
    "Welland Power Generators Sri Lanka",
    "LEEGA Diesel Generators Sri Lanka",
    "Industrial Diesel Generators Kurunegala",
    "Freezer Truck Sri Lanka",
    "Refrigerated Transport Cold Chain",
    "Solar Water Heater Sri Lanka",
    "Cool Rooms Sri Lanka",
    "Walk-In Cold Storage Kurunegala",
    "New Western Pharmacy Kurunegala",
    "Industrial Equipment Sri Lanka",
  ],
  authors: [{ name: "Himale Group", url: "http://himaletrade.com" }],
  creator: "Himale Group",
  publisher: "Himale Group",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "http://himaletrade.com",
  },
  icons: {
    icon: assetPath("/favicon.ico"),
    shortcut: assetPath("/favicon.ico"),
    apple: assetPath("/favicon.ico"),
  },
  openGraph: {
    title: "Himale Group | Trusted Partner of Industry Solutions & Logistics",
    description:
      "Empowering Sri Lankan industries with high-capacity generators, solar water heaters, refrigerated cold chain vehicles, and modular walk-in cool rooms.",
    url: "http://himaletrade.com",
    siteName: "Himale Group",
    images: [
      {
        url: assetPath("/images/hero-banner.jpg"),
        width: 1200,
        height: 630,
        alt: "Himale Group Industrial Engineering Infrastructure",
      },
    ],
    locale: "en_LK",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Himale Group | Industrial Engineering & Logistics Sri Lanka",
    description:
      "Reliable Power Generators, Solar Water Heating, Freezer Cargo Trucks, and Modular Cool Rooms. Kurunegala, Sri Lanka.",
    images: [assetPath("/images/hero-banner.jpg")],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "http://himaletrade.com/#organization",
        name: "Himale Group",
        alternateName: "Himale Trading Company",
        url: "http://himaletrade.com",
        logo: "http://himaletrade.com/images/hero-banner.jpg",
        description:
          "Trusted partner of industry solutions, alternative power generation, cold cargo transport, solar water heating and modular cool rooms in Sri Lanka.",
        address: {
          "@type": "PostalAddress",
          streetAddress: "#.53 Parakumba Street",
          addressLocality: "Kurunegala",
          addressRegion: "North Western Province",
          postalCode: "60000",
          addressCountry: "LK",
        },
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: "+94-37-222-5495",
            contactType: "customer service",
            areaServed: "LK",
            availableLanguage: ["English", "Sinhala"],
          },
          {
            "@type": "ContactPoint",
            telephone: "+94-77-295-6297",
            contactType: "emergency support",
            areaServed: "LK",
          },
        ],
        sameAs: ["http://himaletrade.com"],
      },
      {
        "@type": "LocalBusiness",
        "@id": "http://himaletrade.com/#localbusiness",
        name: "Himale Group Kurunegala Headquarters",
        image: "http://himaletrade.com/images/hero-banner.jpg",
        telephone: "+94 37 222 5495",
        email: "sales@himaletrade.com",
        priceRange: "$$",
        address: {
          "@type": "PostalAddress",
          streetAddress: "#.53 Parakumba Street",
          addressLocality: "Kurunegala",
          addressRegion: "North Western Province",
          postalCode: "60000",
          addressCountry: "LK",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: "7.4863",
          longitude: "80.3623",
        },
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
            opens: "08:30",
            closes: "18:00",
          },
        ],
      },
    ],
  };

  return (
    <html lang="en" data-theme="day">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <ClientLayoutWrapper>{children}</ClientLayoutWrapper>
      </body>
    </html>
  );
}
