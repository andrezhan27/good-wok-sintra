"use client";

import { ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useId, useRef, useState } from "react";
import { images } from "@/lib/images";
import { useLanguage } from "./language";

const pairs = images.menu.flatMap(({ photos }, categoryIndex) => {
  const pages = [];
  for (let index = 0; index < photos.length; index += 2) {
    pages.push({ photos: photos.slice(index, index + 2), categoryIndex });
  }
  return pages;
});
const photos = pairs.flatMap(({ photos, categoryIndex }, pairIndex) =>
  photos.map((photo) => ({ ...photo, categoryIndex, pairIndex })),
);
const pairStarts = pairs.map((_, pairIndex) => photos.findIndex((photo) => photo.pairIndex === pairIndex));

function showsPairs(viewport: HTMLElement) {
  return getComputedStyle(viewport).getPropertyValue("--menu-paired").trim() === "1";
}

export function MenuCarousel() {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const { language, t } = useLanguage();
  const galleryId = useId();
  const { categoryIndex, pairIndex } = photos[active];
  const categoryLabel = images.menu[categoryIndex].label[language];

  function showPhoto(index: number) {
    const viewport = track.current;
    if (!viewport) return;
    const pair = photos[index].pairIndex;
    const paired = showsPairs(viewport);
    const slide = paired ? viewport.children[pair] : viewport.querySelectorAll(".menu-photo")[index];
    if (!(slide instanceof HTMLElement)) return;

    viewport.scrollTo({ left: slide.offsetLeft });
    setActive(paired ? pairStarts[pair] : index);
  }

  function showCategory(index: number) {
    showPhoto(photos.findIndex((photo) => photo.categoryIndex === index));
  }

  function movePhoto(step: number) {
    if (track.current && showsPairs(track.current)) {
      const next = (pairIndex + step + pairs.length) % pairs.length;
      showPhoto(pairStarts[next]);
    } else {
      showPhoto((active + step + photos.length) % photos.length);
    }
  }

  return (
    <div className="menu-gallery" data-reveal>
      <div className="menu-categories" role="group" aria-label={t.menuCategories}>
        {images.menu.map(({ label, photos: categoryPhotos }, index) => (
          <button
            key={categoryPhotos[0].src}
            type="button"
            aria-pressed={index === categoryIndex}
            aria-controls={galleryId}
            onClick={() => showCategory(index)}
          >
            {label[language]}
          </button>
        ))}
      </div>
      <div className="menu-viewer">
        <div className="menu-photo-controls">
          <div className="menu-category-picker">
            <select
              aria-label={t.menuCategories}
              aria-controls={galleryId}
              value={categoryIndex}
              onChange={(event) => showCategory(Number(event.target.value))}
            >
              {images.menu.map(({ label, photos: categoryPhotos }, index) => (
                <option key={categoryPhotos[0].src} value={index}>{label[language]}</option>
              ))}
            </select>
            <ChevronDown size={16} aria-hidden="true" />
          </div>
          <span className="menu-photo-count" aria-live="polite" aria-atomic="true">
            <span className="menu-single-count">
              <span className="sr-only">{categoryLabel}, {t.menuPhoto} </span>
              {active + 1} / {photos.length}
            </span>
            <span className="menu-pair-count">
              <span className="sr-only">{categoryLabel}, {t.menuPhotoPair} </span>
              {pairIndex + 1} / {pairs.length}
            </span>
          </span>
          <button type="button" aria-label={t.menuPhotoPrevious} aria-controls={galleryId} onClick={() => movePhoto(-1)}>
            <ChevronLeft size={20} aria-hidden="true" />
          </button>
          <button type="button" aria-label={t.menuPhotoNext} aria-controls={galleryId} onClick={() => movePhoto(1)}>
            <ChevronRight size={20} aria-hidden="true" />
          </button>
        </div>
        <div
          id={galleryId}
          className="menu-photos"
          ref={track}
          onScroll={({ currentTarget }) => {
            if (!currentTarget.clientWidth) return;
            const index = Math.max(0, Math.round(currentTarget.scrollLeft / currentTarget.clientWidth));
            if (showsPairs(currentTarget)) {
              setActive(pairStarts[Math.min(pairs.length - 1, index)]);
            } else {
              setActive(Math.min(photos.length - 1, index));
            }
          }}
        >
          {pairs.map(({ photos: pair }, index) => (
            <div className="menu-photo-pair" key={pair[0].src} aria-hidden={index !== pairIndex}>
              {pair.map(({ src, alt }) => (
                <figure className="menu-photo photo-frame" key={src}>
                  <Image
                    src={src}
                    alt={alt[language]}
                    fill
                    sizes="(min-width: 84rem) 480px, (min-width: 48rem) 37vw, (min-width: 32rem) 464px, 90vw"
                  />
                </figure>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
