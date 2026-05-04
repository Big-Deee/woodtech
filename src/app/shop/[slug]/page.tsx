import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ChevronRight } from "lucide-react";
import { Container } from "@/components/container";
import { ProductCard } from "@/components/product-card";
import { StatusPill } from "@/components/status-pill";
import {
  findProduct,
  formatPrice,
  products,
  readyText,
} from "@/lib/products";

type Params = Promise<{ slug: string }>;

export async function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Params }) {
  const { slug } = await params;
  const product = findProduct(slug);
  if (!product) return { title: "Product not found" };
  return {
    title: product.name,
    description: product.description,
  };
}

export default async function ProductPage({ params }: { params: Params }) {
  const { slug } = await params;
  const product = findProduct(slug);
  if (!product) notFound();

  const related = products
    .filter((p) => p.slug !== product.slug && p.category === product.category)
    .slice(0, 4);

  return (
    <>
      <Container className="pt-6 md:pt-10">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1 text-xs text-muted"
        >
          <Link href="/" className="hover:text-walnut">
            Home
          </Link>
          <ChevronRight className="h-3 w-3" />
          <Link href="/shop" className="hover:text-walnut">
            Shop
          </Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-charcoal">{product.name}</span>
        </nav>
      </Container>

      <Container className="grid gap-10 pb-12 pt-6 md:grid-cols-12 md:gap-12 md:pb-20 md:pt-10">
        <div className="md:col-span-7">
          <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-sand p-8 md:aspect-[5/6] md:p-12">
            <Image
              src={product.image}
              alt={product.name}
              fill
              priority
              sizes="(min-width: 768px) 55vw, 100vw"
              className="object-contain"
            />
          </div>
        </div>

        <div className="md:col-span-5">
          <div className="md:sticky md:top-28">
            <StatusPill status={product.status} />
            <h1 className="mt-4 font-serif text-3xl leading-tight text-charcoal md:text-4xl">
              {product.name}
            </h1>
            <p className="mt-2 text-sm text-muted">{product.tagline}</p>
            <p className="mt-6 text-2xl font-medium text-charcoal">
              {formatPrice(product.price, product.currency)}
            </p>
            <p className="mt-1 text-xs uppercase tracking-[0.18em] text-walnut">
              {readyText(product)}
            </p>

            <p className="mt-6 text-base leading-relaxed text-charcoal/80">
              {product.description}
            </p>

            <div className="mt-8 flex flex-col gap-3">
              <button
                type="button"
                className="inline-flex h-12 items-center justify-center rounded-full bg-walnut px-7 text-sm font-medium text-cream transition hover:bg-charcoal"
              >
                {product.status === "preorder"
                  ? "Preorder now"
                  : product.status === "made_to_order"
                    ? "Start order"
                    : "Add to cart"}
              </button>
              <Link
                href="/custom"
                className="inline-flex h-12 items-center justify-center rounded-full border border-charcoal/20 px-7 text-sm font-medium text-charcoal transition hover:bg-sand/60"
              >
                Need a different size or finish?
              </Link>
            </div>

            <dl className="mt-10 grid grid-cols-2 gap-y-4 border-t border-hairline pt-6 text-sm">
              <Spec label="Material" value={product.material} />
              <Spec label="Finish" value={product.finish} />
              {product.dimensions ? (
                <Spec label="Dimensions" value={product.dimensions} />
              ) : null}
              <Spec label="Collection" value={product.collection} />
              <Spec label="Lead time" value={readyText(product)} />
            </dl>

            <div className="mt-8 rounded-lg border border-hairline bg-cream p-5 text-sm text-charcoal/80">
              <p className="font-medium text-charcoal">Delivery</p>
              <p className="mt-2">
                Local delivery in Accra and Aburi; nationwide across Ghana via
                insured freight. Pickup from the studio is welcome by
                appointment.
              </p>
            </div>
          </div>
        </div>
      </Container>

      {/* Sticky mobile CTA */}
      <div className="sticky bottom-0 z-30 border-t border-hairline bg-bone/95 backdrop-blur md:hidden">
        <Container className="flex items-center justify-between gap-3 py-3">
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-charcoal">
              {product.name}
            </p>
            <p className="text-xs text-walnut">
              {formatPrice(product.price, product.currency)} ·{" "}
              {readyText(product)}
            </p>
          </div>
          <button
            type="button"
            className="inline-flex h-11 shrink-0 items-center justify-center rounded-full bg-walnut px-5 text-sm font-medium text-cream"
          >
            {product.status === "in_stock" ? "Add" : "Order"}
          </button>
        </Container>
      </div>

      {related.length > 0 ? (
        <section className="border-t border-hairline bg-bone">
          <Container className="py-16 md:py-20">
            <div className="flex items-end justify-between">
              <h2 className="font-serif text-2xl text-charcoal md:text-3xl">
                You might also like
              </h2>
              <Link
                href="/shop"
                className="hidden text-sm text-walnut hover:text-charcoal md:inline-flex md:items-center md:gap-1"
              >
                Shop all <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4 md:gap-x-6">
              {related.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          </Container>
        </section>
      ) : null}
    </>
  );
}

function Spec({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs uppercase tracking-[0.14em] text-muted">
        {label}
      </dt>
      <dd className="mt-1 text-sm text-charcoal">{value}</dd>
    </div>
  );
}
