import { ContactSection } from "@/components/contact-section";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { Text } from "@/components/language";
import { MenuSection } from "@/components/menu-section";
import { Navbar } from "@/components/navbar";
import { ReservationNotice } from "@/components/reservation-notice";
import { ReviewCarousel } from "@/components/review-carousel";
import { ScrollReveals } from "@/components/scroll-reveals";
import { SpaceGallery } from "@/components/space-gallery";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main-content"><Text id="skip" /></a>
      <Navbar />
      <div id="top" />
      <ReservationNotice />
      <main id="main-content">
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
