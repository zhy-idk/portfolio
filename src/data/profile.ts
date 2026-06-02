export type Profile = {
  name: string;
  displayName: string;
  role: string;
  location?: string;
  email?: string;
  phone?: string;
  resumeUrl: string;
  githubUrl: string;
  linkedinUrl: string;
  portfolioUrl: string;
  shortBio: string;
  availability: string;
};

export const profile: Profile = {
  name: "Ralph Zhyros S. Ompoc",
  displayName: "Ralph Zhyros",
  role: "Full-Stack Developer - Android and Backend Focus",
  location: "Muzon West, San Jose Del Monte, Bulacan 3023",
  email: "ompocralphzhyros@gmail.com",
  phone: "+63 908 6677 491",
  resumeUrl: "/assets/Ompoc_resume.pdf",
  githubUrl: "https://github.com/zhy-idk",
  linkedinUrl: "https://www.linkedin.com/in/ralphzhyrosompoc/",
  portfolioUrl: "https://zhy.is-a.dev",
  shortBio:
    "Motivated and detail-oriented IT student with a strong foundation in Android and full-stack development. Eager to contribute to real-world projects, collaborate with cross-functional teams, and grow in a dynamic tech environment. Demonstrated problem-solving skills through hands-on projects and hackathon experience.",
  availability: "I'm open to junior developer, and project-based opportunities where I can build useful software and learn from real engineering problems."
};
