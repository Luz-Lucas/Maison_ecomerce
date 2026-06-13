import Link from "next/link";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  linkHref?: string;
  linkLabel?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  linkHref,
  linkLabel,
}: SectionHeadingProps) {
  return (
    <div className="mb-10 flex items-end justify-between gap-4">
      <div>
        <p className="text-[11px] uppercase tracking-luxe text-muted-foreground">
          {eyebrow}
        </p>
        <h2 className="mt-3 font-serif text-3xl md:text-4xl">{title}</h2>
      </div>
      {linkHref && linkLabel && (
        <Link
          href={linkHref}
          className="shrink-0 whitespace-nowrap text-[11px] uppercase tracking-luxe text-muted-foreground transition-colors hover:text-foreground"
        >
          {linkLabel} →
        </Link>
      )}
    </div>
  );
}
