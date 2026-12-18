import {
  Apple,
  FilePlus2,
  BookOpen,
  Camera,
  ChefHat,
  Code2,
  Compass,
  HeartHandshake,
  Landmark,
  Languages,
  Megaphone,
  Palette,
  Puzzle,
  Sprout,
  Target,
  Trophy,
  UsersRound,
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
  blank: FilePlus2,
  school: School,
  tutor: BookOpen,
  institute: GraduationCap,
  music: Music,
  fitness: Dumbbell,
  yoga: Flower2,
  consultant: Briefcase,
  brand: Package,
  creator: Sparkles,
  exam: Target,
  language: Languages,
  code: Code2,
  kids: Puzzle,
  nutrition: Apple,
  therapy: HeartHandshake,
  career: Compass,
  lifecoach: Sprout,
  art: Palette,
  camera: Camera,
  cooking: ChefHat,
  agency: Megaphone,
  cohort: UsersRound,
  alumni: Landmark,
  sports: Trophy,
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
