import { Container } from "./container";

type Props = {
  eyebrow?: string;
  title: string;
  intro?: string;
};

export function PageHeader({ eyebrow, title, intro }: Props) {
  return (
    <section className="border-b border-hairline bg-cream">
      <Container className="py-14 md:py-20">
        {eyebrow ? (
          <p className="text-xs uppercase tracking-[0.22em] text-walnut">
            {eyebrow}
          </p>
        ) : null}
        <h1 className="mt-3 font-serif text-4xl leading-tight text-charcoal md:text-5xl">
          {title}
        </h1>
        {intro ? (
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted md:text-lg">
            {intro}
          </p>
        ) : null}
      </Container>
    </section>
  );
}
