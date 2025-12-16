export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  image: string;
  techStack: string[];
  tags: string[];
  githubUrl?: string;
  liveUrl?: string;
  confidential?: boolean;
  featured?: boolean;
  architecture?: string;
  challenges?: string[];
  impact?: string[];
  category?: string;
}

export const projects: Project[] = [
  {
    id: "enterprise-inventory-management",
    title: "Enterprise Inventory Management System",
    description: "Cloud-native inventory management system with microservices architecture processing 1000+ transactions per minute",
    longDescription: "A scalable cloud-native inventory management system built using .NET Core and C#, implementing microservices architecture that handles high-volume transactions with enterprise-grade reliability.",
    image: "/api/placeholder/800/600",
    techStack: ["C#", ".NET Core", "Azure", "Microservices", "ASP.NET Web API", "Azure Service Bus", "Docker", "Azure DevOps"],
    tags: ["Full Stack", "Enterprise", "Cloud"],
    featured: true,
    category: "web",
    architecture: "Microservices architecture using .NET Core with Azure Service Bus for asynchronous communication. RESTful APIs built with ASP.NET Web API, deployed using Docker containers with CI/CD pipeline via Azure DevOps.",
    challenges: [
      "Handling 1000+ transactions per minute with minimal latency",
      "Designing scalable microservices for enterprise workloads",
      "Ensuring zero-downtime deployments in production"
    ],
    impact: [
      "Achieved 99.9% uptime with robust error handling",
      "Improved response time by 45% through optimized architecture",
      "Reduced deployment time by 60% with automated CI/CD pipeline",
      "Maintained zero-downtime deployments in production"
    ]
  },
  {
    id: "mental-health-chatbot",
    title: "Mental Health Chatbot",
    description: "Full-stack chatbot providing empathetic mental health support with real-time, context-aware responses",
    longDescription: "A compassionate mental health support chatbot that leverages ChatGPT Mini API to provide real-time, context-aware responses. Built with a focus on accessibility and user safety.",
    image: "/api/placeholder/800/600",
    techStack: ["Python", "React", "ChatGPT API", "RESTful APIs"],
    tags: ["Full Stack", "AI", "Healthcare"],
    featured: true,
    category: "ai",
    architecture: "Full-stack application with React frontend and Python backend. Integrated ChatGPT Mini API for natural language processing with robust content filtering and performance optimization.",
    challenges: [
      "Ensuring empathetic and context-aware responses",
      "Implementing robust content filtering for user safety",
      "Optimizing API performance for low latency"
    ],
    impact: [
      "Reduced latency by 25% through performance testing and optimization",
      "Enhanced system scalability to handle concurrent users",
      "Implemented accessibility features for inclusive user experience"
    ]
  },
  {
    id: "employee-management-portal",
    title: "Employee Management Portal",
    description: "Enterprise application handling 10,000+ daily transactions with 99.9% uptime using Java and Spring Boot",
    longDescription: "A robust enterprise employee management system architected using Java 8+, Spring Boot, and Oracle DB. Designed to handle high-volume transactions with optimized database operations and scalable architecture.",
    image: "/api/placeholder/800/600",
    techStack: ["Java", "Spring Boot", "Oracle DB", "JPA/Hibernate", "Spring MVC", "RESTful APIs", "Message Queuing"],
    tags: ["Backend", "Enterprise", "Database"],
    featured: true,
    category: "backend",
    architecture: "Enterprise architecture using Spring Boot with JPA/Hibernate for data persistence. RESTful APIs implemented using Spring MVC with Java Design Patterns. Message queuing system for handling peak registration periods.",
    challenges: [
      "Handling 10,000+ daily transactions with consistent performance",
      "Optimizing database operations for faster query execution",
      "Managing peak registration periods without system degradation",
      "Maintaining data consistency across high-volume operations"
    ],
    impact: [
      "Achieved 45% faster database operations through optimized SQL queries and connection pooling",
      "Maintained 99.9% uptime under high load conditions",
      "Reduced code complexity by 30% using Stream API",
      "Scalable architecture handles peak registration periods seamlessly"
    ]
  }
];

export const categories = ["all", "web", "ai", "backend"];

export function getProjectById(id: string): Project | undefined {
  return projects.find(p => p.id === id);
}

export function getFeaturedProjects(): Project[] {
  return projects.filter(p => p.featured);
}

export function getProjectsByCategory(category: string): Project[] {
  if (category === "all") return projects;
  return projects.filter(p => p.category === category);
}
