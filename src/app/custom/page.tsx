import Image from "next/image";
import { Check } from "lucide-react";
import { Container } from "@/components/container";
import { PageHeader } from "@/components/page-header";

export const metadata = {
  title: "Custom orders",
  description:
    "Custom beds, sofas, baroque sets, office fit-outs, and pieces for halls and houses of worship — built to your dimensions, finish, and fabric in our Aburi workshop.",
};

export default function CustomPage() {
  return (
    <>
      <PageHeader
        eyebrow="Custom orders"
        title="Built to your space."
        intro="Beds, sofas, baroque sets, dressers, TV consoles, and pieces for halls and parishes — sized, finished, and detailed for the room they're going to live in."
      />

      <section className="bg-bone">
        <Container className="grid gap-12 py-16 md:grid-cols-12 md:gap-16 md:py-20">
          <div className="md:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-sand">
              <Image
                src="https://images.unsplash.com/photo-1500916434205-0c77489c6cf7?auto=format&fit=crop&w=1200&q=75"
                alt="Studio bench with hand tools"
                fill
                sizes="(min-width: 768px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="md:col-span-7">
            <h2 className="font-serif text-3xl text-charcoal md:text-4xl">
              How a custom project works
            </h2>
            <ol className="mt-8 space-y-6">
              <Step
                n="01"
                title="Tell us what you need"
                copy="A short brief: room, dimensions, the wood you love, references."
              />
              <Step
                n="02"
                title="We send a design & quote"
                copy="A sketch, a wood plan, a firm price, and a build start date — usually within 3–5 business days."
              />
              <Step
                n="03"
                title="We build it"
                copy="Your piece is built in our studio and finished by hand. Most projects deliver in 4–8 weeks."
              />
              <Step
                n="04"
                title="Delivery"
                copy="White-glove local delivery, or insured freight nationwide."
              />
            </ol>

            <div className="mt-10 rounded-xl border border-hairline bg-cream p-6">
              <p className="font-medium text-charcoal">Common projects</p>
              <ul className="mt-4 grid grid-cols-2 gap-y-2 text-sm text-charcoal/80">
                {[
                  "Upholstered beds",
                  "Wardrobes & dressers",
                  "Sofas & sectionals",
                  "Baroque & event sets",
                  "TV consoles",
                  "Bookshelves",
                  "Throne & ceremonial chairs",
                  "Hotel & office fit-outs",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-walnut" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      <section id="form" className="border-t border-hairline bg-cream">
        <Container className="py-16 md:py-20">
          <div className="max-w-2xl">
            <h2 className="font-serif text-3xl text-charcoal md:text-4xl">
              Start your project
            </h2>
            <p className="mt-3 text-base text-muted">
              Share as much detail as you have — we'll follow up within 1–2
              business days with questions and a quote timeline.
            </p>
          </div>

          <form
            action="/api/custom"
            method="post"
            encType="multipart/form-data"
            className="mt-10 grid gap-6 md:grid-cols-2"
          >
            <Field label="Your name" name="name" required />
            <Field label="Email" name="email" type="email" required />
            <Field label="Phone (optional)" name="phone" />
            <Field
              label="City / location"
              name="location"
              placeholder="For delivery estimate"
            />

            <Select
              label="Project type"
              name="projectType"
              options={[
                "Bed / headboard",
                "Sofa / sectional",
                "Baroque / event set",
                "Wardrobe / dresser",
                "TV console / bookshelf",
                "Throne / ceremonial chair",
                "Hotel / office fit-out",
                "Other",
              ]}
              required
            />
            <Select
              label="Use"
              name="use"
              options={["Home", "Hotel", "Hall / event venue", "Church / parish", "Office", "Other"]}
              required
            />

            <Field
              label="Approximate dimensions"
              name="dimensions"
              placeholder='e.g. 78" L × 38" W × 30" H'
            />
            <Field
              label="Preferred material / finish"
              name="material"
              placeholder="e.g. Walnut, gilt, navy velvet"
            />

            <Select
              label="Budget range (cedis)"
              name="budget"
              options={[
                "Under ₵2,000",
                "₵2,000 – ₵5,000",
                "₵5,000 – ₵10,000",
                "₵10,000 – ₵20,000",
                "₵20,000+",
                "Not sure",
              ]}
            />
            <Select
              label="Timeline"
              name="timeline"
              options={[
                "As soon as possible",
                "Within 1–2 months",
                "Within 3–6 months",
                "Flexible",
              ]}
            />

            <div className="md:col-span-2">
              <label className="block text-xs uppercase tracking-[0.14em] text-muted">
                Tell us about the piece
              </label>
              <textarea
                name="brief"
                rows={5}
                className="mt-2 w-full rounded-md border border-hairline bg-bone px-4 py-3 text-sm text-charcoal placeholder:text-muted focus:border-walnut focus:outline-none"
                placeholder="What it's for, the room or office, any references, must-haves and nice-to-haves."
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs uppercase tracking-[0.14em] text-muted">
                Reference images (optional)
              </label>
              <input
                type="file"
                name="references"
                multiple
                accept="image/*"
                className="mt-2 block w-full text-sm text-charcoal file:mr-4 file:rounded-full file:border-0 file:bg-walnut file:px-4 file:py-2 file:text-sm file:font-medium file:text-cream hover:file:bg-charcoal"
              />
            </div>

            <div className="md:col-span-2 flex flex-col items-start gap-4 border-t border-hairline pt-6 md:flex-row md:items-center md:justify-between">
              <p className="text-xs text-muted">
                We respond within 1–2 business days.
              </p>
              <button
                type="submit"
                className="inline-flex h-12 items-center justify-center rounded-full bg-walnut px-7 text-sm font-medium text-cream transition hover:bg-charcoal"
              >
                Request a quote
              </button>
            </div>
          </form>
        </Container>
      </section>
    </>
  );
}

function Step({
  n,
  title,
  copy,
}: {
  n: string;
  title: string;
  copy: string;
}) {
  return (
    <li className="flex gap-5">
      <span className="font-serif text-2xl text-walnut">{n}</span>
      <div>
        <h3 className="font-serif text-xl text-charcoal">{title}</h3>
        <p className="mt-1 text-sm leading-relaxed text-muted">{copy}</p>
      </div>
    </li>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <label className="block">
      <span className="block text-xs uppercase tracking-[0.14em] text-muted">
        {label}
        {required ? <span className="text-walnut"> *</span> : null}
      </span>
      <input
        type={type}
        name={name}
        required={required}
        placeholder={placeholder}
        className="mt-2 w-full rounded-md border border-hairline bg-bone px-4 py-3 text-sm text-charcoal placeholder:text-muted focus:border-walnut focus:outline-none"
      />
    </label>
  );
}

function Select({
  label,
  name,
  options,
  required,
}: {
  label: string;
  name: string;
  options: string[];
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="block text-xs uppercase tracking-[0.14em] text-muted">
        {label}
        {required ? <span className="text-walnut"> *</span> : null}
      </span>
      <select
        name={name}
        required={required}
        defaultValue=""
        className="mt-2 w-full rounded-md border border-hairline bg-bone px-4 py-3 text-sm text-charcoal focus:border-walnut focus:outline-none"
      >
        <option value="" disabled>
          Select…
        </option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </label>
  );
}
