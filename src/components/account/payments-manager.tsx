"use client";

import { useState } from "react";
import { Plus, ShieldCheck, Trash2 } from "lucide-react";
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
import { Badge } from "@/components/ui/badge";
import { mockPaymentMethods } from "@/lib/data";
import type { PaymentMethod } from "@/lib/types";

export function PaymentsManager() {
  const [methods, setMethods] = useState<PaymentMethod[]>(mockPaymentMethods);
  const [adding, setAdding] = useState(false);
  const [removing, setRemoving] = useState<PaymentMethod | null>(null);

  return (
    <div>
      <h2 className="font-serif text-2xl">Métodos de pagamento</h2>
      <p className="mt-1 text-sm text-muted-foreground">
        Gerencie os cartões salvos em sua conta.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {methods.map((method) => (
          <div
            key={method.id}
            className="flex flex-col rounded-sm border border-border p-5"
          >
            <div className="flex items-center justify-between">
              <span className="font-serif text-lg">{method.brand}</span>
              {method.isDefault && (
                <Badge variant="secondary" className="text-[10px]">
                  Padrão
                </Badge>
              )}
            </div>
            <p className="mt-3 text-sm tracking-[0.2em]">•••• {method.last4}</p>
            <p className="mt-2 text-xs text-muted-foreground">{method.holder}</p>
            <p className="text-xs text-muted-foreground">
              Validade {method.expiry}
            </p>
            <div className="mt-4 border-t border-border pt-3">
              <Button
                variant="ghost"
                size="sm"
                className="text-muted-foreground hover:text-destructive"
                onClick={() => setRemoving(method)}
              >
                <Trash2 className="h-3.5 w-3.5" /> Remover
              </Button>
            </div>
          </div>
        ))}

        <button
          type="button"
          onClick={() => setAdding(true)}
          className="flex min-h-[160px] flex-col items-center justify-center gap-3 rounded-sm border border-dashed border-border text-muted-foreground transition-colors hover:border-foreground hover:text-foreground"
        >
          <Plus className="h-6 w-6" strokeWidth={1.5} />
          <span className="text-sm">Adicionar cartão</span>
        </button>
      </div>

      <p className="mt-6 flex items-center gap-2 text-xs text-muted-foreground">
        <ShieldCheck className="h-4 w-4 shrink-0 text-gold-dark dark:text-gold" />
        Seus dados são armazenados com criptografia de ponta a ponta.
      </p>

      <Dialog open={!!removing} onOpenChange={(o) => !o && setRemoving(null)}>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle>Remover cartão</DialogTitle>
          </DialogHeader>
          <p className="text-sm text-muted-foreground">
            Deseja remover o cartão {removing?.brand} •••• {removing?.last4}?
          </p>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="ghost">Cancelar</Button>
            </DialogClose>
            <Button
              variant="destructive"
              onClick={() => {
                if (removing)
                  setMethods((prev) => prev.filter((m) => m.id !== removing.id));
                setRemoving(null);
              }}
            >
              Remover
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={adding} onOpenChange={setAdding}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Adicionar cartão</DialogTitle>
          </DialogHeader>
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <Label className="text-xs text-muted-foreground">
                Número do cartão
              </Label>
              <Input
                placeholder="0000 0000 0000 0000"
                className="mt-1.5 h-10"
              />
            </div>
            <div className="col-span-2">
              <Label className="text-xs text-muted-foreground">
                Nome impresso
              </Label>
              <Input className="mt-1.5 h-10" />
            </div>
            <div>
              <Label className="text-xs text-muted-foreground">Validade</Label>
              <Input placeholder="MM/AA" className="mt-1.5 h-10" />
            </div>
            <div>
              <Label className="text-xs text-muted-foreground">CVV</Label>
              <Input placeholder="000" className="mt-1.5 h-10" />
            </div>
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="ghost">Cancelar</Button>
            </DialogClose>
            <DialogClose asChild>
              <Button>Salvar cartão</Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
