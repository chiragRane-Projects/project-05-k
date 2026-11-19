import "./globals.css";
import SmoothScroll from "@/components/common/SmoothScroll";
import { studioInfo } from "@/data/studio";

export const metadata = {
  metadataBase: new URL("https://kimayainteriors.com"),
  title: {
    default: "Kimaya Interiors | Luxury Interior Design Studio Malad Mumbai",
    template: "%s | Kimaya Interiors",
  },
  description:
    "Kimaya Interiors is an editorial interior architecture and turnkey execution studio based in Malad West, Mumbai. Specializing in luxury penthouses, 3BHK/4BHK residences, and bespoke millwork since 2025.",
  keywords: [
    "Interior Designer in Malad",
    "Interior Designer in Malad West",
    "Luxury Home Decor Mumbai",
    "Kimaya Interiors",
    "Turnkey Interior Contractor Mumbai",
    "Modern Office Design Malad",
    "Residential Interior Design Mumbai",
    "Penthouse Interior Design Mumbai",
    "Oberoi Sky City Interior",
    "Palm Spring Malad Interior",
    "Chirag Vaibhav Rane",
  ],
  authors: [{ name: "Chirag Vaibhav Rane", url: "https://kimayainteriors.com" }],
  creator: "Kimaya Interiors",
  publisher: "Kimaya Interiors",
  formatDetection: {
    email: true,
    address: true,
    telephone: true,
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Kimaya Interiors | Timeless Spaces Crafted for You",
    description:
      "Editorial interior architecture and turnkey execution studio based in Malad West, Mumbai. 60% visual luxury, 100% on-time delivery.",
    url: "https://kimayainteriors.com",
    siteName: "Kimaya Interiors",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/livingroom2.jpeg",
        width: 1200,
        height: 630,
        alt: "Kimaya Interiors Luxury Penthouse Mumbai",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kimaya Interiors | Luxury Interior Design in Malad Mumbai",
    description:
      "Bespoke sanctuaries and turnkey interior design in Malad West, Mumbai.",
    images: ["/livingroom2.jpeg"],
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
  icons: {
    icon: "/logo.jpg",
    apple: "/logo.jpg",
  },
};

export default function RootLayout({ children }) {
  // Enhanced Structured Data for Local Business & Interior Design Studio
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    additionalType: "https://schema.org/InteriorDesign",
    name: "Kimaya Interiors",
    alternateName: "Kimaya Interior Design Studio",
    image: "https://kimayainteriors.com/livingroom2.jpeg",
    logo: "https://kimayainteriors.com/logo.jpg",
    "@id": "https://kimayainteriors.com",
    url: "https://kimayainteriors.com",
    telephone: studioInfo.phone,
    email: studioInfo.email,
    priceRange: "₹₹₹₹",
    currenciesAccepted: "INR",
    paymentAccepted: "Cash, Credit Card, Bank Transfer, Cheque",
    address: {
      "@type": "PostalAddress",
      streetAddress: studioInfo.address.line1,
      addressLocality: "Malad West",
      addressRegion: "Maharashtra",
      postalCode: studioInfo.address.postalCode,
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: studioInfo.coordinates.lat,
      longitude: studioInfo.coordinates.lng,
    },
    areaServed: [
      { "@type": "Place", name: "Malad West" },
      { "@type": "Place", name: "Malad East" },
      { "@type": "Place", name: "Borivali" },
      { "@type": "Place", name: "Kandivali" },
      { "@type": "Place", name: "Goregaon" },
      { "@type": "Place", name: "Andheri" },
      { "@type": "Place", name: "Bandra" },
      { "@type": "Place", name: "Juhu" },
      { "@type": "Place", name: "Mumbai" },
    ],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "10:00",
        closes: "20:00",
      },
    ],
    sameAs: [
      studioInfo.instagram,
    ],
  };

  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased bg-[#f7f6f2] text-zinc-950 font-sans selection:bg-[#c5a059] selection:text-black">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
