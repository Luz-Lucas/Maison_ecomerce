import Image from "next/image";
import Link from "next/link";
import { img, IMAGE_POOL } from "@/lib/data";
import { SectionHeading } from "@/components/home/section-heading";
import { SectionReveal } from "@/components/home/section-reveal";

const editorials = [
  {
    title: "O escritório impecável",
    text: "Peças que traduzem autoridade silenciosa.",
    image: img(IMAGE_POOL.editorial[1]),
    href: "/produtos?categoria=relogios",
  },
  {
    title: "Noites de gala",
    text: "Brilho e presença para ocasiões memoráveis.",
    image: img(IMAGE_POOL.editorial[2]),
    href: "/produtos?categoria=joias",
  },
  {
    title: "O viajante contemporâneo",
    text: "Companheiros de jornada feitos para durar.",
    image: img(IMAGE_POOL.editorial[3]),
    href: "/produtos?categoria=viagem",
  },
];

export function EditorialCuration() {
  return (
    <section className="container py-20 md:py-28">
      <SectionReveal>
        <SectionHeading eyebrow="Editorial" title="Seleção da curadoria" />
      </SectionReveal>

      <div className="grid gap-6 md:grid-cols-3">
        {editorials.map((item, i) => (
          <SectionReveal key={item.title} delay={i * 0.08}>
            <Link href={item.href} className="group block">
              <div className="relative aspect-[3/4] overflow-hidden rounded-sm bg-secondary">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 to-transparent" />
                <div className="absolute bottom-0 p-6 text-white">
                  <h3 className="font-serif text-2xl">{item.title}</h3>
                  <p className="mt-1 text-sm text-white/80">{item.text}</p>
                </div>
              </div>
            </Link>
          </SectionReveal>
        ))}
      </div>
    </section>
  );
}
