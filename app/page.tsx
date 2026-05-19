import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { AnnouncementBar } from '@/components/announcement-bar'
import { HeroCarousel } from '@/components/hero-carousel'
import { PromoBanners } from '@/components/promo-banners'
import { UnstitchedSection } from '@/components/unstitched-section'
import { MidBanner } from '@/components/mid-banner'
import { NewArrivalsSection } from '@/components/new-arrivals-section'
import { NewsletterSection } from '@/components/newsletter-section'

export default function Home() {
  return (
    <main className="bg-background">
      <AnnouncementBar />
      <Navbar />
      <HeroCarousel />
      <PromoBanners />
      <UnstitchedSection />
      <MidBanner />
      <NewArrivalsSection />
      <NewsletterSection />
      <Footer />
    </main>
  )
}
