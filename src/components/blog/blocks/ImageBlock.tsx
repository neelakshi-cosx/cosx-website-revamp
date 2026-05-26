import Image from "next/image";
import { cn } from "@/lib/utils";

interface ImageBlockProps {
  src: string;
  alt?: string;
  caption?: string;
  /** If both width and height are supplied, they are used directly. Otherwise the image renders at its natural height. */
  width?: number;
  height?: number;
  className?: string;
}

export function ImageBlock({
  src,
  alt = "",
  caption,
  width,
  height,
  className,
}: ImageBlockProps) {
  return (
    <figure className={cn("my-8", className)}>
      <div className="w-full overflow-hidden rounded-card border border-(--color-border) bg-(--color-surface)">
        {width && height ? (
          <Image
            src={src}
            alt={alt}
            width={width}
            height={height}
            className="w-full h-auto"
          />
        ) : (
          <Image
            src={src}
            alt={alt}
            width={0}
            height={0}
            sizes="(max-width: 768px) 100vw, 720px"
            className="w-full h-auto"
          />
        )}
      </div>
      {caption && (
        <figcaption className="mt-3 text-center font-normal text-[13px] text-(--color-text-muted) leading-relaxed">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
