import Link from "next/link";
import { BadgeCheck, MapPin, Clock } from "lucide-react";
import { StarRating } from "@/components/shared/star-rating";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { formatDate } from "@/lib/utils";
import type { Seller } from "@/lib/types";

export function SellerCard({ seller }: { seller: Seller }) {
  return (
    <section className="py-14">
      <h2 className="mb-6 font-serif text-2xl md:text-3xl">Vendido por</h2>
      <div className="rounded-sm bg-secondary p-6 md:p-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <div className="flex items-start gap-4">
            <Avatar className="h-14 w-14 bg-background">
              <AvatarFallback className="bg-background font-serif text-lg">
                {seller.name.charAt(0)}
              </AvatarFallback>
            </Avatar>
            <div>
              <div className="flex items-center gap-1.5">
                <h3 className="font-serif text-xl">{seller.name}</h3>
                {seller.verified && (
                  <BadgeCheck className="h-4 w-4 text-gold-dark dark:text-gold" />
                )}
              </div>
              <div className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
                <MapPin className="h-3.5 w-3.5" /> {seller.location}
              </div>
              <div className="mt-2 flex items-center gap-2">
                <StarRating rating={seller.rating} />
                <span className="text-xs text-muted-foreground">
                  {seller.rating.toFixed(1)} ·{" "}
                  {seller.salesCount.toLocaleString("pt-BR")} vendas
                </span>
              </div>
            </div>
          </div>
          <Button asChild variant="outline" size="sm" className="shrink-0">
            <Link href="/produtos">Ver boutique</Link>
          </Button>
        </div>

        <p className="mt-6 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          {seller.description}
        </p>

        <div className="mt-6 flex flex-wrap gap-x-8 gap-y-2 border-t border-border pt-5 text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5" /> {seller.responseTime}
          </span>
          <span>Membro desde {formatDate(seller.memberSince)}</span>
        </div>
      </div>
    </section>
  );
}
