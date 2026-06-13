import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="container flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <p className="text-[11px] uppercase tracking-luxe text-muted-foreground">
        Erro 404
      </p>
      <h1 className="mt-4 max-w-lg text-balance font-serif text-4xl md:text-5xl">
        Esta página não está em nossa coleção
      </h1>
      <p className="mt-5 max-w-md text-sm text-muted-foreground">
        A página que você procura pode ter sido movida ou não existe mais.
        Continue explorando nossa curadoria.
      </p>
      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <Button asChild size="lg">
          <Link href="/">Voltar à home</Link>
        </Button>
        <Button asChild size="lg" variant="outline">
          <Link href="/produtos">Explorar produtos</Link>
        </Button>
      </div>
    </div>
  );
}
