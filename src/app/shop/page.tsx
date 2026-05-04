import { Container } from "@/components/container";
import { PageHeader } from "@/components/page-header";
import { ProductCard } from "@/components/product-card";
import { categories, products } from "@/lib/products";
import Link from "next/link";

export const metadata = {
  title: "Shop",
  description:
    "Living, bedroom, and storage furniture from Wood Tech — modern, classical, and made-to-order.",
};

export default async function ShopPage({
  searchParams,
}: {
  searchParams?: Promise<{ category?: string; status?: string }>;
}) {
  const params = (await searchParams) ?? {};
  const filtered = products.filter((p) => {
    if (params.category && p.category !== params.category) return false;
    if (params.status && p.status !== params.status) return false;
    return true;
  });

  return (
    <>
      <PageHeader
        eyebrow="The collection"
        title="All pieces"
        intro="Living, bedroom, and storage furniture — modern and classical, mostly made-to-order. Every product shows a clear build window."
      />
      <Container className="py-10 md:py-14">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <nav className="flex flex-wrap gap-2" aria-label="Filter by category">
            <FilterChip label="All" href="/shop" active={!params.category} />
            {categories.map((c) => (
              <FilterChip
                key={c.id}
                label={c.label}
                href={`/shop?category=${c.id}`}
                active={params.category === c.id}
              />
            ))}
          </nav>
          <nav
            className="flex flex-wrap gap-2"
            aria-label="Filter by availability"
          >
            <FilterChip
              label="Any"
              href={`/shop${params.category ? `?category=${params.category}` : ""}`}
              active={!params.status}
              compact
            />
            {(["in_stock", "made_to_order", "preorder"] as const).map((s) => {
              const params2 = new URLSearchParams();
              if (params.category) params2.set("category", params.category);
              params2.set("status", s);
              return (
                <FilterChip
                  key={s}
                  label={
                    s === "in_stock"
                      ? "In stock"
                      : s === "made_to_order"
                        ? "Made to order"
                        : "Preorder"
                  }
                  href={`/shop?${params2.toString()}`}
                  active={params.status === s}
                  compact
                />
              );
            })}
          </nav>
        </div>

        {filtered.length === 0 ? (
          <p className="mt-16 text-center text-muted">
            No pieces match those filters yet.
          </p>
        ) : (
          <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4">
            {filtered.map((p, i) => (
              <ProductCard key={p.slug} product={p} priority={i < 4} />
            ))}
          </div>
        )}
      </Container>
    </>
  );
}

function FilterChip({
  label,
  href,
  active,
  compact,
}: {
  label: string;
  href: string;
  active?: boolean;
  compact?: boolean;
}) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center rounded-full border ${
        compact ? "px-3 py-1 text-xs" : "px-4 py-1.5 text-sm"
      } transition ${
        active
          ? "border-walnut bg-walnut text-cream"
          : "border-hairline text-charcoal hover:border-walnut/40"
      }`}
    >
      {label}
    </Link>
  );
}
