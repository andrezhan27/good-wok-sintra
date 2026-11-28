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
        {images.space.map((asset, index) => (
          <figure className="photo-frame space-photo" data-reveal key={asset.src}>
            <LocalizedPhoto
              {...asset}
              sizes={`(min-width: 84rem) ${index === 3 || index === 4 ? 595 : 395}px, (min-width: 49rem) ${index === 3 || index === 4 ? 45 : 30}vw, ${index === 0 || index === 7 ? 90 : 44}vw`}
            />
          </figure>
        ))}
      </div>
    </section>
  );
}
