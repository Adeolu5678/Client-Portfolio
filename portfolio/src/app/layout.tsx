import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dr. Mary Abiola Adeoye — Researcher & Educationist",
  description:
    "Academic portfolio of Dr. Mary Abiola Adeoye, PhD in Religious Ethics. National Coordinator, Literacy Education Division, Nigerian Baptist Convention. Researcher, author, and ordained pastor.",
  keywords: [
    "Mary Abiola Adeoye",
    "Religious Ethics",
    "Academic Portfolio",
    "Nigerian Baptist Convention",
    "Pastoral Counselling",
    "Religious Education",
  ],
  openGraph: {
    title: "Dr. Mary Abiola Adeoye",
    description: "PhD in Religious Ethics — Researcher, Author & Educationist",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Dr. Mary Abiola Adeoye",
    alternateName: "Mary Abiola Adeoye",
    jobTitle: [
      "Adjunct Lecturer",
      "National Coordinator, Literacy Education Division",
    ],
    affiliation: [
      {
        "@type": "CollegeOrUniversity",
        name: "Freedom University & Theological Seminary (FUTS), Saki Campus, Oyo State, Nigeria",
      },
      {
        "@type": "Organization",
        name: "Christian Education Department, Nigerian Baptist Convention Headquarters",
      },
    ],
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Crowther Graduate Theological Seminary",
    },
    identifier: {
      "@type": "PropertyValue",
      propertyID: "ORCID",
      value: "0009-0008-5921-8270",
    },
    sameAs: [
      "https://orcid.org/0009-0008-5921-8270",
      "https://scholar.google.com/citations?user=3I6X_PsAAAAJ",
      "https://www.researchgate.net/scientific-contributions/Mary-Abiola-Adeoye-2308306844",
    ],
  };

  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
