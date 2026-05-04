import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Crown, Hammer, Ruler, Truck } from "lucide-react";
import { Container } from "@/components/container";
import { ProductCard } from "@/components/product-card";
import { categories, featuredProducts } from "@/lib/products";

export default function HomePage() {
  return (
    <>
      <Hero />
      <CategoryStrip />
      <FeaturedProducts />
      <WhyWoodTech />
      <CustomProcess />
      <Testimonials />
      <FinalCTA />
    </>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden bg-bone">
      <Container className="grid items-center gap-10 pb-12 pt-10 md:grid-cols-12 md:gap-16 md:pb-24 md:pt-20">
        <div className="md:col-span-6 lg:col-span-5">
          <p className="text-xs uppercase tracking-[0.22em] text-walnut">
            Aburi · Accra · Ghana
          </p>
          <h1 className="mt-4 font-serif text-[2.5rem] leading-[1.05] tracking-tight text-charcoal md:text-6xl lg:text-7xl">
            Furniture for the
            <br />
            <span className="italic">rooms that matter.</span>
          </h1>
          <p className="mt-6 max-w-md text-base leading-relaxed text-muted md:text-lg">
            Custom-built living, bedroom, and storage pieces — modern, classical,
            and made-to-order — for homes, hotels, halls, and houses of
            worship.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/shop"
              className="inline-flex h-12 items-center justify-center rounded-full bg-walnut px-7 text-sm font-medium text-cream transition hover:bg-charcoal"
            >
              Shop the collection
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
            <Link
              href="/custom"
              className="inline-flex h-12 items-center justify-center rounded-full border border-charcoal/20 px-7 text-sm font-medium text-charcoal transition hover:bg-sand/60"
            >
              Request custom work
            </Link>
          </div>
          <dl className="mt-10 grid grid-cols-3 gap-6 border-t border-hairline pt-6 text-xs">
            <div>
              <dt className="text-muted">Lead time</dt>
              <dd className="mt-1 font-medium text-charcoal">14–28 days</dd>
            </div>
            <div>
              <dt className="text-muted">Built in</dt>
              <dd className="mt-1 font-medium text-charcoal">Aburi studio</dd>
            </div>
            <div>
              <dt className="text-muted">Made for</dt>
              <dd className="mt-1 font-medium text-charcoal">Home & venue</dd>
            </div>
          </dl>
        </div>

        <div className="md:col-span-6 lg:col-span-7">
          <div className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-sand p-6 md:aspect-[5/6] md:p-12">
              <Image
                src="/products/cutouts/whatsapp-image-2026-04-30-at-6.11.09-pm.png"
                alt="Walnut platform bed with channel-tufted headboard"
                fill
                priority
                sizes="(min-width: 768px) 55vw, 100vw"
                className="object-contain"
              />
            </div>
            <div className="absolute -bottom-6 -left-4 hidden w-56 rounded-xl bg-cream p-5 shadow-lg ring-1 ring-hairline md:block">
              <p className="text-xs uppercase tracking-[0.14em] text-muted">
                Now in studio
              </p>
              <p className="mt-2 font-serif text-lg leading-snug text-charcoal">
                Walnut Platform Bed
              </p>
              <p className="mt-1 text-xs text-walnut">Built in 21–28 days</p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

function CategoryStrip() {
  return (
    <section className="border-y border-hairline bg-cream">
      <Container className="py-12 md:py-16">
        <div className="flex items-end justify-between">
          <h2 className="font-serif text-2xl text-charcoal md:text-3xl">
            Shop by room
          </h2>
          <Link
            href="/collections"
            className="hidden text-sm text-walnut hover:text-charcoal md:inline-flex md:items-center md:gap-1"
          >
            All collections <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <ul className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
          {categories.map((c) => (
            <li key={c.id}>
              <Link href={`/collections/${c.id}`} className="group block">
                <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-sand p-6 md:aspect-[3/4] md:p-10">
                  <Image
                    src={c.image}
                    alt={c.label}
                    fill
                    sizes="(min-width: 768px) 30vw, 100vw"
                    className="object-contain transition duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="mt-3">
                  <h3 className="font-serif text-lg text-charcoal">
                    {c.label}
                  </h3>
                  <p className="mt-1 text-xs text-muted md:text-sm">
                    {c.blurb}
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

function FeaturedProducts() {
  return (
    <section className="bg-bone">
      <Container className="py-16 md:py-24">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-walnut">
              In the studio
            </p>
            <h2 className="mt-3 font-serif text-3xl text-charcoal md:text-4xl">
              Featured pieces
            </h2>
          </div>
          <Link
            href="/shop"
            className="hidden text-sm text-walnut hover:text-charcoal md:inline-flex md:items-center md:gap-1"
          >
            View all <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4">
          {featuredProducts.slice(0, 4).map((p, i) => (
            <ProductCard key={p.slug} product={p} priority={i < 2} />
          ))}
        </div>
        <div className="mt-10 text-center md:hidden">
          <Link
            href="/shop"
            className="inline-flex items-center gap-1 text-sm text-walnut"
          >
            View all <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </Container>
    </section>
  );
}

function WhyWoodTech() {
  const items = [
    {
      icon: Hammer,
      title: "Built in our studio",
      body: "Every piece is made and finished in our Aburi workshop. We don't sell what we didn't build.",
    },
    {
      icon: Crown,
      title: "Modern and classical",
      body: "From clean walnut platform beds to fully gilt baroque sets — built to the standard the room calls for.",
    },
    {
      icon: Ruler,
      title: "Custom by request",
      body: "Different size, finish, fabric, or wood? Most pieces can be tailored — bring us a sketch or a reference.",
    },
    {
      icon: Truck,
      title: "Clear ready dates",
      body: "Every product shows an honest build window. Local delivery in Accra & Aburi, freight nationwide.",
    },
  ];
  return (
    <section className="border-y border-hairline bg-cream">
      <Container className="py-16 md:py-24">
        <div className="max-w-2xl">
          <h2 className="font-serif text-3xl text-charcoal md:text-4xl">
            What you get from Wood Tech
          </h2>
          <p className="mt-4 text-base text-muted md:text-lg">
            One workshop, two studios in Aburi and Accra, a wide range and a
            clear promise.
          </p>
        </div>
        <ul className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {items.map((it) => (
            <li key={it.title} className="flex flex-col">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-walnut/10 text-walnut">
                <it.icon className="h-5 w-5" />
              </span>
              <h3 className="mt-5 font-serif text-xl text-charcoal">
                {it.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {it.body}
              </p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

function CustomProcess() {
  const steps = [
    {
      step: "01",
      title: "Tell us what you need",
      copy: "Share dimensions, the room, the wood or fabric you love, and any references.",
    },
    {
      step: "02",
      title: "Approve design & quote",
      copy: "We send a sketch, a material plan, a firm price in cedis, and a build start date.",
    },
    {
      step: "03",
      title: "We build & deliver",
      copy: "Your piece is built in studio, finished by hand, and delivered when promised.",
    },
  ];
  return (
    <section className="bg-walnut text-cream">
      <Container className="py-20 md:py-28">
        <div className="grid gap-12 md:grid-cols-12 md:gap-16">
          <div className="md:col-span-5">
            <p className="text-xs uppercase tracking-[0.22em] text-cream/60">
              Custom orders
            </p>
            <h2 className="mt-4 font-serif text-3xl leading-tight md:text-5xl">
              Have something specific in mind?
            </h2>
            <p className="mt-5 max-w-md text-cream/80">
              We build custom dining tables, beds, sofas, baroque sets, office
              fit-outs, and pieces for churches and event halls. Most projects
              begin within a week of approval.
            </p>
            <Link
              href="/custom"
              className="mt-8 inline-flex h-12 items-center justify-center rounded-full bg-cream px-7 text-sm font-medium text-walnut transition hover:bg-bone"
            >
              Start a custom project
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
          <ol className="md:col-span-7">
            {steps.map((s, i) => (
              <li
                key={s.step}
                className={`flex flex-col gap-4 py-6 md:flex-row md:gap-10 ${
                  i === 0 ? "" : "border-t border-cream/15"
                }`}
              >
                <span className="font-serif text-3xl text-cream/60 md:w-16">
                  {s.step}
                </span>
                <div>
                  <h3 className="font-serif text-2xl">{s.title}</h3>
                  <p className="mt-2 max-w-md text-cream/75">{s.copy}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}

function Testimonials() {
  const quotes = [
    {
      quote:
        "Delivered on the day they promised. The grain match across the bed and bench is the kind of thing you only get from someone who actually builds the thing themselves.",
      attribution: "K. Mensah · East Legon",
    },
    {
      quote:
        "We commissioned the three-piece baroque set for our wedding hall. It looks the part for every event we host — and they sized it to the room.",
      attribution: "Sankofa Events · Accra",
    },
  ];
  return (
    <section className="bg-bone">
      <Container className="py-16 md:py-24">
        <div className="grid gap-10 md:grid-cols-2">
          {quotes.map((q) => (
            <figure
              key={q.attribution}
              className="rounded-xl border border-hairline bg-cream p-8 md:p-10"
            >
              <blockquote className="font-serif text-xl leading-relaxed text-charcoal md:text-2xl">
                “{q.quote}”
              </blockquote>
              <figcaption className="mt-6 text-xs uppercase tracking-[0.18em] text-muted">
                {q.attribution}
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className="bg-cream">
      <Container className="py-20 md:py-28">
        <div className="grid gap-10 md:grid-cols-2 md:items-end">
          <h2 className="font-serif text-4xl leading-tight text-charcoal md:text-6xl">
            Order a piece, or
            <br />
            <span className="italic text-walnut">commission a project.</span>
          </h2>
          <div className="flex flex-col gap-3 sm:flex-row md:justify-end">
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
    </section>
  );
}
