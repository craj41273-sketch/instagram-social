import Image from "next/image";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

type Ratio = "square" | "portrait" | "landscape" | "wide" | "fill";
type ImageFit = "cover" | "contain";

const fitStyles: Record<ImageFit, string> = {
  cover: "object-cover",
  contain: "object-contain",
};

const ratioStyles: Record<Ratio, string> = {
  square: "aspect-square",
  portrait: "aspect-[4/5]",
  landscape: "aspect-[3/2]",
  wide: "aspect-[16/9]",
  fill: "absolute inset-0 size-full",
};

interface ImageContainerProps {
  alt: string;
  src?: string;
  ratio?: Ratio;
  fit?: ImageFit;
  loading?: boolean;
  priority?: boolean;
  unoptimized?: boolean;
  sizes?: string;
  className?: string;
}

/** Consistent, overflow-safe media frame with ratio and loading states. */
export function ImageContainer({
  alt,
  src,
  ratio = "square",
  fit = "cover",
  loading = false,
  priority = false,
  unoptimized = false,
  sizes = "(max-width: 768px) 100vw, 33vw",
  className,
}: ImageContainerProps) {
  return (
    <div
      className={cn(
        "group relative isolate overflow-hidden rounded-lg bg-muted",
        ratioStyles[ratio],
        className,
      )}
    >
      {loading ? (
        <Skeleton className="absolute inset-0 rounded-none" />
      ) : src ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          unoptimized={unoptimized}
          className={fitStyles[fit]}
        />
      ) : (
        <div
          role="img"
          aria-label={alt}
          className="absolute inset-0 bg-muted"
        />
      )}
    </div>
  );
}
