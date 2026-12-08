import { images } from "@/lib/images";
import { Text } from "./language";
import { LocalizedPhoto } from "./localized-photo";

export function SpaceGallery() {
  return (
    <section id="espaco" className="space-section section-spacing shell @container" aria-labelledby="space-title">
      <div className="section-heading" data-reveal>
        <div>
          <h2 className="display-title" id="space-title"><Text id="spaceTitle" /></h2>
        </div>
        <p className="section-intro"><Text id="spaceIntro" /></p>
      </div>
      <div className="space-grid">
        {images.space.map((asset, index) => {
          const wideOnDesktop = index < 3;

          return (
            <figure className="photo-frame space-photo" data-reveal key={asset.src}>
              <LocalizedPhoto
                {...asset}
                sizes={`(min-width: 84rem) ${wideOnDesktop ? 395 : 290}px, (min-width: 49rem) ${wideOnDesktop ? 30 : 22}vw, ${index === 0 ? 90 : 44}vw`}
              />
            </figure>
          );
        })}
      </div>
    </section>
  );
}
