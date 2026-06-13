import { MessageSquare } from "lucide-react";
import { StarRating } from "@/components/shared/star-rating";
import { EmptyState } from "@/components/shared/empty-state";
import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/lib/utils";
import type { Review } from "@/lib/types";

export function ReviewsSection({
  reviews,
  rating,
  reviewCount,
}: {
  reviews: Review[];
  rating: number;
  reviewCount: number;
}) {
  const distribution = [5, 4, 3, 2, 1].map((star) => {
    const count = reviews.filter((r) => r.rating === star).length;
    const pct = reviews.length ? (count / reviews.length) * 100 : 0;
    return { star, count, pct };
  });

  return (
    <section className="border-t border-border py-14">
      <h2 className="font-serif text-2xl md:text-3xl">Avaliações</h2>

      {reviews.length === 0 ? (
        <EmptyState
          icon={MessageSquare}
          title="Ainda sem avaliações"
          description="Seja o primeiro a compartilhar sua experiência com esta peça."
        />
      ) : (
        <div className="mt-8 grid gap-12 lg:grid-cols-[280px_1fr]">
          <div>
            <div className="flex items-end gap-3">
              <span className="font-serif text-5xl leading-none">
                {rating.toFixed(1)}
              </span>
              <div className="pb-1">
                <StarRating rating={rating} size={16} />
                <p className="mt-1 text-xs text-muted-foreground">
                  {reviewCount} avaliações
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-2">
              {distribution.map(({ star, count, pct }) => (
                <div key={star} className="flex items-center gap-3 text-xs">
                  <span className="w-3 text-muted-foreground">{star}</span>
                  <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full bg-foreground"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <span className="w-6 text-right text-muted-foreground">
                    {count}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <ul className="divide-y divide-border border-t border-border">
            {reviews.map((review) => (
              <li key={review.id} className="py-6 first:pt-0">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <StarRating rating={review.rating} />
                    {review.verifiedPurchase && (
                      <Badge variant="outline" className="text-[10px]">
                        Compra verificada
                      </Badge>
                    )}
                  </div>
                  <span className="text-xs text-muted-foreground">
                    {formatDate(review.date)}
                  </span>
                </div>
                <h3 className="mt-3 font-medium">{review.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {review.comment}
                </p>
                <p className="mt-3 text-xs uppercase tracking-[0.12em] text-muted-foreground">
                  {review.author}
                </p>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
