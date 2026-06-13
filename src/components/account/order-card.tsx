"use client";

import Image from "next/image";
import { Check } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { OrderStatusBadge } from "@/components/account/order-status-badge";
import { getProduct, mockAddresses } from "@/lib/data";
import { formatPriceCents, formatDate, cn } from "@/lib/utils";
import type { Order, OrderStatus } from "@/lib/types";

const timeline: OrderStatus[] = [
  "confirmado",
  "preparando",
  "enviado",
  "entregue",
];
const timelineLabels: Record<string, string> = {
  confirmado: "Confirmado",
  preparando: "Preparando",
  enviado: "Enviado",
  entregue: "Entregue",
};

export function OrderCard({ order }: { order: Order }) {
  const address = mockAddresses.find((a) => a.id === order.addressId);
  const currentIndex = timeline.indexOf(order.status);
  const isCancelled = order.status === "cancelado";

  return (
    <div className="rounded-sm border border-border p-5 md:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-medium tracking-wide">{order.id}</p>
          <p className="text-xs text-muted-foreground">
            Realizado em {formatDate(order.date)}
          </p>
        </div>
        <OrderStatusBadge status={order.status} />
      </div>

      <div className="mt-5 flex items-center gap-3">
        {order.items.map((item) => {
          const product = getProduct(item.productId);
          if (!product) return null;
          return (
            <div
              key={item.productId}
              className="relative h-16 w-12 overflow-hidden rounded-sm bg-secondary"
            >
              <Image
                src={product.images[0]}
                alt={product.name}
                fill
                sizes="48px"
                className="object-cover"
              />
            </div>
          );
        })}
        <div className="ml-auto text-right">
          <p className="text-xs text-muted-foreground">Total</p>
          <p className="text-sm font-medium">{formatPriceCents(order.total)}</p>
        </div>
      </div>

      {!isCancelled && (
        <div className="mt-6">
          <div className="flex items-center">
            {timeline.map((stage, i) => {
              const reached = i <= currentIndex;
              return (
                <div
                  key={stage}
                  className="flex flex-1 items-center last:flex-none"
                >
                  <div className="flex flex-col items-center gap-1.5">
                    <span
                      className={cn(
                        "flex h-6 w-6 items-center justify-center rounded-full border text-[10px]",
                        reached
                          ? "border-foreground bg-foreground text-background"
                          : "border-border text-muted-foreground"
                      )}
                    >
                      {reached ? <Check className="h-3 w-3" /> : i + 1}
                    </span>
                    <span
                      className={cn(
                        "text-[10px] uppercase tracking-[0.08em]",
                        reached ? "text-foreground" : "text-muted-foreground"
                      )}
                    >
                      {timelineLabels[stage]}
                    </span>
                  </div>
                  {i < timeline.length - 1 && (
                    <span
                      className={cn(
                        "mx-2 mb-5 h-px flex-1",
                        i < currentIndex ? "bg-foreground" : "bg-border"
                      )}
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
        {order.trackingCode ? (
          <p className="text-xs text-muted-foreground">
            Rastreio:{" "}
            <span className="font-medium text-foreground">
              {order.trackingCode}
            </span>
          </p>
        ) : (
          <span className="text-xs text-muted-foreground">
            Sem código de rastreio
          </span>
        )}

        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline" size="sm">
              Ver detalhes
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Pedido {order.id}</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <ul className="space-y-3">
                {order.items.map((item) => {
                  const product = getProduct(item.productId);
                  if (!product) return null;
                  return (
                    <li key={item.productId} className="flex items-center gap-3">
                      <div className="relative h-14 w-11 shrink-0 overflow-hidden rounded-sm bg-secondary">
                        <Image
                          src={product.images[0]}
                          alt={product.name}
                          fill
                          sizes="44px"
                          className="object-cover"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm">{product.name}</p>
                        <p className="text-xs text-muted-foreground">
                          Qtd: {item.quantity}
                        </p>
                      </div>
                      <p className="text-sm font-medium">
                        {formatPriceCents(item.priceAtPurchase * item.quantity)}
                      </p>
                    </li>
                  );
                })}
              </ul>

              <Separator />

              <div className="space-y-1.5 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span>{formatPriceCents(order.subtotal)}</span>
                </div>
                {order.discount > 0 && (
                  <div className="flex justify-between text-gold-dark dark:text-gold">
                    <span>Desconto</span>
                    <span>−{formatPriceCents(order.discount)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Frete</span>
                  <span>
                    {order.shipping === 0
                      ? "Grátis"
                      : formatPriceCents(order.shipping)}
                  </span>
                </div>
                <div className="flex justify-between pt-1 font-medium">
                  <span>Total</span>
                  <span>{formatPriceCents(order.total)}</span>
                </div>
              </div>

              {address && (
                <>
                  <Separator />
                  <div className="text-sm">
                    <p className="text-xs uppercase tracking-[0.12em] text-muted-foreground">
                      Entrega
                    </p>
                    <p className="mt-1.5">{address.recipient}</p>
                    <p className="text-muted-foreground">
                      {address.street}, {address.number} — {address.city}/
                      {address.state}
                    </p>
                  </div>
                </>
              )}
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
