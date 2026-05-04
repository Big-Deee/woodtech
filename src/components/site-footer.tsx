import Link from "next/link";
import { footerNav } from "@/lib/nav";
import { Wordmark } from "./wordmark";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-hairline bg-cream">
      <div className="mx-auto w-full max-w-7xl px-5 py-16 md:px-8 md:py-20">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Wordmark className="h-7" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">
              Custom furniture from a workshop in Aburi and Accra, Ghana.
              Modern, classical, and built to your specification — for homes,
              halls, and houses of worship.
            </p>
            <form
              className="mt-8 flex max-w-sm items-center gap-2 border-b border-hairline pb-3"
              action="/api/subscribe"
              method="post"
            >
              <input
                type="email"
                name="email"
                required
                placeholder="Email for new pieces and lead-time updates"
                className="w-full bg-transparent text-sm placeholder:text-muted focus:outline-none"
              />
              <button
                type="submit"
                className="text-sm font-medium tracking-wide text-walnut hover:text-charcoal"
              >
                Subscribe
              </button>
            </form>
          </div>

          <div className="grid grid-cols-2 gap-8 md:col-span-7 md:grid-cols-3">
            {footerNav.map((group) => (
              <div key={group.title}>
                <h3 className="text-xs font-medium uppercase tracking-[0.18em] text-charcoal/60">
                  {group.title}
                </h3>
                <ul className="mt-4 space-y-3">
                  {group.items.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="text-sm text-charcoal/80 hover:text-walnut transition"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-hairline pt-8 text-xs text-muted md:flex-row md:items-center">
          <p>© {new Date().getFullYear()} Wood Tech. All work handcrafted.</p>
          <div className="flex gap-6">
            <Link href="/faq" className="hover:text-walnut">
              Delivery & lead times
            </Link>
            <Link href="/privacy" className="hover:text-walnut">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-walnut">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
