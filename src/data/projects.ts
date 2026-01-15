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
    slug: "api-gateway",
    title: "API Gateway",
    description: "High-performance API gateway with rate limiting, authentication, and load balancing.",
    longDescription: "A production-ready API gateway built with Go, featuring JWT authentication, rate limiting, circuit breaker pattern, and comprehensive logging. Handles 10k+ requests per second.",
    image: "/images/projects/api-gateway.jpg",
    tags: ["Go", "Redis", "Docker", "Kubernetes"],
    category: "backend",
    github: "https://github.com/yourusername/api-gateway",
    featured: true,
  },
  {
    id: "2",
    slug: "realtime-dashboard",
    title: "Realtime Dashboard",
    description: "Full-stack dashboard with real-time data visualization and WebSocket updates.",
    longDescription: "A comprehensive dashboard application featuring real-time charts, WebSocket integration, and a responsive design. Built with Next.js frontend and Go backend.",
    image: "/images/projects/dashboard.jpg",
    tags: ["Next.js", "Go", "WebSocket", "PostgreSQL"],
    category: "fullstack",
    github: "https://github.com/yourusername/dashboard",
    demo: "https://dashboard-demo.vercel.app",
    featured: true,
  },
  {
    id: "3",
    slug: "distributed-task-queue",
    title: "Distributed Task Queue",
    description: "Scalable task queue system with priority scheduling and dead letter handling.",
    longDescription: "A distributed task queue implementation supporting multiple workers, priority scheduling, retries with exponential backoff, and dead letter queues.",
    image: "/images/projects/task-queue.jpg",
    tags: ["Python", "Redis", "RabbitMQ", "Docker"],
    category: "backend",
    github: "https://github.com/yourusername/task-queue",
    featured: true,
  },
  {
    id: "4",
    slug: "cli-toolkit",
    title: "CLI Toolkit",
    description: "Open source CLI toolkit for common development tasks.",
    longDescription: "A collection of CLI tools for developers, including code generators, database migrations, and deployment utilities.",
    image: "/images/projects/cli.jpg",
    tags: ["Rust", "CLI", "Open Source"],
    category: "opensource",
    github: "https://github.com/yourusername/cli-toolkit",
    featured: false,
  },
  {
    id: "5",
    slug: "e-commerce-platform",
    title: "E-commerce Platform",
    description: "Modern e-commerce platform with microservices architecture.",
    longDescription: "A full-featured e-commerce platform with product catalog, cart, checkout, payment integration, and order management.",
    image: "/images/projects/ecommerce.jpg",
    tags: ["Next.js", "Node.js", "PostgreSQL", "Stripe"],
    category: "fullstack",
    github: "https://github.com/yourusername/ecommerce",
    demo: "https://shop-demo.vercel.app",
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
