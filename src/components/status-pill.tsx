import type { ProductStatus } from "@/lib/products";
import { statusLabel } from "@/lib/products";

const styles: Record<ProductStatus, string> = {
  in_stock: "bg-olive/10 text-olive ring-olive/20",
  made_to_order: "bg-walnut/10 text-walnut ring-walnut/20",
  preorder: "bg-charcoal/10 text-charcoal ring-charcoal/15",
};

type Props = {
  status: ProductStatus;
  className?: string;
};

export function StatusPill({ status, className }: Props) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-medium tracking-wide ring-1 ring-inset ${styles[status]} ${className ?? ""}`}
    >
      {statusLabel(status)}
    </span>
  );
}
