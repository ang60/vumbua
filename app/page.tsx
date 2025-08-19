import { HeroSection } from "@/components/hero-section"
import { FeaturesSection } from "@/components/features-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { Footer } from "@/components/footer"
import { PageTransition } from "@/components/page-transition"
import { homePageSEO } from "@/components/seo-metadata"

export const metadata = homePageSEO

export default function HomePage() {
  return (
    <PageTransition>
      <div role="main" aria-label="Vumbua Hackathon Homepage">
        <HeroSection />
        <FeaturesSection />
        <TestimonialsSection />
        <Footer />
      </div>
    </PageTransition>
  )
}
