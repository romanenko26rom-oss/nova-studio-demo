"use client";
import Image from "next/image";
import { useState } from "react";
import { ImageOff } from "lucide-react";
export function Art({
  src,
  alt,
  sizes = "(max-width: 750px) 100vw, 50vw",
  priority = false,
}: {
  src: string;
  alt: string;
  sizes?: string;
  priority?: boolean;
}) {
  const [failed, setFailed] = useState("");
  return (
    <div className="art">
      {src && failed !== src ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          preload={priority}
          onError={() => setFailed(src)}
        />
      ) : (
        <div className="art-fallback">
          <ImageOff size={24} aria-hidden="true" />
          <span>{alt || "Image unavailable"}</span>
        </div>
      )}
    </div>
  );
}
