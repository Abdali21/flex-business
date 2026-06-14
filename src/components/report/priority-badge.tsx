import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface PriorityBadgeProps {
  label: string;
  className?: string;
}

export function PriorityBadge({ label, className }: PriorityBadgeProps) {
  const normalized = label.toLowerCase();

  const variantClass = normalized.includes("highest")
    ? "bg-neutral-900 text-white hover:bg-neutral-900"
    : normalized.includes("second")
      ? "bg-neutral-700 text-white hover:bg-neutral-700"
      : normalized.includes("lowest")
        ? "bg-neutral-100 text-neutral-500 hover:bg-neutral-100"
        : normalized.includes("very high")
          ? "bg-neutral-900 text-white hover:bg-neutral-900"
          : normalized.includes("very low")
            ? "bg-neutral-100 text-neutral-500 hover:bg-neutral-100"
            : normalized.includes("low")
              ? "bg-neutral-200 text-neutral-600 hover:bg-neutral-200"
              : normalized.includes("high")
                ? "bg-neutral-800 text-white hover:bg-neutral-800"
                : normalized.includes("medium")
                  ? "bg-neutral-200 text-neutral-800 hover:bg-neutral-200"
                  : "bg-neutral-100 text-neutral-700 hover:bg-neutral-100";

  return (
    <Badge className={cn("font-medium", variantClass, className)}>{label}</Badge>
  );
}
