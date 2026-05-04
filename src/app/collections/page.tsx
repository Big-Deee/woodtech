import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/container";
import { PageHeader } from "@/components/page-header";
import { categories, products } from "@/lib/products";

export const metadata = {
  title: "Collections",
  description:
    "Browse Wood Tech by room — Living, Bedroom, and Storage.",
};

export default function CollectionsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Collections"
        title="Shop by room"
        intro="Each collection groups pieces by where they live. Mix across collections to build out a room or a whole project."
      />
      <Container className="py-12 md:py-16">
        <ul className="grid gap-8 md:grid-cols-3">
          {categories.map((c) => {
            const count = products.filter((p) => p.category === c.id).length;
            return (
              <li key={c.id}>
                <Link
                  href={`/collections/${c.id}`}
                  className="group block"
                >
                  <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-sand p-8">
                    <Image
                      src={c.image}
                      alt={c.label}
                      fill
                      sizes="(min-width: 768px) 32vw, 100vw"
                      className="object-contain transition duration-700 group-hover:scale-[1.03]"
                    />
                    <div className="absolute bottom-5 left-5 right-5 text-charcoal">
                      <p className="text-xs uppercase tracking-[0.22em] text-muted">
                        {count} {count === 1 ? "piece" : "pieces"}
                      </p>
                      <h2 className="mt-1 font-serif text-3xl">{c.label}</h2>
                    </div>
                  </div>
                  <p className="mt-3 text-sm text-muted">{c.blurb}</p>
                </Link>
              </li>
            );
          })}
        </ul>
      </Container>
    </>
  );
}
