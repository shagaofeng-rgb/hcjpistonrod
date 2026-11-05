"use client";

import Image from "next/image";
import { useState } from "react";
import { Photo } from "./primitives";

export type GalleryPhoto = { src: string; caption: string; stamp: string };

export function ProductGallery({ photos }: { photos: GalleryPhoto[] }) {
  const [selected, setSelected] = useState(0);
  const current = photos[selected] ?? photos[0];

  return (
    <div className="gallery">
      <div id="product-photo" aria-live="polite">
        <Photo src={current.src} caption={current.caption} stamp={current.stamp} eager={selected === 0} sizes="(max-width: 640px) 95vw, (max-width: 1280px) 58vw, 720px" />
      </div>
      <div className="thumbs" role="group" aria-label="Product gallery">
        {photos.map(({ src, caption }, index) => (
          <button key={src} type="button" aria-label={caption} aria-controls="product-photo" aria-pressed={index === selected} onClick={() => setSelected(index)}>
            <Image src={src} alt="" width={128} height={80} sizes="68px" />
          </button>
        ))}
      </div>
    </div>
  );
}
