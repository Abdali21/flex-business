import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  number: string;
  title: string;
  description?: string;
  className?: string;
}

export function SectionHeader({
  number,
  title,
  description,
  className,
}: SectionHeaderProps) {
  return (
    <div className={cn("mb-10", className)}>
      <div className="mb-3 flex items-center gap-3">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-neutral-100 text-sm font-semibold text-neutral-900">
          {number}
        </span>
        <span className="text-sm font-medium uppercase tracking-wider text-neutral-500">
          Section {number}
        </span>
      </div>
      <h2 className="text-3xl font-semibold tracking-tight text-neutral-900 sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-3 max-w-3xl text-lg leading-relaxed text-neutral-600">
          {description}
        </p>
      )}
    </div>
  );
}
