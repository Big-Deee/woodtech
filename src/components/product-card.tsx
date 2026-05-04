import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/products";
import { formatPrice, readyText } from "@/lib/products";
import { StatusPill } from "./status-pill";

type Props = {
  product: Product;
  priority?: boolean;
};

export function ProductCard({ product, priority }: Props) {
  return (
    <Link href={`/shop/${product.slug}`} className="group flex flex-col">
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg bg-sand p-6">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          priority={priority}
          className="object-contain p-2 transition duration-700 ease-out group-hover:scale-[1.03]"
        />
        <div className="absolute left-3 top-3">
          <StatusPill status={product.status} />
        </div>
      </div>
      <div className="mt-4 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="font-serif text-lg leading-tight text-charcoal">
            {product.name}
          </h3>
          <p className="mt-1 truncate text-sm text-muted">{product.tagline}</p>
        </div>
        <div className="shrink-0 text-right">
          <p className="text-sm font-medium text-charcoal">
            {formatPrice(product.price, product.currency)}
          </p>
        </div>
      </div>
      <p className="mt-2 text-xs uppercase tracking-[0.14em] text-walnut/80">
        {readyText(product)}
      </p>
    </Link>
  );
}
