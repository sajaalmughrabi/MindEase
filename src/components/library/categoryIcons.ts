import {
  BookOpenCheck,
  Brain,
  GraduationCap,
  HandHeart,
  HeartPulse,
  Moon,
  Stethoscope,
  Users,
  type LucideIcon,
} from "lucide-react";
import type { CategoryId } from "@/content/library/types";

export const categoryIcons: Record<CategoryId, LucideIcon> = {
  academic: GraduationCap,
  sleep: Moon,
  stress: HeartPulse,
  emotions: Brain,
  selfCare: HandHeart,
  social: Users,
  stigma: BookOpenCheck,
  help: Stethoscope,
};
