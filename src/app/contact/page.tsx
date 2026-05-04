import { Container } from "@/components/container";
import { PageHeader } from "@/components/page-header";

export const metadata = {
  title: "Contact",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Get in touch"
        intro="Questions about a piece, an order, or a custom project — drop us a line and we'll respond within 1–2 business days."
      />
      <Container className="grid gap-12 py-12 md:grid-cols-12 md:gap-16 md:py-20">
        <div className="md:col-span-5">
          <h2 className="font-serif text-2xl text-charcoal">Studio</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Visits are by appointment. Email us a day or two ahead and we'll
            confirm a time.
          </p>
          <dl className="mt-8 space-y-4 text-sm">
            <div>
              <dt className="text-xs uppercase tracking-[0.14em] text-muted">
                Email
              </dt>
              <dd className="mt-1 text-charcoal">studio@woodtech.example</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.14em] text-muted">
                Hours
              </dt>
              <dd className="mt-1 text-charcoal">
                Tuesday – Saturday, 10am – 6pm
              </dd>
            </div>
          </dl>
        </div>

        <form
          action="/api/contact"
          method="post"
          className="md:col-span-7 grid gap-6 md:grid-cols-2"
        >
          <label className="block md:col-span-1">
            <span className="block text-xs uppercase tracking-[0.14em] text-muted">
              Your name *
            </span>
            <input
              required
              name="name"
              className="mt-2 w-full rounded-md border border-hairline bg-bone px-4 py-3 text-sm text-charcoal focus:border-walnut focus:outline-none"
            />
          </label>
          <label className="block md:col-span-1">
            <span className="block text-xs uppercase tracking-[0.14em] text-muted">
              Email *
            </span>
            <input
              required
              type="email"
              name="email"
              className="mt-2 w-full rounded-md border border-hairline bg-bone px-4 py-3 text-sm text-charcoal focus:border-walnut focus:outline-none"
            />
          </label>
          <label className="block md:col-span-2">
            <span className="block text-xs uppercase tracking-[0.14em] text-muted">
              Message *
            </span>
            <textarea
              required
              name="message"
              rows={6}
              className="mt-2 w-full rounded-md border border-hairline bg-bone px-4 py-3 text-sm text-charcoal focus:border-walnut focus:outline-none"
            />
          </label>
          <div className="md:col-span-2 flex justify-end">
            <button
              type="submit"
              className="inline-flex h-12 items-center justify-center rounded-full bg-walnut px-7 text-sm font-medium text-cream transition hover:bg-charcoal"
            >
              Send message
            </button>
          </div>
        </form>
      </Container>
    </>
  );
}
