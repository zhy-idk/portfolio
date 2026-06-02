export type Achievement = {
  title: string;
  organization: string;
  date: string;
  label: string;
  summary: string;
  details: string[];
  images?: {
    src: string;
    alt: string;
  }[];
};

export const achievements: Achievement[] = [
  {
    title: "Tagisan ng Talino Code Fest Android App Hackathon",
    organization: "STI College",
    date: "May 2025",
    label: "Finalist, Cluster 6 Representative",
    summary:
      "Finalist in the Code Fest Android App Hackathon representing Cluster 6.",
    details: [
      "Built a mobile application under strict time constraints.",
      "Represented STI College Sta. Maria as the cluster finalist.",
      "Delivered a working Android app with a small team."
    ],
    images: [
      {
        src: "/images/achievements/cluster.jpg",
        alt: "Tagisan ng Talino cluster level award"
      },
      {
        src: "/images/achievements/nationals.jpg",
        alt: "Team photo at nationals"
      }
    ]
  }
];
