import type { ProjectItem } from "@/types/project"

export const projects: ProjectItem[] = [
  {
    id: "soldbay",
    title: "Soldbay",
    subtitle: "Nigeria-first Campus Marketplace · In Development",
    tags: [
      "Next.js",
      "React Native",
      "Expo",
      "TypeScript",
      "Prisma",
      "PostgreSQL",
    ],
    description: {
      lead: "Soldbay is a Nigeria-first campus marketplace project for student-to-student buying and selling.",
      paragraphs: [
        "Current work focuses on the product model and the core buyer and seller journeys, including order handoff, dispute handling, refunds, and administrative operations.",
        "The repository contains an earlier implementation, but several target workflows — including payment reconciliation, courier operations, and parts of seller verification — are not yet evidenced as production-ready.",
      ],
    },
    gitLink: "https://github.com/emanncode/soldbay",
    align: "left",
    previewType: "soldbay",
    image: "/soldbay.png",
  },
  {
    id: "uniflow",
    title: "UniFlow",
    subtitle: "University Coordination Platform · In Development",
    tags: [
      "Next.js",
      "React",
      "React Native",
      "Expo",
      "TypeScript",
      "Supabase",
    ],
    description: {
      lead: "A university coordination platform with an administrative web portal and a mobile application for students and lecturers.",
      paragraphs: [
        "The repository documents university setup, academic directories, timetable and course information, role-based access, and mobile workflows for students and lecturers.",
        "Some target workflows remain implementation gaps. UniFlow is presented as a product in development, not as a completed university-wide deployment.",
      ],
    },
    gitLink: "https://github.com/emanncode/Uniflow",
    prodLink: "https://uniflowapp.xyz",
    align: "right",
    previewType: "uniflow",
    image: "/uniflow.png",
  },
  {
    id: "ifesquare",
    title: "IfeSquare",
    subtitle: "Retail Daily-Ledger Platform",
    tags: [
      "Go",
      "React",
      "TypeScript",
      "SQLite",
      "Turso",
      "PWA",
      "REST API",
      "JWT Auth",
    ],
    description: {
      lead: "A digital daily stock-and-sales ledger for independent retailers, designed to replace paper stock books with a structured record.",
      paragraphs: [
        "The ledger calculates sales from opening stock, receipts, and closing counts, then carries closing stock into the next business day.",
        "The backend is a Go API with 15 REST endpoints and JWT authentication. It works with a React PWA and SQLite/Turso persistence, including offline handling for supported changes, role-based owner and staff access, and an audit history.",
        "A read-only AI Ledger Investigator examines completed ledger days and explains evidence without editing records or treating hypotheses as facts.",
      ],
      footer: "Product status: under active development.",
    },
    gitLink: "https://github.com/emanncode/ifesquare",
    prodLink: "https://ifesquare.uniflowapp.xyz",
    align: "left",
    previewType: "ifesquare",
    image: "/ifesquare.png",
  },
]
