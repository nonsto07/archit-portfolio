import type { Metadata, Viewport } from "next";
import "@fontsource-variable/space-grotesk";
import "@fontsource-variable/manrope";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";
import { profile } from "@/data/portfolio";

function getSiteUrl() {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  const vercel = process.env.VERCEL_URL?.trim();
  return new URL(
    configured ||
      (vercel ? `https://${vercel}` : "https://archit-singh-portfolio.framedpaint.chatgpt.site"),
  );
}

export const metadata: Metadata = {
  metadataBase: getSiteUrl(),
  title: "Archit Singh Bhadouriya | CSE AI & ML Student",
  description:
    "Explore Archit Singh Bhadouriya's developer portfolio, AI project, technical skills, and academic open-source contributions at Newton School of Technology.",
  applicationName: "ASB. — Portfolio",
  authors: [{ name: profile.name, url: profile.github }],
  creator: profile.name,
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    title: "Archit Singh Bhadouriya | CSE AI & ML Student",
    description:
      "A personal portfolio about AI, hands-on learning, open-source contributions, and visual creativity.",
    siteName: "ASB. — Portfolio",
    images: [{ url: "/og-cover.svg", width: 1200, height: 630, alt: "Archit Singh Bhadouriya — Dark Sunset portfolio" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Archit Singh Bhadouriya | CSE AI & ML Student",
    description: "A personal portfolio about AI, hands-on learning, and visual creativity.",
    images: ["/og-cover.svg"],
  },
  alternates: { canonical: "/" },
  icons: { icon: "/favicon.svg", apple: "/favicon.svg" },
};

export const viewport: Viewport = {
  themeColor: "#540B0E",
  colorScheme: "light dark",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    email: profile.email,
    url: getSiteUrl().toString(),
    image: new URL("/archit-portrait.jpg", getSiteUrl()).toString(),
    jobTitle: "Computer Science Engineering Student",
    description:
      "A Computer Science Engineering student specializing in Artificial Intelligence and Machine Learning at Newton School of Technology, Pune.",
    affiliation: {
      "@type": "CollegeOrUniversity",
      name: "Newton School of Technology, Pune",
    },
    sameAs: [profile.github, profile.linkedin],
  };

  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }}
        />
        {children}
      </body>
    </html>
  );
}
