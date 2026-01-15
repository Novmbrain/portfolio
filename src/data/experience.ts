export interface Experience {
  id: string;
  company: string;
  role: string;
  period: string;
  description: string;
  highlights: string[];
}

export const experiences: Experience[] = [
  {
    id: "1",
    company: "Tech Company",
    role: "Senior Backend Engineer",
    period: "2023 - Present",
    description: "Leading backend development for high-traffic services.",
    highlights: [
      "Architected microservices handling 1M+ daily requests",
      "Reduced API latency by 40% through optimization",
      "Mentored junior developers on best practices",
    ],
  },
  {
    id: "2",
    company: "Startup Inc",
    role: "Backend Engineer",
    period: "2021 - 2023",
    description: "Built core infrastructure and APIs from scratch.",
    highlights: [
      "Designed and implemented RESTful APIs",
      "Set up CI/CD pipelines with automated testing",
      "Integrated third-party services and payment systems",
    ],
  },
  {
    id: "3",
    company: "Software Corp",
    role: "Junior Developer",
    period: "2019 - 2021",
    description: "Started career in software development.",
    highlights: [
      "Developed internal tools using Python",
      "Contributed to database optimization",
      "Learned agile development practices",
    ],
  },
];
