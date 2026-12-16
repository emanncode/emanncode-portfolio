import type { SkillCardItem } from "@/types/skill"

export const skillsData: SkillCardItem[] = [
  {
    id: "frontend",
    title: "Web & Mobile",
    technologies:
      "React / Next.js / TypeScript / JavaScript / Vue / React Native / Expo",
    variant: "solid",
  },
  {
    id: "styles",
    title: "UI Development",
    technologies: "Tailwind CSS / CSS / Responsive Layouts / Component Design",
    variant: "outline",
    textClassName: "max-w-xs",
  },
  {
    id: "backend",
    title: "Backend & Data",
    technologies:
      "Go / PHP / Node.js / REST APIs / JWT Authentication / SQL / PostgreSQL / MySQL / SQLite / Supabase",
    variant: "outline",
    textClassName: "max-w-xl",
  },
]
