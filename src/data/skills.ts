export interface Skill {
  name: string;
  icon?: string;
}

export interface SkillCategory {
  title: string;
  skills: Skill[];
}

export const skillCategories: SkillCategory[] = [
  {
    title: "Backend",
    skills: [
      { name: "Go" },
      { name: "Python" },
      { name: "Node.js" },
      { name: "Java" },
      { name: "PostgreSQL" },
      { name: "MongoDB" },
      { name: "Redis" },
      { name: "GraphQL" },
    ],
  },
  {
    title: "Frontend",
    skills: [
      { name: "React" },
      { name: "Next.js" },
      { name: "TypeScript" },
      { name: "Tailwind CSS" },
      { name: "Framer Motion" },
      { name: "Three.js" },
    ],
  },
  {
    title: "DevOps",
    skills: [
      { name: "Docker" },
      { name: "Kubernetes" },
      { name: "AWS" },
      { name: "CI/CD" },
      { name: "Terraform" },
      { name: "Linux" },
    ],
  },
];

export const allSkills = skillCategories.flatMap((c) => c.skills);
