"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  ShieldCheck,
  Heart,
  Check,
  Minus,
  Plus,
  RotateCcw,
  Truck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { StarRating } from "@/components/shared/star-rating";
import { ShippingEstimate } from "@/components/product/shipping-estimate";
import { useCartStore } from "@/store/cart-store";
import { useWishlistStore } from "@/store/wishlist-store";
import { cn, formatPrice, formatPriceCents, formatInstallments } from "@/lib/utils";
import type { Product } from "@/lib/types";

export function ProductInfo({ product }: { product: Product }) {
  const router = useRouter();
  const addItem = useCartStore((s) => s.addItem);
  const { toggleItem, isInWishlist } = useWishlistStore();
  const wishlisted = isInWishlist(product.id);

  const [selectedVariants, setSelectedVariants] = useState<
    Record<string, string>
  >(() =>
    Object.fromEntries(product.variants.map((v) => [v.type, v.options[0]]))
  );
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [notifyEmail, setNotifyEmail] = useState("");
  const [notified, setNotified] = useState(false);

  const maxQty = Math.max(1, product.stockCount);

  function handleAddToCart(redirect: boolean) {
    addItem(product.id, quantity, selectedVariants);
    if (redirect) {
      router.push("/carrinho");
    } else {
      setAdded(true);
      setTimeout(() => setAdded(false), 2000);
    }
  }

  return (
    <div className="lg:sticky lg:top-28 lg:self-start">
      <p className="text-[11px] uppercase tracking-luxe text-muted-foreground">
        {product.brand}
      </p>
      <h1 className="mt-2 font-serif text-3xl md:text-4xl">{product.name}</h1>

      <div className="mt-3 flex items-center gap-2">
        <StarRating rating={product.rating} />
        <span className="text-xs text-muted-foreground">
          {product.rating.toFixed(1)} · {product.reviewCount} avaliações
        </span>
      </div>

      <div className="mt-6">
        <div className="flex items-baseline gap-3">
          <span className="text-3xl font-medium">
            {formatPrice(product.price)}
          </span>
          {product.originalPrice && product.originalPrice > product.price && (
            <span className="text-base text-muted-foreground line-through">
              {formatPrice(product.originalPrice)}
            </span>
          )}
        </div>
        <p className="mt-1 text-sm text-muted-foreground">
          {formatInstallments(product.price)}
        </p>
      </div>

      <div className="mt-5 flex items-center gap-2 rounded-sm bg-secondary/60 px-4 py-3 text-sm">
        <ShieldCheck className="h-4 w-4 shrink-0 text-gold-dark dark:text-gold" />
        Autenticidade verificada por especialistas
      </div>

      {product.variants.map((variant) => (
        <div key={variant.type} className="mt-6">
          <p className="mb-2 text-xs uppercase tracking-[0.12em] text-muted-foreground">
            {variant.type}:{" "}
            <span className="text-foreground">
              {selectedVariants[variant.type]}
            </span>
          </p>
          <div className="flex flex-wrap gap-2">
            {variant.options.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() =>
                  setSelectedVariants((prev) => ({
                    ...prev,
                    [variant.type]: option,
                  }))
                }
                className={cn(
                  "rounded-sm border px-4 py-2 text-sm transition-colors",
                  selectedVariants[variant.type] === option
                    ? "border-foreground bg-primary text-primary-foreground"
                    : "border-border text-foreground hover:border-foreground"
                )}
              >
                {option}
              </button>
            ))}
          </div>
        </div>
      ))}

      {product.inStock ? (
        <>
          <div className="mt-6 flex items-center gap-4">
            <div className="flex items-center rounded-sm border border-border">
              <button
                type="button"
                aria-label="Diminuir quantidade"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="flex h-11 w-11 items-center justify-center text-muted-foreground transition-colors hover:text-foreground disabled:opacity-40"
                disabled={quantity <= 1}
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="w-10 text-center text-sm">{quantity}</span>
              <button
                type="button"
                aria-label="Aumentar quantidade"
                onClick={() => setQuantity((q) => Math.min(maxQty, q + 1))}
                className="flex h-11 w-11 items-center justify-center text-muted-foreground transition-colors hover:text-foreground disabled:opacity-40"
                disabled={quantity >= maxQty}
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
            {product.stockCount <= 3 && (
              <span className="text-xs text-gold-dark dark:text-gold">
                Apenas {product.stockCount}{" "}
                {product.stockCount === 1 ? "disponível" : "disponíveis"}
              </span>
            )}
          </div>

          <div className="mt-5 flex gap-3">
            <Button
              size="lg"
              className="flex-1"
              onClick={() => handleAddToCart(true)}
            >
              Comprar agora
            </Button>
            <Button
              size="icon"
              variant="outline"
              aria-label={
                wishlisted ? "Remover da wishlist" : "Adicionar à wishlist"
              }
              className="h-12 w-12 shrink-0"
              onClick={() => toggleItem(product.id)}
            >
              <Heart
                className={cn(
                  "h-5 w-5",
                  wishlisted &&
                    "fill-gold-dark text-gold-dark dark:fill-gold dark:text-gold"
                )}
              />
            </Button>
          </div>
          <Button
            variant="outline"
            size="lg"
            className="mt-3 w-full"
            onClick={() => handleAddToCart(false)}
          >
            {added ? (
              <>
                <Check className="h-4 w-4" /> Adicionado à sacola
              </>
            ) : (
              "Adicionar à sacola"
            )}
          </Button>
        </>
      ) : (
        <div className="mt-6 rounded-sm border border-border p-4">
          <p className="text-sm font-medium">Peça indisponível no momento</p>
          {notified ? (
            <p className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
              <Check className="h-4 w-4 text-gold-dark dark:text-gold" /> Avisaremos
              assim que estiver disponível.
            </p>
          ) : (
            <form
              className="mt-3 flex gap-2"
              onSubmit={(e) => {
                e.preventDefault();
                if (notifyEmail.includes("@")) setNotified(true);
              }}
            >
              <Input
                type="email"
                required
                value={notifyEmail}
                onChange={(e) => setNotifyEmail(e.target.value)}
                placeholder="seu@email.com"
                className="h-10"
              />
              <Button type="submit" variant="outline" className="h-10">
                Avise-me
              </Button>
            </form>
          )}
        </div>
      )}

      <div className="mt-6">
        <ShippingEstimate freeShipping={product.freeShipping} />
      </div>

      <Accordion type="single" collapsible className="mt-6" defaultValue="descricao">
        <AccordionItem value="descricao">
          <AccordionTrigger>Descrição</AccordionTrigger>
          <AccordionContent>
            <p className="leading-relaxed text-muted-foreground">
              {product.description}
            </p>
            <ul className="mt-4 space-y-2">
              {product.details.map((detail, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2 text-sm text-muted-foreground"
                >
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-gold-dark dark:bg-gold" />
                  {detail}
                </li>
              ))}
            </ul>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="envio">
          <AccordionTrigger>Envio e devoluções</AccordionTrigger>
          <AccordionContent>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <Truck className="h-4 w-4 shrink-0" /> Envio rastreado e
                assegurado para todo o Brasil.
              </li>
              <li className="flex items-center gap-2">
                <RotateCcw className="h-4 w-4 shrink-0" /> Devolução gratuita em
                até 30 dias.
              </li>
              <li>
                {product.freeShipping
                  ? "Frete grátis nesta peça."
                  : `Frete a partir de ${formatPriceCents(120)}.`}
              </li>
            </ul>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="autenticidade">
          <AccordionTrigger>Garantia de autenticidade</AccordionTrigger>
          <AccordionContent>
            <p className="leading-relaxed text-muted-foreground">
              Cada peça passa por verificação rigorosa de especialistas antes do
              envio e acompanha certificado de autenticidade. Caso identifique
              qualquer divergência, a devolução é integral.
            </p>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}
