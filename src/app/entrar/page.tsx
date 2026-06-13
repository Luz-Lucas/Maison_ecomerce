"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ShieldCheck, Lock } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";

export default function SignInPage() {
  const router = useRouter();

  function handleAuth(e: React.FormEvent) {
    e.preventDefault();
    router.push("/conta");
  }

  return (
    <div className="container flex flex-col items-center py-16 md:py-24">
      <Link
        href="/"
        className="font-serif text-2xl tracking-[0.3em]"
        aria-label="MAISON"
      >
        MAISON
      </Link>

      <div className="mt-10 w-full max-w-md">
        <Tabs defaultValue="entrar">
          <TabsList className="w-full justify-center gap-8">
            <TabsTrigger value="entrar">Entrar</TabsTrigger>
            <TabsTrigger value="cadastro">Criar conta</TabsTrigger>
          </TabsList>

          <TabsContent value="entrar">
            <form onSubmit={handleAuth} className="space-y-4">
              <div>
                <Label htmlFor="login-email" className="text-xs text-muted-foreground">
                  E-mail
                </Label>
                <Input
                  id="login-email"
                  type="email"
                  required
                  className="mt-1.5"
                  placeholder="seu@email.com"
                />
              </div>
              <div>
                <Label htmlFor="login-senha" className="text-xs text-muted-foreground">
                  Senha
                </Label>
                <Input
                  id="login-senha"
                  type="password"
                  required
                  className="mt-1.5"
                  placeholder="••••••••"
                />
              </div>
              <Button type="submit" size="lg" className="w-full">
                Entrar
              </Button>
              <p className="text-center">
                <Link
                  href="#"
                  className="text-xs text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
                >
                  Esqueci minha senha
                </Link>
              </p>
            </form>
          </TabsContent>

          <TabsContent value="cadastro">
            <form onSubmit={handleAuth} className="space-y-4">
              <div>
                <Label htmlFor="reg-nome" className="text-xs text-muted-foreground">
                  Nome completo
                </Label>
                <Input id="reg-nome" required className="mt-1.5" />
              </div>
              <div>
                <Label htmlFor="reg-email" className="text-xs text-muted-foreground">
                  E-mail
                </Label>
                <Input
                  id="reg-email"
                  type="email"
                  required
                  className="mt-1.5"
                  placeholder="seu@email.com"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label htmlFor="reg-senha" className="text-xs text-muted-foreground">
                    Senha
                  </Label>
                  <Input id="reg-senha" type="password" required className="mt-1.5" />
                </div>
                <div>
                  <Label
                    htmlFor="reg-confirma"
                    className="text-xs text-muted-foreground"
                  >
                    Confirmar
                  </Label>
                  <Input
                    id="reg-confirma"
                    type="password"
                    required
                    className="mt-1.5"
                  />
                </div>
              </div>
              <Label className="flex cursor-pointer items-center gap-2.5 font-normal">
                <Checkbox required />
                <span className="text-xs text-muted-foreground">
                  Aceito os termos de uso e a política de privacidade.
                </span>
              </Label>
              <Button type="submit" size="lg" className="w-full">
                Criar conta
              </Button>
            </form>
          </TabsContent>
        </Tabs>

        <div className="mt-8 flex items-center justify-center gap-6 text-[11px] text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <Lock className="h-3.5 w-3.5" /> Dados protegidos
          </span>
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="h-3.5 w-3.5" /> Compra segura
          </span>
        </div>
      </div>
    </div>
  );
}
