import { ContactSection } from "@/components/contact-section";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { Text } from "@/components/language";
import { MenuSection } from "@/components/menu-section";
import { Navbar } from "@/components/navbar";
import { ReviewCarousel } from "@/components/review-carousel";
import { ScrollReveals } from "@/components/scroll-reveals";
import { SpaceGallery } from "@/components/space-gallery";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main-content"><Text id="skip" /></a>
      <Navbar />
      <main id="main-content">
        <div id="top" />
        <Hero />
        <ReviewCarousel />
        <SpaceGallery />
        <MenuSection />
        <ContactSection />
      </main>
      <Footer />
      <ScrollReveals />
    </>
  );
}
