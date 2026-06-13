import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

interface StarRatingProps {
  rating: number;
  size?: number;
  className?: string;
}

export function StarRating({ rating, size = 14, className }: StarRatingProps) {
  return (
    <div
      className={cn("flex items-center gap-0.5", className)}
      aria-label={`Avaliação ${rating.toFixed(1)} de 5`}
    >
      {Array.from({ length: 5 }).map((_, i) => {
        const filled = i + 1 <= Math.round(rating);
        return (
          <Star
            key={i}
            style={{ width: size, height: size }}
            className={cn(
              filled
                ? "fill-gold-dark text-gold-dark dark:fill-gold dark:text-gold"
                : "fill-transparent text-muted-foreground/40"
            )}
          />
        );
      })}
    </div>
  );
}
