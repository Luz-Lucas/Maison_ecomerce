import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { Gallery } from "@/components/product/gallery";
import { ProductInfo } from "@/components/product/product-info";
import { SpecsSection } from "@/components/product/specs-section";
import { SellerCard } from "@/components/product/seller-card";
import { PairsWith } from "@/components/product/pairs-with";
import { ReviewsSection } from "@/components/product/reviews-section";
import { RelatedProducts } from "@/components/product/related-products";
import {
  products,
  getProductBySlug,
  getProductsByIds,
  getReviewsForProduct,
  getSeller,
  getCategory,
} from "@/lib/data";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Peça não encontrada" };
  return {
    title: `${product.name} | ${product.brand}`,
    description: product.description,
    openGraph: {
      title: `${product.name} | ${product.brand}`,
      description: product.description,
      images: [product.images[0]],
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const category = getCategory(product.category);
  const seller = getSeller(product.sellerId);
  const reviews = getReviewsForProduct(product.id);
  const pairsWith = getProductsByIds(product.pairsWithIds);
  const related = getProductsByIds(product.relatedIds);

  return (
    <div className="container py-8 md:py-12">
      <Breadcrumbs
        items={[
          { label: "Início", href: "/" },
          { label: "Produtos", href: "/produtos" },
          ...(category
            ? [
                {
                  label: category.name,
                  href: `/produtos?categoria=${category.slug}`,
                },
              ]
            : []),
          { label: product.name },
        ]}
      />

      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
        <Gallery
          images={product.images}
          name={product.name}
          limitedEdition={product.limitedEdition}
        />
        <ProductInfo product={product} />
      </div>

      <SpecsSection specs={product.specs} />
      {seller && <SellerCard seller={seller} />}
      <PairsWith products={pairsWith} />
      <ReviewsSection
        reviews={reviews}
        rating={product.rating}
        reviewCount={product.reviewCount}
      />
      <RelatedProducts products={related} />
    </div>
  );
}
