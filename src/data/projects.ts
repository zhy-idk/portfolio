export type Project = {
  slug: string;
  title: string;
  type: "Capstone" | "Commission" | "Internship" | "Personal" | "Academic";
  status: "Live" | "In Progress" | "Archived" | "Case Study Only";
  role: string;
  summary: string;
  problem: string;
  solution: string;
  highlights: string[];
  stack: string[];
  links: {
    live?: string;
    repo?: string;
    caseStudy?: string;
  };
  images: {
    src: string;
    alt: string;
  }[];
  featured: boolean;
};

export const projects: Project[] = [
  {
    slug: "pedalpoint",
    title: "Pedalpoint",
    type: "Capstone",
    status: "Case Study Only",
    role: "Full-stack developer",
    summary:
      "An online bike shop web application for browsing, purchasing, and managing bikes and accessories.",
    problem:
      "Bike shops need a structured way to present products, manage orders, and support both customer and administrator workflows.",
    solution:
      "Built a full-stack e-commerce platform with a React frontend, Django backend, PostgreSQL database, and an admin panel for managing products, orders, and user accounts.",
    highlights: [
      "Product browsing and purchase flow",
      "Admin product and order management",
      "User account management",
      "Relational data model using PostgreSQL",
      "Frontend and backend separation"
    ],
    stack: ["React", "Django", "PostgreSQL"],
    links: {
      caseStudy: "/projects/pedalpoint"
    },
    images: [
      {
        src: "/images/projects/pedalpoint/pedalpoint1.png",
        alt: "Pedalpoint product browsing screen"
      },
      {
        src: "/images/projects/pedalpoint/pedalpoint2.png",
        alt: "Pedalpoint product detail view"
      },
      {
        src: "/images/projects/pedalpoint/pedalpoint3.png",
        alt: "Pedalpoint checkout or order flow"
      }
    ],
    featured: true
  },
  {
    slug: "intrusight",
    title: "Intrusight",
    type: "Commission",
    status: "Case Study Only",
    role: "Mobile app developer",
    summary:
      "A commissioned Android application for motion alerts, live camera viewing, and recorded footage review.",
    problem:
      "Users needed a mobile-first way to receive security camera alerts and review camera activity quickly.",
    solution:
      "Built an Android app that receives motion detection alerts, notifies users, shows live feed access, and allows review of recorded footage.",
    highlights: [
      "Motion detection alert workflow",
      "Live camera feed access",
      "Recorded footage review",
      "Firebase-backed mobile features",
      "Client-focused commissioned delivery"
    ],
    stack: ["Android Studio", "Java", "Firebase"],
    links: {
      caseStudy: "/projects/intrusight"
    },
    images: [
      {
        src: "/images/projects/intrusight/intrusight1.jpg",
        alt: "Intrusight alert screen"
      },
      {
        src: "/images/projects/intrusight/intrusight2.jpg",
        alt: "Intrusight live feed view"
      },
      {
        src: "/images/projects/intrusight/intrusight3.jpg",
        alt: "Intrusight recorded footage screen"
      }
    ],
    featured: true
  },
  {
    slug: "rehearse-ai",
    title: "Rehearse AI",
    type: "Internship",
    status: "In Progress",
    role: "Full-stack developer",
    summary:
      "AI-powered call simulation platform for agent training with real-time voice sessions.",
    problem:
      "Teams need a safe, repeatable way to practice customer conversations without live call risk.",
    solution:
      "Built a training platform that pairs real-time voice sessions with speech-to-text, LLM reasoning, and text-to-speech so agents can practice independently.",
    highlights: [
      "Real-time voice sessions with STT and TTS",
      "LLM-driven conversation flow",
      "Training scenarios for independent practice"
    ],
    stack: [
      "React",
      "Vite",
      "FastAPI",
      "Python",
      "PostgreSQL",
      "Supabase",
      "LiveKit"
    ],
    links: {
      caseStudy: "/projects/rehearse-ai"
    },
    images: [
      {
        src: "/images/projects/rehearse/Screenshot 2026-04-21 194503.png",
        alt: "Rehearse AI conversation interface"
      },
      {
        src: "/images/projects/rehearse/Screenshot 2026-04-30 105857.png",
        alt: "Rehearse AI training scenario"
      },
      {
        src: "/images/projects/rehearse/Screenshot 2026-04-30 144334.png",
        alt: "Rehearse AI session view"
      }
    ],
    featured: true
  },
  {
    slug: "itd-sophos-monitoring",
    title: "ITD Sophos Monitoring",
    type: "Internship",
    status: "Case Study Only",
    role: "Full-stack developer",
    summary:
      "Monitoring tool that ingests Sophos syslog data for real-time visibility, alerting, and reporting.",
    problem:
      "IT teams need consolidated monitoring across multiple sites with fast alerts and clear reporting.",
    solution:
      "Built a full-stack monitoring tool that ingests syslog data, groups branches for multi-site visibility, and surfaces alerts with reporting views.",
    highlights: [
      "Syslog ingestion pipeline",
      "Real-time monitoring and alerting",
      "Branch grouping for multi-site visibility",
      "Reporting for device and network performance"
    ],
    stack: ["React", "FastAPI"],
    links: {
      caseStudy: "/projects/itd-sophos-monitoring"
    },
    images: [],
    featured: true
  }
];
