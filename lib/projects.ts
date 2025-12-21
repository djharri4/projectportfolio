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
    id: "gradebook-management-system",
    title: "Gradebook Management System",
    description: "C# .NET application with MySQL and Entity Framework Core for comprehensive student grade tracking",
    longDescription: "A full-featured gradebook application built with C# and .NET, utilizing MySQL database and Entity Framework Core for efficient data access and migrations. Features comprehensive student performance tracking and analytical capabilities.",
    image: "/api/placeholder/800/600",
    techStack: ["C#", ".NET", "MySQL", "Entity Framework Core", "Data Modeling"],
    tags: ["Full Stack", "Education", "Database"],
    featured: true,
    category: "web",
    architecture: "Built with C# and .NET framework, using Entity Framework Core for database access and migrations. Relational database design with many-to-many relationships between Students, Subjects, and Grades.",
    challenges: [
      "Designing complex many-to-many relationships in relational database",
      "Implementing efficient CRUD operations with EF Core",
      "Creating analytical SQL queries for performance tracking",
      "Managing database migrations and schema changes"
    ],
    impact: [
      "Implemented full CRUD functionality for comprehensive grade management",
      "Created analytical SQL queries for student performance tracking",
      "Developed average grade calculations and top-performer detection",
      "Demonstrated strong skills in C# .NET architecture and data modeling"
    ]
  },
  {
    id: "industrial-trade-show-scraper",
    title: "Industrial Trade Show Scraper",
    description: "Python automation tool for scraping exhibitor data from FabTech 2025 trade show directory",
    longDescription: "A sophisticated Python web scraping tool built for Max Lauer, an industrial sales account executive. Automates data extraction from trade show directories with robust error handling and data export capabilities.",
    image: "/api/placeholder/800/600",
    techStack: ["Python", "Playwright", "BeautifulSoup", "Data Analysis", "Automation"],
    tags: ["Automation", "Data Analysis", "Web Scraping"],
    featured: true,
    category: "automation",
    architecture: "Python-based automation tool using Playwright for browser automation and BeautifulSoup for structured HTML parsing. Implements retry logic, error handling, and data export to CSV/Excel formats.",
    challenges: [
      "Handling dynamic web content and JavaScript-rendered pages",
      "Implementing robust retry logic for unreliable network conditions",
      "Parsing complex HTML structures to extract structured data",
      "Filtering and cleaning datasets for export"
    ],
    impact: [
      "Extracted company names, booth numbers, categories, and contact details",
      "Implemented domain filtering for clean, usable datasets",
      "Automated data collection saving hours of manual work",
      "Demonstrated ethical web scraping practices"
    ]
  },
  {
    id: "real-time-input-automation",
    title: "Real-Time Input Automation System",
    description: "Hardware-software integrated system using Cronus Zen for Mortal Kombat 11 automation",
    longDescription: "An innovative hardware-software integration project that automates controller inputs for Mortal Kombat 11. Features frame-accurate timing and event-driven processing for precise gameplay automation.",
    image: "/api/placeholder/800/600",
    techStack: ["C#", "Hardware Integration", "Cronus Zen", "Event-Driven Programming", "Algorithms"],
    tags: ["Hardware", "Automation", "Gaming"],
    category: "automation",
    architecture: "C# application integrated with Cronus Zen hardware device. Implements event-driven architecture with algorithmic timing for frame-accurate controller input automation.",
    challenges: [
      "Translating software logic into precise physical controller actions",
      "Achieving frame-accurate timing for combo sequences",
      "Building pseudo-reactionary autoblock system",
      "Managing real-time input automation without lag"
    ],
    impact: [
      "Automated six combo sequences with precision",
      "Built pseudo-reactionary autoblock system with frame-accurate timing",
      "Demonstrated real-time controller input automation capabilities",
      "Showcased ability to bridge software and hardware systems"
    ]
  },
  {
    id: "mental-health-chatbot",
    title: "Mental Health Chatbot",
    description: "Full-stack chatbot with Python backend and React frontend, integrated with ChatGPT API",
    longDescription: "A compassionate mental health support chatbot created for JDE/Confidential Client. Features Python backend with React interface transition, integrated ChatGPT Mini API for empathetic response generation.",
    image: "/api/placeholder/800/600",
    techStack: ["Python", "React", "JavaScript", "ChatGPT API", "API Development"],
    tags: ["Full Stack", "AI", "Healthcare"],
    featured: true,
    category: "ai",
    architecture: "Full-stack application with Python backend and React frontend. Integrated ChatGPT Mini API for natural language processing. Transitioned from Python-only to React interface for better accessibility.",
    challenges: [
      "Ensuring supportive and empathetic response generation",
      "Implementing content-filtering safeguards for safe conversations",
      "Transitioning from Python backend to React interface",
      "Optimizing API performance for real-time responses"
    ],
    impact: [
      "Created accessible UI for positive user experience",
      "Implemented content-filtering for safe conversation handling",
      "Integrated ChatGPT API for empathetic response generation",
      "Focused on accessibility and user safety"
    ]
  },
  {
    id: "mortal-kombat-info-dashboard",
    title: "Mortal Kombat Info Dashboard",
    description: "Java console application with MySQL database for Mortal Kombat 1 character data management",
    longDescription: "A Java console application built for Jaquon Williams, connected to MySQL database for comprehensive Mortal Kombat 1 character data. Features secure database operations and formatted data display.",
    image: "/api/placeholder/800/600",
    techStack: ["Java", "MySQL", "SQL", "JDBC", "Debugging"],
    tags: ["Backend", "Database", "Gaming"],
    category: "gaming",
    architecture: "Java console application using JDBC for MySQL database connectivity. Implements secure prepared statements for database operations with error handling and data retrieval utilities.",
    challenges: [
      "Designing database schema for character data",
      "Implementing secure database operations with JDBC",
      "Formatting console output for readable display",
      "Handling errors gracefully in console application"
    ],
    impact: [
      "Implemented character bios, special moves, and fatalities database",
      "Used secure prepared statements for SQL injection prevention",
      "Added comprehensive error handling and console formatting",
      "Created data retrieval utilities for efficient access"
    ]
  },
  {
    id: "harris-task-manager",
    title: "Harris Task Manager",
    description: "Full-stack task manager with Firebase authentication and real-time Cloud Firestore updates",
    longDescription: "A full-stack task management application featuring secure Firebase authentication and real-time updates using Cloud Firestore. Responsive front-end for efficient task management.",
    image: "/api/placeholder/800/600",
    techStack: ["React", "JavaScript", "Firebase", "Cloud Firestore", "Authentication", "Data Management"],
    tags: ["Full Stack", "Productivity", "Real-time"],
    featured: true,
    category: "web",
    liveUrl: "https://66f9d7fd84cc0e814a8ec44d--jocular-kitsune-ff60b4.netlify.app/",
    architecture: "React frontend with Firebase backend. Uses Firebase Authentication for secure user access and Cloud Firestore for real-time data synchronization. Responsive design for all devices.",
    challenges: [
      "Implementing secure authentication with Firebase",
      "Managing real-time data synchronization",
      "Building responsive UI for task management",
      "Handling concurrent updates across multiple users"
    ],
    impact: [
      "Developed secure Firebase authentication system",
      "Implemented real-time updates using Cloud Firestore",
      "Built responsive front-end for efficient task management",
      "Enabled users to create, update, and delete tasks seamlessly"
    ]
  },
  {
    id: "course-class-scheduler",
    title: "Course/Class Scheduler",
    description: "Python-based class scheduling system with secure authentication and MySQL database",
    longDescription: "A class scheduling system built for Deandre Harris at York Tech. Features secure user authentication and comprehensive course management across academic terms.",
    image: "/api/placeholder/800/600",
    techStack: ["Python", "MySQL", "Authentication", "SQL"],
    tags: ["Backend", "Education", "Database"],
    category: "backend",
    architecture: "Python application with MySQL database for persistent data storage. Implements secure user authentication and term-based course validation with duplicate prevention.",
    challenges: [
      "Implementing secure user authentication",
      "Preventing duplicate course entries",
      "Validating courses across academic terms",
      "Maintaining data integrity in MySQL"
    ],
    impact: [
      "Enabled adding, viewing, and removing courses across terms",
      "Implemented duplicate prevention mechanisms",
      "Added term-based validation for course scheduling",
      "Used MySQL for long-term data storage and integrity"
    ]
  },
  {
    id: "table-tennis-mania",
    title: "Table Tennis Mania",
    description: "Fast-paced table tennis game built with React and HTML5 Canvas",
    longDescription: "A fast-paced table tennis game created for a confidential client. Built using React and HTML5 Canvas with advanced game mechanics including AI paddle logic and physics simulation.",
    image: "/api/placeholder/800/600",
    techStack: ["React", "JavaScript", "HTML5 Canvas", "Game Development"],
    tags: ["Frontend", "Gaming", "Canvas"],
    category: "gaming",
    architecture: "React application using HTML5 Canvas for game rendering. Implements AI paddle logic, ball physics, collision detection, and real-time state management for smooth gameplay.",
    challenges: [
      "Implementing realistic ball physics and collision detection",
      "Creating AI paddle logic for challenging gameplay",
      "Managing real-time game state updates",
      "Optimizing Canvas rendering for smooth performance"
    ],
    impact: [
      "Created fast-paced table tennis game with smooth gameplay",
      "Implemented AI paddle logic for engaging experience",
      "Developed ball physics and collision detection system",
      "Managed game rendering, sound, and real-time state updates"
    ]
  },
  {
    id: "employee-form-application",
    title: "Employee Form Application",
    description: "React application for employee data management with local storage persistence",
    longDescription: "A responsive employee form system for adding and managing employee data. Features dynamic routing and local storage for persistent data handling.",
    image: "/api/placeholder/800/600",
    techStack: ["React", "JavaScript", "Local Storage", "Data Management"],
    tags: ["Frontend", "Data Management"],
    category: "web",
    architecture: "React application with client-side data persistence using Local Storage. Implements dynamic routing between home, form, and employee list pages.",
    challenges: [
      "Implementing dynamic routing in React",
      "Managing data persistence with Local Storage",
      "Building responsive form system",
      "Handling data validation and error states"
    ],
    impact: [
      "Developed responsive employee form system",
      "Implemented dynamic routing between pages",
      "Integrated local storage for persistent data handling",
      "Created efficient employee data management interface"
    ]
  },
  {
    id: "enterprise-inventory-management",
    title: "Enterprise Inventory Management System",
    description: "Cloud-native inventory system with microservices architecture processing 1000+ transactions per minute",
    longDescription: "A scalable cloud-native inventory management system built for Coastal Carolina University. Implements microservices architecture with Azure services for enterprise-grade reliability.",
    image: "/api/placeholder/800/600",
    techStack: ["C#", ".NET Core", "Azure", "Microservices", "ASP.NET Web API", "Azure Service Bus", "Docker", "Azure DevOps"],
    tags: ["Full Stack", "Enterprise", "Cloud"],
    featured: true,
    confidential: true,
    category: "web",
    architecture: "Microservices architecture using .NET Core with Azure Service Bus for asynchronous communication. RESTful APIs built with ASP.NET Web API, deployed using Docker containers with CI/CD pipeline via Azure DevOps.",
    challenges: [
      "Handling 1000+ transactions per minute with minimal latency",
      "Designing scalable microservices for enterprise workloads",
      "Ensuring zero-downtime deployments in production",
      "Managing distributed system complexity"
    ],
    impact: [
      "Achieved 99.9% uptime with robust error handling",
      "Improved response time by 45% through optimized architecture",
      "Reduced deployment time by 60% with automated CI/CD pipeline",
      "Maintained zero-downtime deployments in production"
    ]
  },
  {
    id: "web-services-api",
    title: "Web Services API",
    description: "Secured REST API for movie data management with authentication and CRUD operations",
    longDescription: "A secured REST API developed for Coastal Carolina University for movie data management. Features comprehensive CRUD operations with authentication and authorization.",
    image: "/api/placeholder/800/600",
    techStack: ["Node.js", "Express", "API Development", "Authentication", "Authorization"],
    tags: ["Backend", "API", "REST"],
    confidential: true,
    category: "backend",
    architecture: "Node.js and Express.js REST API with authentication and authorization middleware. Database integration for efficient data retrieval and updating operations.",
    challenges: [
      "Implementing secure authentication and authorization",
      "Designing efficient API endpoints",
      "Integrating database operations",
      "Ensuring API security and data validation"
    ],
    impact: [
      "Developed secured API for movie data management",
      "Implemented comprehensive CRUD operations",
      "Added authentication/authorization for secure access",
      "Designed endpoints for efficient data retrieval and updating"
    ]
  },
  {
    id: "employee-management-portal",
    title: "Employee Management Portal",
    description: "Enterprise application handling 10,000+ daily transactions with 99.9% uptime using Java and Spring Boot",
    longDescription: "A robust enterprise employee management system built for Coastal Carolina University. Architected using Java 8+, Spring Boot, and Oracle DB with optimized database operations.",
    image: "/api/placeholder/800/600",
    techStack: ["Java", "Spring Boot", "Oracle DB", "JPA/Hibernate", "Spring MVC", "RESTful APIs", "Message Queuing"],
    tags: ["Backend", "Enterprise", "Database"],
    featured: true,
    confidential: true,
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
  },
  {
    id: "custom-date-holiday-processing",
    title: "Custom Date & Holiday Processing System",
    description: ".NET application for calculating custom dates and processing holidays with comprehensive unit testing",
    longDescription: "A sophisticated .NET application built for Coastal Carolina University that calculates custom dates and processes holidays based on dynamic business rules. Features comprehensive unit testing with TDD practices.",
    image: "/api/placeholder/800/600",
    techStack: ["C#", ".NET", "xUnit", "NUnit", "TDD", "Algorithms", "SOLID Principles"],
    tags: ["Backend", "Testing", "Algorithms"],
    confidential: true,
    category: "backend",
    architecture: ".NET application with modular, reusable service classes following SOLID principles. Comprehensive unit test suite using xUnit/NUnit covering edge cases and business logic validation.",
    challenges: [
      "Implementing complex date-time manipulation algorithms",
      "Handling edge cases like leap years and time zones",
      "Designing modular, testable service classes",
      "Applying TDD practices for reliable code"
    ],
    impact: [
      "Built comprehensive date and holiday calculation system",
      "Implemented algorithms for U.S. federal holidays and business rules",
      "Developed extensive unit test suite covering edge cases",
      "Applied TDD practices to improve stability and reduce bugs",
      "Demonstrated strong understanding of SOLID principles and maintainable code"
    ]
  }
];

export const categories = ["all", "web", "ai", "backend", "automation", "gaming"];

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
