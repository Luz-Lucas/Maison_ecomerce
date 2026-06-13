import Image from "next/image";
import Link from "next/link";
import { categories } from "@/lib/data";
import { SectionHeading } from "@/components/home/section-heading";
import { SectionReveal } from "@/components/home/section-reveal";

export function CategoryShowcase() {
  const featured = categories.filter((c) => c.featured).slice(0, 4);
  const [first, ...rest] = featured;

  return (
    <section className="container py-20 md:py-28">
      <SectionReveal>
        <SectionHeading
          eyebrow="Curadoria"
          title="Categorias em destaque"
          linkHref="/produtos"
          linkLabel="Ver todas"
        />
      </SectionReveal>

      <SectionReveal>
        <div className="grid gap-5 md:grid-cols-2">
          {first && (
            <CategoryCard category={first} className="md:row-span-2 md:aspect-auto" tall />
          )}
          <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
            {rest.map((category) => (
              <CategoryCard key={category.slug} category={category} />
            ))}
          </div>
        </div>
      </SectionReveal>
    </section>
  );
}

function CategoryCard({
  category,
  className = "",
  tall = false,
}: {
  category: (typeof categories)[number];
  className?: string;
  tall?: boolean;
}) {
  return (
    <Link
      href={`/produtos?categoria=${category.slug}`}
      className={`group relative block overflow-hidden rounded-sm bg-secondary ${
        tall ? "h-full min-h-[300px]" : "aspect-[4/3]"
      } ${className}`}
    >
      <Image
        src={category.image}
        alt={category.name}
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
      <div className="absolute bottom-0 left-0 p-6 text-white md:p-8">
        <h3 className="font-serif text-2xl md:text-3xl">{category.name}</h3>
        <p className="mt-1 max-w-xs text-sm text-white/80">
          {category.description}
        </p>
        <span className="mt-4 inline-block text-[11px] uppercase tracking-luxe text-white/90">
          Descobrir →
        </span>
      </div>
    </Link>
  );
}
