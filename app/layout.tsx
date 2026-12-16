import type { Metadata } from "next"
import { Fraunces, Source_Serif_4 } from "next/font/google"
import "./globals.css"

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-heading",
  display: "swap",
})

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-body",
  display: "swap",
})

const portfolioDescription =
  "Portfolio of Ifeoluwa Olajubaje (EmannCode), a Computer Science student and software developer building web, mobile, and backend applications with React, TypeScript, React Native, Go, PHP, and SQL."

export const metadata: Metadata = {
  metadataBase: new URL("https://emanncode.work"),
  title: {
    default: "EmannCode — Ifeoluwa Olajubaje | Software Developer",
    template: "%s | EmannCode",
  },
  description: portfolioDescription,
  keywords: [
    "EmannCode",
    "Ifeoluwa Olajubaje",
    "Software Developer",
    "Computer Science student",
    "Web Development",
    "Mobile Development",
    "Backend Development",
    "React",
    "Next.js",
    "TypeScript",
    "React Native",
    "Expo",
    "Go",
    "PHP",
    "SQL",
    "Supabase",
    "Tailwind CSS",
    "Soldbay",
    "UniFlow",
    "IfeSquare",
    "Machineward",
  ],
  authors: [
    { name: "EmannCode (Ifeoluwa Olajubaje)", url: "https://emanncode.work" },
  ],
  creator: "EmannCode (Ifeoluwa Olajubaje)",
  publisher: "EmannCode",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "EmannCode — Ifeoluwa Olajubaje | Software Developer",
    description: portfolioDescription,
    url: "https://emanncode.work",
    siteName: "EmannCode",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        secureUrl: "https://emanncode.work/og-image.png",
        width: 1200,
        height: 630,
        type: "image/png",
        alt: "EmannCode (Ifeoluwa Olajubaje) — Software Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "EmannCode — Ifeoluwa Olajubaje | Software Developer",
    description: portfolioDescription,
    images: ["/og-image.png"],
    creator: "@emanncode",
    site: "@emanncode",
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
}

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://emanncode.work/#person",
      name: "EmannCode",
      alternateName: ["Ifeoluwa Olajubaje", "Emmanuel Olajubaje"],
      url: "https://emanncode.work",
      image: "https://emanncode.work/me.jpg",
      jobTitle: "Software Developer",
      sameAs: [
        "https://x.com/emanncode",
        "https://www.linkedin.com/in/emmanuel-olajubaje-86178a42a/",
        "https://github.com/emanncode",
        "https://linktr.ee/emanncodedev",
      ],
      knowsAbout: [
        "React",
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "JavaScript",
        "React Native",
        "Expo",
        "Go",
        "PHP",
        "SQL",
        "Supabase",
        "REST APIs",
        "Web Development",
        "Mobile Development",
      ],
      workExample: [
        {
          "@type": "WebApplication",
          name: "Soldbay",
          url: "https://soldbay.shop",
          description:
            "A Nigeria-first campus marketplace project in active product and engineering development.",
          applicationCategory: "ShoppingApplication",
        },
        {
          "@type": "WebApplication",
          name: "UniFlow",
          url: "https://uniflowapp.xyz",
          description:
            "A university coordination platform with web and mobile applications; some target workflows remain in development.",
          applicationCategory: "EducationalApplication",
        },
        {
          "@type": "WebApplication",
          name: "IfeSquare",
          url: "https://ifesquare.uniflowapp.xyz",
          description:
            "A daily stock-and-sales ledger for independent retailers, including a read-only AI-assisted ledger investigation feature.",
          applicationCategory: "BusinessApplication",
        },
        {
          "@type": "SoftwareApplication",
          name: "Machineward",
          url: "https://machineward.vercel.app",
          description:
            "An early-development, open-source phone companion for monitoring a personal computer and exploring a limited set of safe remote actions.",
          applicationCategory: "UtilitiesApplication",
        },
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://emanncode.work/#website",
      url: "https://emanncode.work",
      name: "EmannCode — Official Portfolio",
      alternateName: ["EmannCode", "Ifeoluwa Olajubaje Portfolio"],
      description: portfolioDescription,
      publisher: {
        "@id": "https://emanncode.work/#person",
      },
    },
    {
      "@type": "ProfilePage",
      "@id": "https://emanncode.work/#profilepage",
      url: "https://emanncode.work",
      name: "EmannCode — Ifeoluwa Olajubaje | Software Developer",
      mainEntity: {
        "@id": "https://emanncode.work/#person",
      },
    },
  ],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className="dark scroll-smooth"
      style={{ colorScheme: "dark" }}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${fraunces.variable} ${sourceSerif.variable} min-h-screen bg-background text-[16px] text-foreground antialiased selection:bg-primary/25 selection:text-primary`}
      >
        {children}
      </body>
    </html>
  )
}
