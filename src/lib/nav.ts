export type NavItem = {
  label: string;
  href: string;
};

export const primaryNav: NavItem[] = [
  { label: "Shop", href: "/shop" },
  { label: "Collections", href: "/collections" },
  { label: "Custom Orders", href: "/custom" },
  { label: "About", href: "/about" },
];

export const footerNav: { title: string; items: NavItem[] }[] = [
  {
    title: "Shop",
    items: [
      { label: "All furniture", href: "/shop" },
      { label: "Living", href: "/collections/living" },
      { label: "Bedroom", href: "/collections/bedroom" },
      { label: "Storage", href: "/collections/storage" },
    ],
  },
  {
    title: "Studio",
    items: [
      { label: "About Wood Tech", href: "/about" },
      { label: "Materials & craftsmanship", href: "/about#craft" },
      { label: "Custom orders", href: "/custom" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Help",
    items: [
      { label: "FAQ", href: "/faq" },
      { label: "Delivery & lead times", href: "/faq#delivery" },
      { label: "Care guide", href: "/faq#care" },
      { label: "Returns", href: "/faq#returns" },
    ],
  },
];
