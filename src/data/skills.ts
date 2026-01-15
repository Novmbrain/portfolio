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
    title: "Languages",
    skills: [
      { name: "Java" },
      { name: "Python" },
      { name: "TypeScript" },
      { name: "JavaScript" },
      { name: "SQL" },
    ],
  },
  {
    title: "Frameworks & Tools",
    skills: [
      { name: "Spring" },
      { name: "React" },
      { name: "Next.js" },
      { name: "JUnit" },
      { name: "Jenkins" },
      { name: "Git" },
    ],
  },
  {
    title: "Cloud & DevOps",
    skills: [
      { name: "AWS" },
      { name: "CI/CD" },
      { name: "Docker" },
      { name: "Linux" },
      { name: "Test Driven Development" },
    ],
  },
];

export const allSkills = skillCategories.flatMap((c) => c.skills);
