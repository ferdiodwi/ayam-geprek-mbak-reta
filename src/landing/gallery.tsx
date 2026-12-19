import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useRef } from "react";
import { gallery } from "./content/site";
import type { SectionComponentProps } from "./lib/helpers";

export function Gallery({ block }: SectionComponentProps) {
  const track = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; start: number } | null>(null);

  function move(direction: number) {
    const el = track.current!;
    const positions = Array.from(el.children, (child) => (child as HTMLElement).offsetLeft);
    const end = el.scrollWidth - el.clientWidth;
    const x = el.scrollLeft;
    const next = direction > 0
      ? x >= end - 2 ? 0 : positions.find((p) => p > x + 2) ?? end
      : positions.reverse().find((p) => p < x - 2) ?? end;
    el.scrollTo({ left: next });
  }

  return (
    <section id="galeri" className="wrap gallery">
      <div className="gallery-header">
        <h2>{block.title}</h2>
        <button className="square" aria-label="Foto sebelumnya" onClick={() => move(-1)}><ArrowLeft /></button>
        <button className="square" aria-label="Foto berikutnya" onClick={() => move(1)}><ArrowRight /></button>
      </div>
      <div className="track" ref={track} role="region" aria-label="Galeri foto konsep" tabIndex={0}
        onPointerDown={(event) => {
          if (event.pointerType !== "mouse" || event.button !== 0) return;
          const el = event.currentTarget;
          drag.current = { x: event.clientX, start: el.scrollLeft };
          el.setPointerCapture(event.pointerId);
          el.classList.add("dragging");
        }}
        onPointerMove={(event) => {
          if (drag.current) event.currentTarget.scrollLeft = drag.current.start + drag.current.x - event.clientX;
        }}
        onLostPointerCapture={(event) => {
          drag.current = null;
          event.currentTarget.classList.remove("dragging");
        }}
      >
        {gallery.map(([name, alt]) => (
          <div className="photo" key={name}>
            <Image src={`/abati/${name}.webp`} alt={alt} fill sizes="(max-width: 720px) 78vw, 38vw" draggable={false} />
          </div>
        ))}
      </div>
      <div className="gallery-end">
        <span>Foto ilustrasi. Tampilan sajian asli bisa berbeda.</span>
        <div className="checks" />
      </div>
    </section>
  );
}
