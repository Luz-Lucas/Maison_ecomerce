"use client";

import { useEffect, useState } from "react";
import { Pencil, Package, Heart, MapPin } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogClose,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useWishlistStore } from "@/store/wishlist-store";
import { mockUser, mockAddresses, mockOrders } from "@/lib/data";
import { formatDate } from "@/lib/utils";

export function ProfileOverview() {
  const wishlistCount = useWishlistStore((s) => s.productIds.length);
  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => setMounted(true), []);

  const ongoing = mockOrders.filter(
    (o) => o.status === "enviado" || o.status === "preparando"
  ).length;
  const defaultAddress = mockAddresses.find((a) => a.isDefault);

  const stats = [
    { icon: Package, label: "Pedidos em andamento", value: ongoing },
    { icon: Heart, label: "Favoritos", value: mounted ? wishlistCount : 0 },
    {
      icon: MapPin,
      label: "Endereço padrão",
      value: defaultAddress ? `${defaultAddress.city}/${defaultAddress.state}` : "—",
    },
  ];

  return (
    <div className="space-y-8">
      <div className="rounded-sm border border-border p-6">
        <div className="flex items-start justify-between">
          <div>
            <h2 className="font-serif text-xl">{mockUser.name}</h2>
            <p className="mt-2 text-sm text-muted-foreground">{mockUser.email}</p>
            <p className="text-sm text-muted-foreground">{mockUser.phone}</p>
            <p className="mt-3 text-xs text-muted-foreground">
              Membro desde {formatDate(mockUser.memberSince)}
            </p>
          </div>
          <Button variant="outline" size="sm" onClick={() => setOpen(true)}>
            <Pencil className="h-3.5 w-3.5" /> Editar
          </Button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {stats.map(({ icon: Icon, label, value }) => (
          <div key={label} className="rounded-sm border border-border p-5">
            <Icon className="h-5 w-5 text-muted-foreground" strokeWidth={1.5} />
            <p className="mt-4 font-serif text-2xl">{value}</p>
            <p className="mt-1 text-xs text-muted-foreground">{label}</p>
          </div>
        ))}
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Editar perfil</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label className="text-xs text-muted-foreground">Nome</Label>
              <Input defaultValue={mockUser.name} className="mt-1.5" />
            </div>
            <div>
              <Label className="text-xs text-muted-foreground">E-mail</Label>
              <Input defaultValue={mockUser.email} className="mt-1.5" />
            </div>
            <div>
              <Label className="text-xs text-muted-foreground">Telefone</Label>
              <Input defaultValue={mockUser.phone} className="mt-1.5" />
            </div>
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="ghost">Cancelar</Button>
            </DialogClose>
            <DialogClose asChild>
              <Button>Salvar alterações</Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
