import { Container } from "@/components/container";
import { PageHeader } from "@/components/page-header";

export const metadata = {
  title: "FAQ, delivery & lead times",
  description:
    "How preorder and made-to-order work, lead times, delivery, care, and returns.",
};

const groups: { id: string; title: string; items: { q: string; a: string }[] }[] = [
  {
    id: "lead-times",
    title: "Lead times",
    items: [
      {
        q: "What does “in stock” mean?",
        a: "The piece is finished and on the showroom floor. It ships within 3–6 days.",
      },
      {
        q: "What does “made to order” mean?",
        a: "We start the build in our Aburi workshop once your order is confirmed. Most made-to-order pieces are ready in 14–28 days; larger sets and commissions take longer and we'll quote the date upfront.",
      },
      {
        q: "What does “preorder” mean?",
        a: "The piece is part of an upcoming production run. We'll show an estimated ready window — usually 14–21 days.",
      },
      {
        q: "Can lead times change?",
        a: "Rarely. If something shifts, we let you know within 48 hours of ordering with a new ready date.",
      },
    ],
  },
  {
    id: "delivery",
    title: "Delivery",
    items: [
      {
        q: "How do you deliver?",
        a: "Local delivery in Accra and Aburi at a flat rate by zone. Insured freight nationwide across Ghana. Pickup from the studio is welcome by appointment.",
      },
      {
        q: "How is delivery quoted?",
        a: "Local delivery has a flat rate based on city zone. Freight is quoted at checkout from your delivery address.",
      },
      {
        q: "Do you assemble on-site?",
        a: "Yes — for beds, large sets, and event pieces, our team assembles on-site at delivery within Accra and Aburi. Outside the city, we send detailed assembly notes and someone over the phone.",
      },
    ],
  },
  {
    id: "care",
    title: "Care",
    items: [
      {
        q: "How do I care for an upholstered piece?",
        a: "Vacuum gently and spot-clean spills with a clean cloth. Avoid placing fabric pieces in direct sunlight for extended periods to keep velvet colours from fading.",
      },
      {
        q: "How do I care for solid wood and gilt pieces?",
        a: "Dust with a soft dry cloth. For oil-finished walnut and oak, refresh the finish once or twice a year with a thin coat of hardwax oil. Avoid harsh polishes on gilt finishes.",
      },
    ],
  },
  {
    id: "returns",
    title: "Returns & cancellations",
    items: [
      {
        q: "Can I return a piece?",
        a: "Stocked items can be returned within 14 days of delivery in original condition. Made-to-order and custom pieces are non-refundable once production begins.",
      },
      {
        q: "Can I cancel a custom order?",
        a: "Yes, before we begin the build. Once boards are milled to your spec, the deposit is non-refundable.",
      },
    ],
  },
];

export default function FAQPage() {
  return (
    <>
      <PageHeader
        eyebrow="Help"
        title="FAQ, delivery & lead times"
        intro="Quick answers about how we ship, what lead times mean, and how to look after your piece."
      />
      <Container className="grid gap-10 py-12 md:grid-cols-12 md:gap-16 md:py-20">
        <aside className="md:col-span-3">
          <nav className="md:sticky md:top-28">
            <ul className="space-y-2 text-sm">
              {groups.map((g) => (
                <li key={g.id}>
                  <a
                    href={`#${g.id}`}
                    className="text-charcoal/70 hover:text-walnut"
                  >
                    {g.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </aside>
        <div className="md:col-span-9">
          {groups.map((g) => (
            <section
              key={g.id}
              id={g.id}
              className="border-b border-hairline pb-10 pt-2 last:border-b-0"
            >
              <h2 className="font-serif text-2xl text-charcoal md:text-3xl">
                {g.title}
              </h2>
              <dl className="mt-6 space-y-6">
                {g.items.map((item) => (
                  <div key={item.q}>
                    <dt className="font-medium text-charcoal">{item.q}</dt>
                    <dd className="mt-2 text-base leading-relaxed text-charcoal/80">
                      {item.a}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          ))}
        </div>
      </Container>
    </>
  );
}
