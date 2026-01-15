export interface Project {
  id: string;
  slug: string;
  title: string;
  description: string;
  longDescription?: string;
  image: string;
  tags: string[];
  category: "backend" | "fullstack" | "opensource";
  github?: string;
  demo?: string;
  featured: boolean;
}

export const projects: Project[] = [
  {
    id: "1",
    slug: "mx3-orchestrator",
    title: "MX.3 Workflow Orchestrator",
    description: "Enterprise workflow orchestration system for back-office operations and business object dependency computation.",
    longDescription: "Contributed high-quality code for the MX.3 platform at Murex, focusing on back-office workflow orchestration and business object dependency computation. Designed and delivered reporting tools to analyze orchestrator configurations and rule-task dependencies.",
    image: "/images/projects/orchestrator.jpg",
    tags: ["Java", "Enterprise", "Workflow", "Fintech"],
    category: "backend",
    featured: true,
  },
  {
    id: "2",
    slug: "amazon-search-translation",
    title: "Amazon Search Translation",
    description: "Language detection and translation feature for Amazon's TEN Search team, improving product performance across global markets.",
    longDescription: "Led design, implementation, and release of a language detection and translation feature at Amazon. Successfully launched into production, enhancing team's product performance by 15% in MENA stores and achieving a 6% increase in the Canadian market.",
    image: "/images/projects/amazon-search.jpg",
    tags: ["AWS", "Python", "CI/CD", "Machine Learning"],
    category: "backend",
    featured: true,
  },
  {
    id: "3",
    slug: "java-legacy-modernization",
    title: "Java Legacy Modernization",
    description: "Upgraded a legacy module from Java 6 to Java 17, applying OOP design principles and Clean Code best practices.",
    longDescription: "Led the modernization of a legacy Java module at Murex, upgrading from Java 6 to Java 17. Applied OOP design principles and Clean Code best practices to refactor the codebase, significantly enhancing maintainability and performance.",
    image: "/images/projects/java-upgrade.jpg",
    tags: ["Java", "Refactoring", "Clean Code", "Jenkins"],
    category: "backend",
    featured: true,
  },
  {
    id: "4",
    slug: "polyspace-ui-testing",
    title: "Polyspace UI Testing Framework",
    description: "Automated UI testing framework for the Polyspace Eclipse plugin at MathWorks.",
    longDescription: "Led the design and implementation of automated UI tests for the Polyspace Eclipse plugin at MathWorks. Developed comprehensive testing strategies for new features and actively participated in design and code reviews.",
    image: "/images/projects/testing.jpg",
    tags: ["Java", "JUnit", "Eclipse", "Test Automation"],
    category: "backend",
    featured: false,
  },
  {
    id: "5",
    slug: "scope-graph-analyzer",
    title: "Scope Graph Analyzer",
    description: "Scientific research tool implementing Scope Graph theory for detecting reference errors in code.",
    longDescription: "Developed a Scope Graph implementation in Java for detecting reference errors in code as part of scientific research at IMT Atlantique. Used UML to model the Scope Graph theory.",
    image: "/images/projects/scope-graph.jpg",
    tags: ["Java", "UML", "Research", "Static Analysis"],
    category: "opensource",
    github: "https://github.com/Novmbrain",
    featured: false,
  },
];

export const featuredProjects = projects.filter((p) => p.featured);

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getProjectsByCategory(category: Project["category"]): Project[] {
  return projects.filter((p) => p.category === category);
}
