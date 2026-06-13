"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

interface GalleryProps {
  images: string[];
  name: string;
  limitedEdition?: boolean;
}

export function Gallery({ images, name, limitedEdition }: GalleryProps) {
  const [active, setActive] = useState(0);

  return (
    <div className="flex flex-col-reverse gap-4 lg:flex-row">
      {images.length > 1 && (
        <div className="flex gap-3 lg:flex-col">
          {images.map((image, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Ver imagem ${i + 1}`}
              className={cn(
                "relative h-20 w-16 shrink-0 overflow-hidden rounded-sm bg-secondary transition-opacity lg:h-24 lg:w-20",
                active === i
                  ? "ring-1 ring-foreground ring-offset-2 ring-offset-background"
                  : "opacity-60 hover:opacity-100"
              )}
            >
              <Image
                src={image}
                alt={`${name} — miniatura ${i + 1}`}
                fill
                sizes="80px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}

      <div className="relative aspect-[3/4] flex-1 overflow-hidden rounded-sm bg-secondary">
        {images.map((image, i) => (
          <Image
            key={i}
            src={image}
            alt={name}
            fill
            priority={i === 0}
            sizes="(max-width: 1024px) 100vw, 50vw"
            className={cn(
              "object-cover transition-opacity duration-500",
              active === i ? "opacity-100" : "opacity-0"
            )}
          />
        ))}
        {limitedEdition && (
          <Badge
            variant="outline"
            className="absolute left-4 top-4 border-gold/50 bg-background/80 text-[10px] uppercase tracking-luxe text-gold-dark backdrop-blur-sm dark:text-gold"
          >
            Edição limitada
          </Badge>
        )}
      </div>
    </div>
  );
}
