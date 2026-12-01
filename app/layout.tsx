import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import {
  CONTACT,
  JOB_TITLE,
  LOCATION,
  META,
  NAME,
  SITE_URL,
} from "@/content/profile";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: META.title,
  description: META.description,
  authors: [{ name: NAME, url: SITE_URL }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: "/",
    siteName: NAME,
    title: META.title,
    description: META.description,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: META.title,
    description: META.description,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: NAME,
  jobTitle: JOB_TITLE,
  url: SITE_URL,
  description: META.description,
  address: {
    "@type": "PostalAddress",
    addressLocality: LOCATION.split(",")[0],
    addressCountry: "ES",
  },
  sameAs: [CONTACT.linkedin],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${poppins.className} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
        {children}
      </body>
    </html>
  );
}
