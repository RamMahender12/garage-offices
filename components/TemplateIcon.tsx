import {
  BookOpen,
  Briefcase,
  Dumbbell,
  Flower2,
  GraduationCap,
  Music,
  Package,
  School,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import type { TemplateIcon as TemplateIconName } from "@/lib/templates";
import { cn } from "@/lib/utils";

const ICONS: Record<TemplateIconName, LucideIcon> = {
  school: School,
  tutor: BookOpen,
  institute: GraduationCap,
  music: Music,
  fitness: Dumbbell,
  yoga: Flower2,
  consultant: Briefcase,
  brand: Package,
  creator: Sparkles,
};

/** The template's icon on a tile tinted with its accent colour. */
export function TemplateIcon({
  name,
  accent,
  size = "md",
  className,
}: {
  name: TemplateIconName;
  accent: string;
  size?: "md" | "lg";
  className?: string;
}) {
  const Icon = ICONS[name];
  return (
    <span
      className={cn(
        "flex shrink-0 items-center justify-center",
        size === "md" ? "size-11 rounded-2xl" : "size-14 rounded-[20px]",
        className
      )}
      style={{ backgroundColor: `${accent}1a`, color: accent }}
    >
      <Icon className={size === "md" ? "size-5" : "size-6"} />
    </span>
  );
}
