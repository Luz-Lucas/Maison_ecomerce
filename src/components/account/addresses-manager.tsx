"use client";

import { useState } from "react";
import { Plus, Pencil, Trash2 } from "lucide-react";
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
import { mockAddresses } from "@/lib/data";
import type { Address } from "@/lib/types";

export function AddressesManager() {
  const [addresses, setAddresses] = useState<Address[]>(mockAddresses);
  const [removing, setRemoving] = useState<Address | null>(null);
  const [editing, setEditing] = useState<Address | null>(null);
  const [adding, setAdding] = useState(false);

  function confirmRemove() {
    if (removing) {
      setAddresses((prev) => prev.filter((a) => a.id !== removing.id));
      setRemoving(null);
    }
  }

  return (
    <div>
      <h2 className="font-serif text-2xl">Endereços</h2>
      <p className="mt-1 text-sm text-muted-foreground">
        Gerencie seus endereços de entrega.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {addresses.map((address) => (
          <div
            key={address.id}
            className="flex flex-col rounded-sm border border-border p-5"
          >
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium">{address.label}</span>
              {address.isDefault && (
                <Badge variant="secondary" className="text-[10px]">
                  Padrão
                </Badge>
              )}
            </div>
            <p className="mt-2 text-sm text-muted-foreground">
              {address.recipient}
            </p>
            <p className="text-sm text-muted-foreground">
              {address.street}, {address.number}
              {address.complement ? ` — ${address.complement}` : ""}
            </p>
            <p className="text-sm text-muted-foreground">
              {address.neighborhood}, {address.city}/{address.state}
            </p>
            <p className="text-sm text-muted-foreground">{address.zipCode}</p>

            <div className="mt-4 flex gap-1 border-t border-border pt-3">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setEditing(address)}
              >
                <Pencil className="h-3.5 w-3.5" /> Editar
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="text-muted-foreground hover:text-destructive"
                onClick={() => setRemoving(address)}
              >
                <Trash2 className="h-3.5 w-3.5" /> Remover
              </Button>
            </div>
          </div>
        ))}

        <button
          type="button"
          onClick={() => setAdding(true)}
          className="flex min-h-[180px] flex-col items-center justify-center gap-3 rounded-sm border border-dashed border-border text-muted-foreground transition-colors hover:border-foreground hover:text-foreground"
        >
          <Plus className="h-6 w-6" strokeWidth={1.5} />
          <span className="text-sm">Adicionar novo endereço</span>
        </button>
      </div>

      {/* Remover */}
      <Dialog open={!!removing} onOpenChange={(o) => !o && setRemoving(null)}>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle>Remover endereço</DialogTitle>
          </DialogHeader>
          <p className="text-sm text-muted-foreground">
            Tem certeza de que deseja remover o endereço “{removing?.label}”?
          </p>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="ghost">Cancelar</Button>
            </DialogClose>
            <Button variant="destructive" onClick={confirmRemove}>
              Remover
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Adicionar / Editar */}
      <Dialog
        open={adding || !!editing}
        onOpenChange={(o) => {
          if (!o) {
            setAdding(false);
            setEditing(null);
          }
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {editing ? "Editar endereço" : "Novo endereço"}
            </DialogTitle>
          </DialogHeader>
          <div className="grid grid-cols-2 gap-4">
            <AddrField label="Identificação" defaultValue={editing?.label} className="col-span-2" />
            <AddrField label="Destinatário" defaultValue={editing?.recipient} className="col-span-2" />
            <AddrField label="CEP" defaultValue={editing?.zipCode} />
            <AddrField label="Número" defaultValue={editing?.number} />
            <AddrField label="Rua" defaultValue={editing?.street} className="col-span-2" />
            <AddrField label="Bairro" defaultValue={editing?.neighborhood} />
            <AddrField label="Cidade" defaultValue={editing?.city} />
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="ghost">Cancelar</Button>
            </DialogClose>
            <DialogClose asChild>
              <Button>Salvar</Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function AddrField({
  label,
  defaultValue,
  className = "",
}: {
  label: string;
  defaultValue?: string;
  className?: string;
}) {
  return (
    <div className={className}>
      <Label className="text-xs text-muted-foreground">{label}</Label>
      <Input defaultValue={defaultValue} className="mt-1.5 h-10" />
    </div>
  );
}
