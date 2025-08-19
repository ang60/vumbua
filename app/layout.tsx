import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { RootLayoutClient } from "@/components/root-layout-client"
import { SkipToContent, LiveRegion } from "@/components/accessibility"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Vumbua Hackathon - Innovation Platform",
  description: "Join Africa's premier hackathon platform. From ideation to market-ready solutions, transform your ideas into reality with cutting-edge technology and mentorship.",
  keywords: ["hackathon", "innovation", "technology", "startup", "competition", "students", "developers", "entrepreneurs"],
  authors: [{ name: "Vumbua Hackathon" }],
  creator: "Vumbua Hackathon",
  publisher: "Vumbua Hackathon",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://vumbua.com"),
  alternates: {
    canonical: "https://vumbua.com",
  },
  openGraph: {
    title: "Vumbua Hackathon - Innovation Platform",
    description: "Join Africa's premier hackathon platform. From ideation to market-ready solutions, transform your ideas into reality with cutting-edge technology and mentorship.",
    url: "https://vumbua.com",
    siteName: "Vumbua Hackathon",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Vumbua Hackathon",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vumbua Hackathon - Innovation Platform",
    description: "Join Africa's premier hackathon platform. From ideation to market-ready solutions, transform your ideas into reality with cutting-edge technology and mentorship.",
    images: ["/og-image.jpg"],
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
}

interface RootLayoutProps {
  children: React.ReactNode
}

export default function RootLayout({ children }: RootLayoutProps) {

  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <SkipToContent />
        <LiveRegion role="status" aria-live="polite" />
        <RootLayoutClient>
          {children}
        </RootLayoutClient>
      </body>
    </html>
  )
}
