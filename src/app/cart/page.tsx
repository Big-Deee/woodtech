import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { Container } from "@/components/container";
import { PageHeader } from "@/components/page-header";

export const metadata = {
  title: "Cart",
};

export default function CartPage() {
  return (
    <>
      <PageHeader title="Your cart" eyebrow="Cart" />
      <Container className="py-16 md:py-24">
        <div className="mx-auto max-w-md text-center">
          <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-sand text-walnut">
            <ShoppingBag className="h-6 w-6" />
          </span>
          <h2 className="mt-6 font-serif text-2xl text-charcoal">
            Your cart is empty
          </h2>
          <p className="mt-3 text-sm text-muted">
            Browse the collection or start a custom project — we'll keep your
            cart and lead times together at checkout.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link
              href="/shop"
              className="inline-flex h-12 items-center justify-center rounded-full bg-walnut px-7 text-sm font-medium text-cream transition hover:bg-charcoal"
            >
              Shop the collection
            </Link>
            <Link
              href="/custom"
              className="inline-flex h-12 items-center justify-center rounded-full border border-charcoal/20 px-7 text-sm font-medium text-charcoal transition hover:bg-sand/60"
            >
              Request custom work
            </Link>
          </div>
        </div>
      </Container>
    </>
  );
}
