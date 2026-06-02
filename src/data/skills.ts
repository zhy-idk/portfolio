export type SkillGroup = {
  label: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    label: "Frontend",
    items: [
      "React",
      "JavaScript",
      "TypeScript",
      "HTML5",
      "CSS3",
      "Bootstrap",
      "Tailwind CSS",
      "DaisyUI"
    ]
  },
  {
    label: "Languages",
    items: ["Python", "C#", "Java", "Kotlin", "JavaScript", "TypeScript"]
  },
  {
    label: "Backend",
    items: ["Django", "FastAPI", "REST APIs"]
  },
  {
    label: "Database",
    items: ["PostgreSQL", "Firebase", "Supabase"]
  },
  {
    label: "Mobile",
    items: ["Android Studio", "Java", "Kotlin"]
  },
  {
    label: "Tools",
    items: [
      "Git",
      "GitHub",
      "Docker",
      "Postman",
      "VS Code",
      "GitHub Copilot",
      "Figma",
      "Stitch",
      "Zapier"
    ]
  },
];
