import type { LucideIcon } from "lucide-react";

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
  children?: React.ReactNode;
}

export function EmptyState({
  icon: Icon,
  title,
  description,
  children,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center px-6 py-24 text-center">
      <Icon className="h-12 w-12 text-muted-foreground" strokeWidth={1} />
      <h3 className="mt-6 font-serif text-2xl">{title}</h3>
      <p className="mt-3 max-w-sm text-sm text-muted-foreground">
        {description}
      </p>
      {children && <div className="mt-8">{children}</div>}
    </div>
  );
}
