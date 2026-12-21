import { Suspense } from "react";
import type { Metadata } from "next";
import { ProductsView } from "@/components/listing/products-view";

export const metadata: Metadata = {
  title: "Produtos",
  description:
    "Explore a coleção da MAISON — peças de luxo autenticadas e selecionadas pela nossa curadoria.",
};

export default function ProductsPage() {
  return (
    <Suspense fallback={null}>
      <ProductsView />
    </Suspense>
  );
}
