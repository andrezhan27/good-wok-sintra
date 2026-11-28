"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { images } from "@/lib/images";
import { useLanguage } from "./language";

export function MenuCarousel() {
  const [selection, setSelection] = useState(0);
  const [preview, setPreview] = useState<number | null>(null);
  const track = useRef<HTMLDivElement>(null);
  const pointer = useRef({ x: -1, y: -1 });
  const { language, t } = useLanguage();

  return (
    <div
      className="menu-track"
      data-reveal
      ref={track}
      role="group"
      aria-label={t.menuCategories}
      onPointerLeave={() => {
        pointer.current = { x: -1, y: -1 };
        setPreview(null);
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setPreview(null);
      }}
    >
      {images.menu.map(({ src, label, position }, index) => {
        const selected = index === selection;
        const expanded = index === (preview ?? selection);
        return (
          <button
            className="menu-panel photo-frame"
            key={src}
            type="button"
            aria-pressed={selected}
            data-expanded={expanded}
            onPointerMove={(event) => {
              const { clientX, clientY, pointerType } = event;
              const container = track.current;
              if (pointerType !== "mouse" || !container || getComputedStyle(container).flexDirection !== "row" ||
                  !window.matchMedia("(hover: hover) and (pointer: fine)").matches ||
                  (pointer.current.x === clientX && pointer.current.y === clientY)) return;
              pointer.current = { x: clientX, y: clientY };
              setPreview(index);
            }}
            onKeyDown={() => setPreview(null)}
            onClick={() => {
              setPreview(null);
              setSelection(index);
            }}
          >
            <Image
              src={src}
              alt=""
              fill
              sizes="(min-width: 75rem) 670px, (min-width: 59rem) 52vw, 90vw"
              style={{ objectPosition: position }}
            />
            <span className="panel-label">{label[language]}</span>
          </button>
        );
      })}
    </div>
  );
}
