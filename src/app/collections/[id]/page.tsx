import { notFound } from "next/navigation";
import { Container } from "@/components/container";
import { PageHeader } from "@/components/page-header";
import { ProductCard } from "@/components/product-card";
import { categories, products, type ProductCategory } from "@/lib/products";

type Params = Promise<{ id: string }>;

export async function generateStaticParams() {
  return categories.map((c) => ({ id: c.id }));
}

export async function generateMetadata({ params }: { params: Params }) {
  const { id } = await params;
  const cat = categories.find((c) => c.id === id);
  if (!cat) return { title: "Collection not found" };
  return {
    title: cat.label,
    description: cat.blurb,
  };
}

export default async function CollectionPage({ params }: { params: Params }) {
  const { id } = await params;
  const cat = categories.find((c) => c.id === id);
  if (!cat) notFound();

  const items = products.filter((p) => p.category === (id as ProductCategory));

  return (
    <>
      <PageHeader eyebrow="Collection" title={cat.label} intro={cat.blurb} />
      <Container className="py-12 md:py-16">
        {items.length === 0 ? (
          <p className="text-muted">No pieces in this collection yet.</p>
        ) : (
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4">
            {items.map((p, i) => (
              <ProductCard key={p.slug} product={p} priority={i < 4} />
            ))}
          </div>
        )}
      </Container>
    </>
  );
}
