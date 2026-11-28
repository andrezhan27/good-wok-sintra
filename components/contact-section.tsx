import { Clock3, MapPin, Navigation, Phone } from "lucide-react";
import { images } from "@/lib/images";
import { directionsUrl, restaurant } from "@/lib/site-data";
import { Text } from "./language";
import { LocalizedPhoto } from "./localized-photo";
import { VisitMap } from "./visit-map";

export function ContactSection() {
  return (
    <section className="section-spacing shell @container" id="informacoes" aria-labelledby="visit-title">
      <div className="contact-grid">
        <div className="contact-details" data-reveal>
          <p className="eyebrow"><Text id="info" /></p>
          <h2 className="display-title" id="visit-title"><Text id="visitTitle" /></h2>
          <div className="contact-list">
            <div className="contact-item">
              <MapPin size={20} aria-hidden="true" />
              <div>
                <h3><Text id="address" /></h3>
                <address><strong>{restaurant.name}</strong><br />{restaurant.address}</address>
              </div>
            </div>
            <div className="contact-item">
              <Phone size={19} aria-hidden="true" />
              <div>
                <h3><Text id="phone" /></h3>
                <a href={restaurant.phoneHref}>{restaurant.phone}</a>
              </div>
            </div>
            <div className="contact-item">
              <Clock3 size={20} aria-hidden="true" />
              <div>
                <h3><Text id="hours" /></h3>
                <p><strong><Text id="everyDay" /></strong></p>
                <dl className="opening-hours">
                  <dt><Text id="lunch" /></dt><dd>{restaurant.hours.lunch}</dd>
                  <dt><Text id="dinner" /></dt><dd>{restaurant.hours.dinner}</dd>
                </dl>
              </div>
            </div>
          </div>
          <a className="button button-outline directions-button" href={directionsUrl}>
            <Navigation size={17} aria-hidden="true" />
            <Text id="directions" />
          </a>
        </div>
        <figure className="photo-frame contact-photo" data-reveal>
          <LocalizedPhoto {...images.contact} sizes="(min-width: 80rem) 650px, (min-width: 56rem) 52vw, 92vw" />
        </figure>
      </div>
      <VisitMap />
    </section>
  );
}
