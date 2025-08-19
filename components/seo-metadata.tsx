import { Metadata } from "next"

interface SEOProps {
  title: string
  description: string
  keywords?: string[]
  image?: string
  url?: string
  type?: "website" | "article"
  publishedTime?: string
  modifiedTime?: string
  author?: string
}

export function generateSEO({
  title,
  description,
  keywords = [],
  image = "/og-image.jpg",
  url = "https://vumbua.com",
  type = "website",
  publishedTime,
  modifiedTime,
  author = "Vumbua Hackathon"
}: SEOProps): Metadata {
  const fullTitle = `${title} | Vumbua Hackathon`
  const fullDescription = description.length > 160 
    ? description.substring(0, 157) + "..." 
    : description

  return {
    title: fullTitle,
    description: fullDescription,
    keywords: [
      "hackathon",
      "innovation",
      "technology",
      "startup",
      "competition",
      "students",
      "developers",
      "entrepreneurs",
      ...keywords
    ],
    authors: [{ name: author }],
    creator: author,
    publisher: "Vumbua Hackathon",
    formatDetection: {
      email: false,
      address: false,
      telephone: false,
    },
    metadataBase: new URL(url),
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: fullTitle,
      description: fullDescription,
      url: url,
      siteName: "Vumbua Hackathon",
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: fullTitle,
        },
      ],
      locale: "en_US",
      type: type,
      publishedTime,
      modifiedTime,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: fullDescription,
      images: [image],
      creator: "@vumbua",
      site: "@vumbua",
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
    verification: {
      google: "your-google-verification-code",
      yandex: "your-yandex-verification-code",
      yahoo: "your-yahoo-verification-code",
    },
  }
}

// Predefined SEO configurations for common pages
export const homePageSEO = generateSEO({
  title: "Home",
  description: "Join Vumbua Hackathon - The ultimate innovation competition for students and developers. Build, create, and compete for amazing prizes.",
  keywords: ["home", "landing", "welcome"],
  url: "https://vumbua.com",
})

export const submissionsPageSEO = generateSEO({
  title: "Submissions",
  description: "Explore amazing hackathon submissions from talented teams. Vote for your favorites and discover innovative solutions.",
  keywords: ["submissions", "projects", "voting"],
  url: "https://vumbua.com/submissions",
})

export const leaderboardPageSEO = generateSEO({
  title: "Leaderboard",
  description: "See the top-ranked hackathon submissions. Find out which teams are leading the competition with their innovative solutions.",
  keywords: ["leaderboard", "rankings", "winners"],
  url: "https://vumbua.com/leaderboard",
})

export const aboutPageSEO = generateSEO({
  title: "About",
  description: "Learn about Vumbua Hackathon - our mission, values, and commitment to fostering innovation and creativity in technology.",
  keywords: ["about", "mission", "values"],
  url: "https://vumbua.com/about",
})

export const contactPageSEO = generateSEO({
  title: "Contact",
  description: "Get in touch with the Vumbua Hackathon team. We're here to help with any questions about the competition.",
  keywords: ["contact", "support", "help"],
  url: "https://vumbua.com/contact",
})
