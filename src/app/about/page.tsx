import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/container";
import { PageHeader } from "@/components/page-header";

export const metadata = {
  title: "About",
  description:
    "Wood Tech is a furniture workshop in Aburi and Accra, Ghana — building modern, classical, and custom pieces for homes, hotels, halls, and houses of worship.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title="A workshop in Aburi & Accra."
        intro="Wood Tech is a furniture workshop building modern, classical, and custom pieces for homes, hotels, halls, and houses of worship across Ghana."
      />

      <section className="bg-bone">
        <Container className="grid gap-12 py-16 md:grid-cols-12 md:gap-16 md:py-20">
          <div className="md:col-span-6">
            <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-sand p-8">
              <Image
                src="/products/cutouts/whatsapp-image-2026-04-30-at-6.11.07-pm-(4).png"
                alt="Walnut three-drawer chest from the workshop"
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-contain"
              />
            </div>
          </div>
          <div className="md:col-span-6">
            <h2 className="font-serif text-3xl text-charcoal md:text-4xl">
              Our work
            </h2>
            <div className="mt-6 space-y-5 text-base leading-relaxed text-charcoal/80 md:text-lg">
              <p>
                We build a wide range — modern walnut platform beds, fully
                upholstered diamond-tufted bedrooms, baroque sets in carved
                gilt for halls and weddings, mid-century TV cabinets, and
                custom commissions for offices, hotels, and parishes.
              </p>
              <p>
                Some pieces are kept in stock at the showroom. Most are made
                to order in our Aburi workshop. A growing share are
                commissioned for a specific room, hall, or building.
              </p>
            </div>

            <h3
              id="craft"
              className="mt-12 font-serif text-2xl text-charcoal"
            >
              How we work
            </h3>
            <ul className="mt-5 space-y-4 text-base text-charcoal/80">
              <li>
                <strong className="text-charcoal">Built, not assembled.</strong>{" "}
                Frames are joined and finished in studio — we don't flat-pack.
              </li>
              <li>
                <strong className="text-charcoal">Range by request.</strong>{" "}
                If you need it modern, we'll keep it modern. If you need it
                ornate, we carve it ornate.
              </li>
              <li>
                <strong className="text-charcoal">Honest lead times.</strong>{" "}
                Most pieces are ready in 14–28 days. Larger sets and
                commissioned work take longer; we tell you the date upfront.
              </li>
              <li>
                <strong className="text-charcoal">Delivery anywhere in Ghana.</strong>{" "}
                Local delivery in Accra and Aburi, freight nationwide.
              </li>
            </ul>
          </div>
        </Container>
      </section>

      <section className="border-t border-hairline bg-cream">
        <Container className="flex flex-col items-start justify-between gap-6 py-14 md:flex-row md:items-center md:py-20">
          <h2 className="font-serif text-3xl text-charcoal md:text-4xl">
            Have a piece in mind?
          </h2>
          <div className="flex flex-col gap-3 sm:flex-row">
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
              Start a custom project
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
