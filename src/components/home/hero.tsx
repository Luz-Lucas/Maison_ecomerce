import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { img, IMAGE_POOL } from "@/lib/data";

export function Hero() {
  return (
    <section className="relative flex h-[82vh] min-h-[560px] items-center overflow-hidden">
      <Image
        src={img(IMAGE_POOL.editorial[0], 2000)}
        alt="Coleção Outono 2026"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/35 to-transparent" />

      <div className="container relative">
        <div className="max-w-2xl text-white">
          <p className="text-[11px] uppercase tracking-luxe text-white/80">
            Coleção Outono 2026
          </p>
          <h1 className="mt-5 text-balance font-serif text-5xl leading-[1.05] md:text-6xl lg:text-7xl">
            O extraordinário não se encontra. Se reconhece.
          </h1>
          <p className="mt-6 max-w-lg text-base text-white/85 md:text-lg">
            Uma curadoria de peças autênticas para quem entende que o verdadeiro
            luxo está nos detalhes.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Button asChild size="lg">
              <Link href="/produtos">Explorar a coleção</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white/40 bg-transparent text-white hover:bg-white hover:text-black"
            >
              <Link href="/produtos?ordenar=novidades">Novidades</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
