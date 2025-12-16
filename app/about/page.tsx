"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Code, Zap, Database, Cloud, Smartphone, Lock, Target, Heart, Coffee } from "lucide-react";

const skills = [
  { 
    name: "Languages", 
    icon: Code, 
    description: "C#, ASP.NET MVC, ASP.NET Web API, .NET Core, TypeScript, JavaScript, HTML5, CSS3, Python, Java, SQL" 
  },
  { 
    name: "Frameworks", 
    icon: Database, 
    description: "Microservices Architecture, RESTful APIs, SharePoint, ReactJS, Angular, NodeJS, NextJS, Express, Spring Boot" 
  },
  { 
    name: "DevOps & Tools", 
    icon: Cloud, 
    description: "Azure DevOps, CI/CD, Docker, Kubernetes, Terraform, Jenkins, Jest, Git, GitHub, PowerShell, IIS, Unit Testing" 
  },
  { 
    name: "Cloud & Databases", 
    icon: Smartphone, 
    description: "Azure Cloud Services, AWS, Infrastructure as Code, Oracle SQL, SQL Server, MySQL, MongoDB, Lambda" 
  },
  { 
    name: "Certifications", 
    icon: Lock, 
    description: "AWS Certified Cloud Practitioner, TryHackMe Jr Penetration Tester, Cisco Introduction to Packet Tracer" 
  },
];

const timeline = [
  {
    year: "2021 - 2025",
    title: "Full Stack Developer",
    company: "Vonte Tech Solutions (Freelance)",
    location: "Rock Hill, SC (Remote)",
    description: "Designed and developed 10+ full-stack software applications using SDLC methodology. Created technical documentation reducing user queries by 40%. Achieved 98% test coverage with zero critical bugs in production.",
  },
  {
    year: "2025",
    title: "Help Desk Support",
    company: "Direct Chassislink Inc.",
    location: "Charlotte, NC",
    description: "Upgraded 80 workstations (32%) in two months. Implemented automated PowerShell scripts reducing manual tasks. Resolved 100+ monthly technical issues with 98% customer satisfaction rate.",
  },
  {
    year: "2023 - 2024",
    title: "Front End Development Intern",
    company: "Coastal Carolina University",
    location: "Conway, SC",
    description: "Developed and maintained 5 web applications, improving load times by 24%. Implemented data validation processes increasing accuracy by 40%. Created end-user documentation and training materials.",
  },
];

const values = [
  {
    icon: Target,
    title: "Impact-Driven",
    description: "Building solutions that solve real problems and create value",
  },
  {
    icon: Heart,
    title: "User-Centric",
    description: "Always putting users first, ensuring great experiences",
  },
  {
    icon: Coffee,
    title: "Continuous Learning",
    description: "Staying curious and embracing new technologies and challenges",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-24 px-4 sm:px-6 lg:px-8 pb-20">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-5xl sm:text-6xl font-bold mb-4">About</h1>
          <p className="text-xl text-muted-foreground">
            Building systems that scale — and experiences people enjoy using
          </p>
        </motion.div>

        {/* Intro */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <div className="flex flex-col md:flex-row items-center md:items-start gap-8 mb-8">
            {/* Profile Photo */}
            <motion.div
              className="flex-shrink-0"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.5 }}
            >
              <div className="relative w-48 h-48 sm:w-56 sm:h-56 rounded-full overflow-hidden border-4 border-primary/20 shadow-lg">
                <Image
                  src="/profilepic.png"
                  alt="Devonte"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </motion.div>

            {/* Intro Text */}
            <div className="prose prose-lg dark:prose-invert max-w-none flex-1">
              <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                I&apos;m a software engineer based in South Carolina with a background in building full-stack applications and supporting enterprise IT systems. I enjoy creating clean, reliable software that solves real problems, whether that&apos;s developing web applications, working with cloud services, or improving internal tools.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                I&apos;ve worked in both freelance and corporate environments, which has helped me learn how to balance technical detail with real-world needs. I&apos;m always looking to grow, build meaningful projects, and contribute to teams that value curiosity, collaboration, and impact.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Education */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <h2 className="text-3xl font-bold mb-8 text-center">Education</h2>
          <div className="rounded-lg border border-border bg-card p-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
              <div>
                <h3 className="text-2xl font-semibold mb-1">Bachelor of Science in Information Technology</h3>
                <p className="text-lg text-muted-foreground">Coastal Carolina University</p>
              </div>
              <div className="text-right mt-4 md:mt-0">
                <p className="text-sm font-medium text-primary">Aug. 2020 – May 2024</p>
                <p className="text-sm text-muted-foreground">Conway, SC</p>
                <p className="text-sm font-medium mt-1">3.5 GPA</p>
              </div>
            </div>
            <div className="pt-4 border-t border-border">
              <p className="text-sm font-medium mb-2">Relevant Courses:</p>
              <p className="text-sm text-muted-foreground">
                Web Development, Data Algorithms, Software Engineering, Database Management, Computer Programming, 
                Mobile App Development, System Administration, Systems Integration, Network Management
              </p>
            </div>
          </div>
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          <h2 className="text-3xl font-bold mb-8 text-center">Technical Skills</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {skills.map((skill, index) => (
              <motion.div
                key={skill.name}
                className="p-6 rounded-lg border border-border bg-card hover:border-primary/50 transition-colors group cursor-pointer"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + index * 0.1, duration: 0.5 }}
                whileHover={{ y: -5, scale: 1.02 }}
              >
                <skill.icon className="h-8 w-8 text-primary mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="text-xl font-semibold mb-2">{skill.name}</h3>
                <p className="text-sm text-muted-foreground">{skill.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Timeline */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.6 }}
        >
          <h2 className="text-3xl font-bold mb-8 text-center">Journey</h2>
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-border" />
            <div className="space-y-12">
              {timeline.map((item, index) => (
                <motion.div
                  key={index}
                  className="relative pl-20"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-6 top-2 h-4 w-4 rounded-full bg-primary border-4 border-background" />
                  <div className="text-sm font-semibold text-primary mb-1">{item.year}</div>
                  <h3 className="text-xl font-semibold mb-1">{item.title}</h3>
                  <div className="text-sm font-medium text-foreground/80 mb-2">
                    {item.company} · {item.location}
                  </div>
                  <p className="text-muted-foreground">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Values */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.6 }}
        >
          <h2 className="text-3xl font-bold mb-8 text-center">What I Care About</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                className="p-6 rounded-lg border border-border bg-card text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
              >
                <value.icon className="h-10 w-10 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">{value.title}</h3>
                <p className="text-sm text-muted-foreground">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
