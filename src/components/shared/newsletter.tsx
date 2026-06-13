"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.includes("@")) return;
    setSubmitted(true);
  }

  return (
    <section className="bg-secondary">
      <div className="container flex flex-col items-center py-16 text-center md:py-20">
        <p className="text-[11px] uppercase tracking-luxe text-muted-foreground">
          A Maison
        </p>
        <h2 className="mt-3 max-w-xl text-balance font-serif text-3xl md:text-4xl">
          Receba nossa curadoria semanal
        </h2>
        <p className="mt-4 max-w-md text-sm text-muted-foreground">
          Novidades, edições limitadas e histórias por trás de cada peça —
          diretamente em seu e-mail.
        </p>

        {submitted ? (
          <div className="mt-8 flex items-center gap-2 text-sm">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gold-dark text-primary-foreground dark:bg-gold dark:text-gold-foreground">
              <Check className="h-3.5 w-3.5" />
            </span>
            Inscrição confirmada. Bem-vindo à Maison.
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="mt-8 flex w-full max-w-md flex-col gap-3 sm:flex-row"
          >
            <Input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="seu@email.com"
              aria-label="Seu e-mail"
              className="bg-background sm:flex-1"
            />
            <Button type="submit" className="sm:w-auto">
              Assinar
            </Button>
          </form>
        )}
        <p className="mt-4 text-[11px] text-muted-foreground">
          Ao assinar, você concorda com nossa política de privacidade.
        </p>
      </div>
    </section>
  );
}
