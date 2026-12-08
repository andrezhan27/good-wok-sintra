import { showBuffetCategories } from "@/lib/site-data";
import { Text } from "./language";
import { MenuCarousel } from "./menu-carousel";
import { ReservationCard } from "./reservation-card";
import { PriceTable } from "./price-table";

export function MenuSection() {
  return (
    <section className="menu-section section-spacing" id="menu" aria-labelledby="menu-title">
      <div className="shell @container">
        <div className="section-heading" data-reveal>
          <div>
            <p className="eyebrow"><Text id="menu" /></p>
            <h2 className="display-title" id="menu-title"><Text id="menuTitle" /></h2>
          </div>
          <p className="section-intro"><Text id="menuIntro" /></p>
        </div>
        {showBuffetCategories && <MenuCarousel />}
        <div className="pricing-and-reservation">
          <PriceTable />
          <ReservationCard />
        </div>
      </div>
    </section>
  );
}
