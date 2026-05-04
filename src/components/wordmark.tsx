type WordmarkProps = {
  className?: string;
};

export function Wordmark({ className }: WordmarkProps) {
  return (
    <span
      className={`inline-flex items-baseline gap-2 font-serif text-charcoal ${className ?? ""}`}
      style={{ lineHeight: 1 }}
    >
      <span className="text-xl md:text-2xl tracking-tight">wood</span>
      <span
        aria-hidden
        className="inline-block h-1 w-1 rounded-full bg-walnut"
      />
      <span className="text-xl md:text-2xl tracking-tight italic">tech</span>
    </span>
  );
}
