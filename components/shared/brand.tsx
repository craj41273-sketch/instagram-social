import { cn } from "@/lib/utils";
import { APP_NAME } from "@/lib/constants";

interface BrandProps {
  className?: string;
  compact?: boolean;
}

/**
 * Original Luma mark: a prism silhouette with a point of light. Deliberately
 * distinct from camera-based social logos.
 */
export function Brand({ className, compact = false }: BrandProps) {
  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <span className="flex size-8 items-center justify-center rounded-lg bg-primary">
        <svg
          viewBox="0 0 32 32"
          className="relative size-5 text-primary-foreground"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M6.5 24 16 7.5 25.5 24h-19Z" />
          <circle cx="16" cy="18.5" r="3" fill="currentColor" stroke="none" />
        </svg>
      </span>
      {!compact && (
        <span className="text-base font-semibold tracking-tight">{APP_NAME}</span>
      )}
    </div>
  );
}
