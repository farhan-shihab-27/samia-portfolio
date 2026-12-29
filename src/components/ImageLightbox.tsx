"use client";

import { useEffect, useRef, type KeyboardEvent } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { ImageAsset } from "@/types/portfolio";

interface ImageLightboxProps {
  images: ImageAsset[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

const buttonClass =
  "grid size-11 place-items-center rounded-full border border-champagne/20 text-champagne transition-colors hover:border-mint hover:text-mint";

export default function ImageLightbox({ images, activeIndex, onClose, onChangeIndex }: ImageLightboxProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const isOpen = activeIndex !== null;
  const image = activeIndex === null ? undefined : images[activeIndex];

  useEffect(() => {
    const dialog = ref.current;
    if (!isOpen || !dialog) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.showModal(); // native focus trap and focus restore
    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  const step = (delta: number) => {
    if (activeIndex === null) return;
    onChangeIndex((activeIndex + delta + images.length) % images.length);
  };

  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.key === "ArrowLeft") step(-1);
    if (event.key === "ArrowRight") step(1);
  };

  return (
    <dialog
      ref={ref}
      aria-label="Image viewer"
      onKeyDown={handleKeyDown}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClose={() => {
        if (!ref.current?.open) onClose();
      }}
      className="m-0 h-full max-h-none w-full max-w-none bg-midnight/95 p-0 text-ink backdrop:bg-midnight/80 backdrop:backdrop-blur-md"
    >
      {image && activeIndex !== null && (
        <div
          onClick={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
          className="flex h-full flex-col items-center justify-center gap-4 p-4 sm:p-8"
        >
          <div className="flex w-full max-w-5xl items-center justify-between">
            <p className="text-sm tabular-nums text-muted">
              {activeIndex + 1} / {images.length}
            </p>
            <button type="button" onClick={onClose} aria-label="Close" className={buttonClass}>
              <X className="size-5" />
            </button>
          </div>

          <Image
            key={image.src}
            src={image.src}
            alt={image.alt}
            width={1600}
            height={1600}
            sizes="100vw"
            className="h-auto max-h-[68dvh] w-auto max-w-full rounded-lg object-contain"
          />

          <p className="max-w-xl text-center text-sm text-muted">{image.alt}</p>

          {images.length > 1 && (
            <div className="flex gap-4">
              <button type="button" onClick={() => step(-1)} aria-label="Previous image" className={buttonClass}>
                <ChevronLeft className="size-5" />
              </button>
              <button type="button" onClick={() => step(1)} aria-label="Next image" className={buttonClass}>
                <ChevronRight className="size-5" />
              </button>
            </div>
          )}
        </div>
      )}
    </dialog>
  );
}