export type Experience = {
  title: string;
  organization: string;
  period: string;
  summary: string;
  highlights: string[];
  stack?: string[];
  isConfidential?: boolean;
};

export const experience: Experience[] = [
  {
    title: "Full-Stack Developer (On-the-Job Training)",
    organization: "SP Madrid & Associates",
    period: "Feb 2026 - May 2026",
    summary:
      "Developed and maintained full-stack web applications as part of a professional software team.",
    highlights: [
      "Collaborated with cross-functional stakeholders to deliver project requirements on schedule.",
      "Contributed to production features and iterative improvements."
    ]
  }
];
