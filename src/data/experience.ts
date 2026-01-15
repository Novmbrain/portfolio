export interface Experience {
  id: string;
  company: string;
  logo?: string;
  role: string;
  type: "full-time" | "internship";
  location: string;
  period: string;
  description: string;
  highlights: string[];
  skills: string[];
}

export const experiences: Experience[] = [
  {
    id: "1",
    company: "Murex",
    role: "Software Engineer",
    type: "full-time",
    location: "Paris, France",
    period: "Feb 2025 - Present",
    description: "Building enterprise financial software for the MX.3 platform.",
    highlights: [
      "Contributed high-quality code for back-office workflow orchestration and business object dependency computation",
      "Designed and delivered a reporting tool to analyze orchestrator configurations and rule-task dependencies",
      "Collaborated with cross-functional teams to design and deliver scalable solutions aligned with client needs",
    ],
    skills: ["Java", "Enterprise Systems", "Fintech"],
  },
  {
    id: "2",
    company: "Murex",
    role: "Software Engineer",
    type: "internship",
    location: "Paris, France",
    period: "Apr 2024 - Oct 2024",
    description: "Legacy system modernization and new feature development.",
    highlights: [
      "Upgraded a legacy module from Java 6 to Java 17, applying OOP design principles and Clean Code best practices",
      "Designed, developed, and tested new functionality for orchestrator configuration reporting",
      "Enhanced codebase maintainability and performance through systematic refactoring",
    ],
    skills: ["Java", "Jenkins", "Clean Code"],
  },
  {
    id: "3",
    company: "MathWorks",
    role: "Software Quality Engineer",
    type: "internship",
    location: "Grenoble, France",
    period: "Feb 2023 - May 2023",
    description: "Automated testing for the Polyspace Eclipse plugin.",
    highlights: [
      "Led the design and implementation of automated UI tests for the Polyspace Eclipse plugin",
      "Actively participated in design and code reviews with the development team",
      "Developed comprehensive testing strategies for new features",
    ],
    skills: ["Java", "JUnit", "Test Automation"],
  },
  {
    id: "4",
    company: "Amazon",
    role: "Software Engineer",
    type: "internship",
    location: "Luxembourg",
    period: "Jul 2022 - Jan 2023",
    description: "Search optimization and language detection for global markets.",
    highlights: [
      "Integrated in the TEN Search team, driving strategic decisions based on search analytics",
      "Led design, implementation, and release of a language detection and translation feature",
      "Enhanced product performance by 15% in MENA stores and 6% in the Canadian market",
      "Adhered to rigorous CI/CD pipelines for robust software delivery",
    ],
    skills: ["AWS", "Python", "CI/CD"],
  },
  {
    id: "5",
    company: "IMT Atlantique",
    role: "Software Development Engineer",
    type: "internship",
    location: "Brest, France",
    period: "Jun 2021 - Aug 2021",
    description: "Scientific research in static code analysis.",
    highlights: [
      "Implemented Scope Graph theory in Java for detecting reference errors in code",
      "Used UML to model the theoretical framework",
      "Contributed to scientific research in static code analysis",
    ],
    skills: ["Java", "UML", "Research"],
  },
];

export interface Education {
  id: string;
  school: string;
  degree: string;
  field: string;
  period: string;
  location?: string;
}

export const education: Education[] = [
  {
    id: "1",
    school: "IMT Atlantique",
    degree: "Master",
    field: "Computer Science",
    period: "Sep 2020 - Oct 2024",
    location: "France",
  },
  {
    id: "2",
    school: "Xidian University",
    degree: "Bachelor",
    field: "Electrical & Electronic Engineering",
    period: "Sep 2017 - Jun 2021",
    location: "Xi'an, China",
  },
];
