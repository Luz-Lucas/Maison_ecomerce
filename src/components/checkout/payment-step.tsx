"use client";

import { useState } from "react";
import { Copy, Check, CreditCard, QrCode, FileText } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { SecurityBadges } from "@/components/checkout/security-badges";
import { formatPriceCents } from "@/lib/utils";

export type PaymentMethodType = "cartao" | "pix" | "boleto";

interface PaymentStepProps {
  total: number;
  method: PaymentMethodType;
  onChangeMethod: (m: PaymentMethodType) => void;
  onBack: () => void;
  onContinue: () => void;
}

function formatCardNumber(value: string) {
  return value
    .replace(/\D/g, "")
    .slice(0, 16)
    .replace(/(.{4})/g, "$1 ")
    .trim();
}

export function PaymentStep({
  total,
  method,
  onChangeMethod,
  onBack,
  onContinue,
}: PaymentStepProps) {
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [copied, setCopied] = useState(false);
  const pixCode = "00020126MAISON5402BR5910LUXO8730520400005303986";

  const installments = Array.from({ length: 10 }, (_, i) => i + 1);

  return (
    <div>
      <h2 className="font-serif text-2xl">Pagamento</h2>

      <Tabs
        value={method}
        onValueChange={(v) => onChangeMethod(v as PaymentMethodType)}
        className="mt-6"
      >
        <TabsList className="w-full justify-start gap-6">
          <TabsTrigger value="cartao" className="gap-2">
            <CreditCard className="h-4 w-4" /> Cartão
          </TabsTrigger>
          <TabsTrigger value="pix" className="gap-2">
            <QrCode className="h-4 w-4" /> Pix
          </TabsTrigger>
          <TabsTrigger value="boleto" className="gap-2">
            <FileText className="h-4 w-4" /> Boleto
          </TabsTrigger>
        </TabsList>

        <TabsContent value="cartao">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <Label className="text-xs text-muted-foreground">
                Número do cartão
              </Label>
              <Input
                value={cardNumber}
                onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                placeholder="0000 0000 0000 0000"
                inputMode="numeric"
                className="mt-1.5 h-11"
              />
            </div>
            <div className="col-span-2">
              <Label className="text-xs text-muted-foreground">
                Nome impresso no cartão
              </Label>
              <Input className="mt-1.5 h-11" placeholder="Como está no cartão" />
            </div>
            <div>
              <Label className="text-xs text-muted-foreground">Validade</Label>
              <Input
                value={expiry}
                onChange={(e) => {
                  const digits = e.target.value.replace(/\D/g, "").slice(0, 4);
                  setExpiry(
                    digits.length > 2
                      ? `${digits.slice(0, 2)}/${digits.slice(2)}`
                      : digits
                  );
                }}
                placeholder="MM/AA"
                inputMode="numeric"
                className="mt-1.5 h-11"
              />
            </div>
            <div>
              <Label className="text-xs text-muted-foreground">CVV</Label>
              <Input
                placeholder="000"
                inputMode="numeric"
                maxLength={4}
                className="mt-1.5 h-11"
              />
            </div>
            <div className="col-span-2">
              <Label className="text-xs text-muted-foreground">Parcelas</Label>
              <Select defaultValue="10">
                <SelectTrigger className="mt-1.5 h-11">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {installments.map((n) => (
                    <SelectItem key={n} value={String(n)}>
                      {n}x de {formatPriceCents(total / n)} sem juros
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="pix">
          <div className="flex flex-col items-center rounded-sm border border-border p-8 text-center">
            <PixQrPlaceholder />
            <p className="mt-6 text-sm font-medium">Aprovação imediata</p>
            <p className="mt-1 max-w-xs text-xs text-muted-foreground">
              Escaneie o QR Code com o app do seu banco ou copie o código abaixo.
            </p>
            <div className="mt-5 flex w-full max-w-sm items-center gap-2 rounded-sm bg-secondary p-2">
              <span className="flex-1 truncate px-2 text-xs text-muted-foreground">
                {pixCode}
              </span>
              <Button
                variant="outline"
                size="sm"
                className="h-8 shrink-0"
                onClick={() => {
                  navigator.clipboard?.writeText(pixCode);
                  setCopied(true);
                  setTimeout(() => setCopied(false), 2000);
                }}
              >
                {copied ? (
                  <Check className="h-3.5 w-3.5" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
                {copied ? "Copiado" : "Copiar"}
              </Button>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="boleto">
          <div className="rounded-sm border border-border p-8 text-center">
            <FileText
              className="mx-auto h-10 w-10 text-muted-foreground"
              strokeWidth={1}
            />
            <p className="mt-4 text-sm font-medium">
              Boleto bancário
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Compensação em até 2 dias úteis. O boleto será gerado após a
              confirmação do pedido.
            </p>
          </div>
        </TabsContent>
      </Tabs>

      <div className="mt-8 flex gap-3">
        <Button variant="ghost" size="lg" onClick={onBack}>
          Voltar
        </Button>
        <Button size="lg" className="flex-1" onClick={onContinue}>
          Revisar pedido
        </Button>
      </div>

      <SecurityBadges />
    </div>
  );
}

function PixQrPlaceholder() {
  // Padrão de QR estático e determinístico (decorativo).
  const cells = Array.from({ length: 144 }, (_, i) => {
    const x = i % 12;
    const y = Math.floor(i / 12);
    const filled = (x * 7 + y * 13 + x * y) % 3 === 0;
    return { i, filled };
  });
  return (
    <div className="grid h-40 w-40 grid-cols-12 gap-px rounded-sm border border-border bg-background p-2">
      {cells.map(({ i, filled }) => (
        <span
          key={i}
          className={filled ? "bg-foreground" : "bg-transparent"}
        />
      ))}
    </div>
  );
}
