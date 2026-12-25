import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Sania Gupta | eCommerce & B2B CRO Strategist | Shopify CRO Expert India",
  description:
    "Sania Gupta is an eCommerce & B2B CRO strategist helping Shopify and D2C brands improve conversions through smarter UX, strategy, and store revamps.",
  verification: {
    google: "JbjxbYEIltrJU97cltt4CTaHnLpDmzRLAaokpzG0ugs",
  },
};

const personId = "https://www.saniagupta.com/#person";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": personId,
  name: "Sania Gupta",
  jobTitle: "eCommerce & B2B CRO Strategist",
  description:
    "Sania Gupta is the founder of Digital Kangaroos and Cart Potato. She helps B2B and eCommerce brands improve website conversions.",
  url: "https://www.saniagupta.com/",
  image: "https://www.saniagupta.com/sania-gupta-cro-strategist.png",
  sameAs: [
    "https://www.linkedin.com/in/saniagupta/",
    "https://india.entrepreneur.com/author/sania-gupta2",
  ],
  knowsAbout: [
    "Conversion Rate Optimization",
    "Shopify",
    "Shopify CRO",
    "B2B Web Strategy",
    "eCommerce Strategy",
    "User Experience Design",
  ],
  worksFor: [
    {
      "@type": "Organization",
      name: "Digital Kangaroos",
      url: "https://digitalkangaroos.com/",
      founder: { "@id": personId },
    },
    {
      "@type": "Organization",
      name: "Cart Potato",
      url: "https://cartpotato.com/",
      founder: { "@id": personId },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script
          id="person-json-ld"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-VQR9G09FBD"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-VQR9G09FBD');
          `}
        </Script>
        {children}
      </body>
    </html>
  );
}
