import type { ProductSpec } from "@/lib/types";

export function SpecsSection({ specs }: { specs: ProductSpec[] }) {
  return (
    <section className="py-14">
      <h2 className="font-serif text-2xl md:text-3xl">Especificações</h2>
      <dl className="mt-8 max-w-2xl divide-y divide-border border-t border-border">
        {specs.map((spec) => (
          <div
            key={spec.label}
            className="grid grid-cols-2 gap-4 py-4 text-sm"
          >
            <dt className="text-muted-foreground">{spec.label}</dt>
            <dd className="font-medium">{spec.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
