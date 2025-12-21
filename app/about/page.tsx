"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Code, Zap, Database, Cloud, Smartphone, Lock, Target, Heart, Coffee, GraduationCap, Briefcase, Sparkles } from "lucide-react";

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
    <div className="min-h-screen pt-24 px-4 sm:px-6 lg:px-8 pb-20 relative overflow-hidden">
      {/* Background effects */}
      <div className="fixed inset-0 bg-gradient-to-br from-primary/5 via-transparent to-purple-500/5 pointer-events-none" />
      <div className="fixed inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none opacity-50" />
      
      <div className="max-w-4xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <motion.h1
            className="text-4xl xs:text-5xl sm:text-6xl lg:text-7xl font-bold mb-4 sm:mb-6 bg-gradient-to-r from-foreground via-primary to-purple-500 bg-clip-text text-transparent px-2"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            About
          </motion.h1>
          <motion.p
            className="text-lg sm:text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto px-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            Building systems that scale — and experiences people enjoy using
          </motion.p>
          
          {/* Decorative line */}
          <motion.div
            className="flex items-center justify-center gap-4 mt-8"
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            <div className="h-px w-20 bg-gradient-to-r from-transparent to-primary/50" />
            <div className="h-2 w-2 rounded-full bg-primary" />
            <div className="h-px w-20 bg-gradient-to-l from-transparent to-primary/50" />
          </motion.div>
        </motion.div>

        {/* Intro */}
        <motion.div
          className="mb-20"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <div className="flex flex-col md:flex-row items-center md:items-start gap-10 mb-8">
            {/* Profile Photo */}
            <motion.div
              className="flex-shrink-0 relative group"
              initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ delay: 0.4, duration: 0.6, type: "spring" }}
              whileHover={{ scale: 1.05 }}
            >
              {/* Animated border gradient */}
              <motion.div
                className="absolute inset-0 rounded-full bg-gradient-to-r from-primary via-purple-500 to-primary opacity-75 blur-xl group-hover:opacity-100 transition-opacity duration-500"
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              />
              <div className="relative w-40 h-40 xs:w-52 xs:h-52 sm:w-64 sm:h-64 rounded-full overflow-hidden border-4 border-primary/30 shadow-2xl shadow-primary/20 bg-gradient-to-br from-primary/20 to-purple-500/20 p-1">
                <div className="w-full h-full rounded-full overflow-hidden bg-background">
                  <Image
                    src="/profilepic.png"
                    alt="Devonte"
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
              </div>
            </motion.div>

            {/* Intro Text */}
            <motion.div
              className="prose prose-lg dark:prose-invert max-w-none flex-1 space-y-4"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
            >
              <p className="text-base sm:text-lg text-muted-foreground leading-relaxed px-4 md:px-0">
                I&apos;m a software engineer based in South Carolina with a background in building full-stack applications and supporting enterprise IT systems. I enjoy creating clean, reliable software that solves real problems, whether that&apos;s developing web applications, working with cloud services, or improving internal tools.
              </p>
              <p className="text-base sm:text-lg text-muted-foreground leading-relaxed px-4 md:px-0">
                I&apos;ve worked in both freelance and corporate environments, which has helped me learn how to balance technical detail with real-world needs. I&apos;m always looking to grow, build meaningful projects, and contribute to teams that value curiosity, collaboration, and impact.
              </p>
            </motion.div>
          </div>
        </motion.div>

        {/* Education */}
        <motion.div
          className="mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center justify-center gap-2 sm:gap-3 mb-6 sm:mb-10">
            <GraduationCap className="h-6 w-6 sm:h-7 sm:w-7 text-primary" />
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
              Education
            </h2>
          </div>
          <motion.div
            className="relative rounded-2xl border border-border bg-card/50 backdrop-blur-sm p-4 sm:p-6 md:p-8 shadow-lg shadow-black/5 dark:shadow-black/20 overflow-hidden group"
            whileHover={{ y: -4, shadow: "0 20px 40px rgba(0,0,0,0.1)" }}
            transition={{ duration: 0.3 }}
          >
            {/* Background gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            <div className="relative z-10">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4 sm:mb-6 gap-4">
                <div>
                  <h3 className="text-xl sm:text-2xl font-semibold mb-2 bg-gradient-to-r from-foreground to-primary bg-clip-text text-transparent">
                    Bachelor of Science in Information Technology
                  </h3>
                  <p className="text-base sm:text-lg text-muted-foreground flex items-center gap-2">
                    <span>Coastal Carolina University</span>
                  </p>
                </div>
                <div className="text-left md:text-right space-y-1">
                  <p className="text-sm font-semibold text-primary">Aug. 2020 – May 2024</p>
                  <p className="text-sm text-muted-foreground">Conway, SC</p>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20">
                    <span className="text-sm font-semibold text-primary">3.5 GPA</span>
                  </div>
                </div>
              </div>
              <div className="pt-6 border-t border-border">
                <p className="text-sm font-semibold mb-3 text-foreground">Relevant Courses:</p>
                <div className="flex flex-wrap gap-2">
                  {["Web Development", "Data Algorithms", "Software Engineering", "Database Management", "Computer Programming", "Mobile App Development", "System Administration", "Systems Integration", "Network Management"].map((course, index) => (
                    <motion.span
                      key={course}
                      className="text-xs px-3 py-1.5 bg-accent/50 hover:bg-accent rounded-lg text-muted-foreground border border-border/50"
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.03 }}
                      whileHover={{ scale: 1.05, backgroundColor: "hsl(var(--primary) / 0.1)" }}
                    >
                      {course}
                    </motion.span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          className="mb-20"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center justify-center gap-2 sm:gap-3 mb-6 sm:mb-10">
            <Code className="h-6 w-6 sm:h-7 sm:w-7 text-primary" />
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
              Technical Skills
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {skills.map((skill, index) => (
              <motion.div
                key={skill.name}
                className="relative group p-6 rounded-xl border border-border bg-card/50 backdrop-blur-sm hover:border-primary/50 transition-all duration-300 cursor-pointer overflow-hidden shadow-lg shadow-black/5 dark:shadow-black/20"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ y: -8, scale: 1.02, shadow: "0 20px 40px rgba(0,0,0,0.15)" }}
              >
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Icon */}
                <motion.div
                  className="relative z-10 w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                >
                  <skill.icon className="h-6 w-6 text-primary" />
                </motion.div>
                
                <div className="relative z-10">
                  <h3 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors">
                    {skill.name}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {skill.description}
                  </p>
                </div>
                
                {/* Corner accent */}
                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-bl-full" />
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Timeline */}
        <motion.div
          className="mb-20"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center justify-center gap-2 sm:gap-3 mb-6 sm:mb-10">
            <Briefcase className="h-6 w-6 sm:h-7 sm:w-7 text-primary" />
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
              Journey
            </h2>
          </div>
          <div className="relative">
            {/* Animated timeline line */}
            <motion.div
              className="absolute left-4 xs:left-6 sm:left-8 md:left-12 top-0 bottom-0 w-1 bg-gradient-to-b from-primary via-primary/50 to-primary/20 rounded-full"
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: "easeOut" }}
            />
            <div className="space-y-12 sm:space-y-16">
              {timeline.map((item, index) => (
                <motion.div
                  key={index}
                  className="relative pl-12 xs:pl-16 sm:pl-20 md:pl-28"
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15, duration: 0.6 }}
                >
                  {/* Timeline dot with pulse animation */}
                  <motion.div
                    className="absolute left-2 xs:left-3 sm:left-5 md:left-9 top-2 z-20"
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.15 + 0.2, type: "spring" }}
                  >
                    <div className="absolute inset-0 rounded-full bg-primary/30 animate-ping" />
                    <div className="relative h-4 w-4 sm:h-5 sm:w-5 rounded-full bg-primary border-2 sm:border-4 border-background shadow-lg shadow-primary/50" />
                  </motion.div>
                  
                  {/* Content card */}
                  <motion.div
                    className="relative rounded-xl border border-border bg-card/50 backdrop-blur-sm p-4 sm:p-6 shadow-lg shadow-black/5 dark:shadow-black/20 group"
                    whileHover={{ x: 10, shadow: "0 20px 40px rgba(0,0,0,0.1)" }}
                    transition={{ duration: 0.3 }}
                  >
                    {/* Background gradient */}
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-xl" />
                    
                    <div className="relative z-10">
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 mb-3">
                        <span className="text-xs font-semibold text-primary">{item.year}</span>
                      </div>
                      <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                        {item.title}
                      </h3>
                      <div className="flex flex-wrap items-center gap-2 text-sm font-medium text-foreground/70 mb-3">
                        <span>{item.company}</span>
                        <span className="text-muted-foreground">·</span>
                        <span className="text-muted-foreground">{item.location}</span>
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Values */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center justify-center gap-2 sm:gap-3 mb-6 sm:mb-10">
            <Heart className="h-6 w-6 sm:h-7 sm:w-7 text-primary" />
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
              What I Care About
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                className="relative group p-6 sm:p-8 rounded-xl border border-border bg-card/50 backdrop-blur-sm text-center overflow-hidden shadow-lg shadow-black/5 dark:shadow-black/20"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ y: -8, scale: 1.03, shadow: "0 20px 40px rgba(0,0,0,0.15)" }}
              >
                {/* Background gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Icon */}
                <motion.div
                  className="relative z-10 w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-6 group-hover:bg-primary/20 transition-colors"
                  whileHover={{ scale: 1.15, rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <value.icon className="h-8 w-8 text-primary" />
                </motion.div>
                
                <div className="relative z-10">
                  <h3 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors">
                    {value.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {value.description}
                  </p>
                </div>
                
                {/* Corner accent */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-bl-full" />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
