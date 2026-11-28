import Image from "next/image";
import { ArrowDown, MapPin } from "lucide-react";
import { images } from "@/lib/images";
import { HeroBooking } from "./hero-booking";
import { Text } from "./language";

function sourceSet({ variants, src, width }: (typeof images)["heroDesktop" | "heroMobile"]) {
  return [...variants, { src, width }].map((image) => `${image.src} ${image.width}w`).join(", ");
}

export function Hero() {
  const { heroDesktop, heroMobile } = images;

  return (
    <div className="hero-backdrop">
      <section className="hero" aria-labelledby="hero-title">
        <picture className="hero-picture">
          <source media="(min-width: 48rem)" srcSet={sourceSet(heroDesktop)} sizes="100vw" width={heroDesktop.width} height={heroDesktop.height} />
          {/* A single art-directed request via the native picture element. */}
          <img
            src={heroMobile.src}
            srcSet={sourceSet(heroMobile)}
            sizes="100vw"
            width={heroMobile.width}
            height={heroMobile.height}
            alt=""
            fetchPriority="high"
          />
        </picture>
        <div className="hero-shade" />
        <div className="hero-inner shell">
          <div className="hero-composition">
            <div className="hero-title-group">
              <p className="hero-note">
                <MapPin size={16} aria-hidden="true" />
                <Text id="heroNote" />
              </p>
              <h1 id="hero-title">
                <Image {...images.wordmark} alt="Good Wok" unoptimized />
              </h1>
            </div>
            <div className="hero-actions">
              <HeroBooking />
              <a className="hero-discover" href="#espaco">
                <Text id="discover" />
                <ArrowDown size={17} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
