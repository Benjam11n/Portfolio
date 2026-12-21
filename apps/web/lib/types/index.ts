import type { LucideIcon } from "lucide-react";

import type { PROJECT_ICONS } from "@/lib/constants/project-icons";

interface ThemeAwareImageStyle {
  backgroundColor?: string;
  colorLight?: string;
  colorDark?: string;
}

export interface ProjectSummary {
  id: string;
  title: string;
  preview_video?: string;
  preview_poster?: string;
  hero_image?: string;
  logo: string;
  logoStyle?: ThemeAwareImageStyle;
  techStack: (keyof typeof PROJECT_ICONS)[];
}

export interface Project extends ProjectSummary {
  description: string;
  subdesc?: string;
  year: number;
  location: string;
  href?: string;
  github?: string;
  video_overview?: string;
  features?: string[];
}

export type Month = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;

export interface MonthYear {
  month: Month;
  year: number;
}

export interface Experience {
  id: number;
  name: string;
  pos: string;
  startDate: MonthYear;
  endDate?: MonthYear;
  points: string[];
  icon: string;
  preview_video?: string;
  preview_poster?: string;
  iconBackgroundColor?: string;
  iconScale?: number;
}

export interface NavItem {
  name: string;
  href: string;
  icon: LucideIcon;
}
