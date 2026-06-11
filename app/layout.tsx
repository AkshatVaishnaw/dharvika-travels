import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FloatingCTAs from "@/components/layout/FloatingCTAs";
import StickyMobileFooter from "@/components/layout/StickyMobileFooter";
import { BUSINESS } from "@/lib/constants";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://dharvikatravels.in"),
  title: {
    default: "Dharvika Tours & Travels | Premium Taxi Service in Indore",
    template: "%s | Dharvika Tours & Travels",
  },
  description:
    "Premium taxi service in Indore. Airport transfers, Ujjain, Omkareshwar, Mahakal taxi, Innova Crysta, Fortuner, Tempo Traveller rentals. 24/7 available. Call +91 7777888081.",
  keywords: [
    "taxi service indore",
    "cab service indore",
    "airport taxi indore",
    "indore to ujjain taxi",
    "indore to omkareshwar taxi",
    "mahakal taxi service",
    "tempo traveller rental indore",
    "innova crysta rental indore",
    "fortuner rental indore",
    "urbania rental indore",
    "outstation taxi indore",
    "cab booking indore",
    "corporate taxi indore",
    "dharvika travels",
  ],
  authors: [{ name: "Dharvika Tours & Travels" }],
  creator: "Dharvika Tours & Travels",
  publisher: "Dharvika Tours & Travels",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-snippet": -1, "max-image-preview": "large" },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://dharvikatravels.in",
    siteName: BUSINESS.name,
    title: "Dharvika Tours & Travels | Premium Taxi Service in Indore",
    description:
      "Premium taxi & travel services in Indore. Airport, Ujjain, Omkareshwar, Mahakal trips. Innova Crysta, Fortuner, Tempo Traveller. 24/7 service.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Dharvika Tours & Travels - Premium Taxi Service in Indore",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dharvika Tours & Travels | Premium Taxi in Indore",
    description: "Premium taxi & travel services in Indore. 24/7 available.",
    images: ["/og-image.jpg"],
  },
  verification: {
    google: "your-google-verification-code",
  },
  alternates: {
    canonical: "https://dharvikatravels.in",
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://dharvikatravels.in/#organization",
  name: BUSINESS.name,
  url: "https://dharvikatravels.in",
  logo: "https://dharvikatravels.in/logo.png",
  image: "https://dharvikatravels.in/og-image.jpg",
  description:
    "Premium taxi and travel services in Indore. Airport transfers, outstation trips to Ujjain, Omkareshwar, Maheshwar, Bhopal. Fleet includes Innova Crysta, Fortuner, Tempo Traveller, Urbania.",
  telephone: BUSINESS.phone,
  email: BUSINESS.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Office 508A, Vibrant Tower, AB Road, Behind Anand Nissan",
    addressLocality: "Manorama Ganj, Indore",
    addressRegion: "Madhya Pradesh",
    postalCode: "452010",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 22.7196,
    longitude: 75.8577,
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    opens: "00:00",
    closes: "23:59",
  },
  sameAs: ["https://www.instagram.com/dharvikatravels"],
  priceRange: "₹₹",
  currenciesAccepted: "INR",
  paymentAccepted: "Cash, UPI, Card",
  areaServed: {
    "@type": "State",
    name: "Madhya Pradesh",
  },
  serviceArea: {
    "@type": "GeoCircle",
    geoMidpoint: { "@type": "GeoCoordinates", latitude: 22.7196, longitude: 75.8577 },
    geoRadius: "500000",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema).replace(/</g, "\\u003c"),
          }}
        />
        {/* Google Tag Manager */}
        <Script
          id="gtm-script"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','GTM-XXXXXXX');`,
          }}
        />
        {/* Meta Pixel */}
        <script
          dangerouslySetInnerHTML={{
            __html: `!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','XXXXXXXXXXXXXXXXX');fbq('track','PageView');`,
          }}
        />
      </head>
      <body className="bg-background text-foreground antialiased">
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-XXXXXXX"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <FloatingCTAs />
        <StickyMobileFooter />
      </body>
    </html>
  );
}
