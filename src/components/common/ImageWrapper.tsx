import React from "react";
import Image, { ImageProps as NextImageProps } from "next/image";
import { cn } from "@/lib/utils";

export interface ImageWrapperProps extends Omit<NextImageProps, "alt"> {
  alt: string;
  aspectRatio?: "square" | "portrait" | "landscape" | "editorial" | "banner";
  overlay?: boolean;
}

const aspectRatios = {
  square: "aspect-square",
  portrait: "aspect-[3/4]",
  landscape: "aspect-[16/9]",
  editorial: "aspect-[4/5]",
  banner: "aspect-[21/9]",
};

export function ImageWrapper({
  alt,
  aspectRatio = "portrait",
  overlay = false,
  className,
  src,
  ...props
}: ImageWrapperProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden bg-[var(--color-surface)]",
        aspectRatios[aspectRatio],
        className
      )}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        className="object-cover transition-transform duration-700 hover:scale-105"
        {...props}
      />
      {overlay && (
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent pointer-events-none" />
      )}
    </div>
  );
}
