"use client";

import { use } from "react";
import { notFound } from "next/navigation";
import { motion } from "framer-motion";
import { Github, ExternalLink, ArrowLeft, Code, Zap, Target, Globe, Brain, Database, Server, Bot, Gamepad2 } from "lucide-react";
import Link from "next/link";
import { getProjectById } from "@/lib/projects";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

// Map project categories to icons (same as project card)
const getProjectIcon = (category?: string, tags?: string[]) => {
  if (tags?.some(tag => tag.toLowerCase().includes("game") || tag.toLowerCase().includes("gaming"))) {
    return Gamepad2;
  }
  if (tags?.some(tag => tag.toLowerCase().includes("ai") || tag.toLowerCase().includes("machine learning") || tag.toLowerCase().includes("automation"))) {
    return Brain;
  }
  if (tags?.some(tag => tag.toLowerCase().includes("scraper") || tag.toLowerCase().includes("automation"))) {
    return Bot;
  }
  
  switch (category?.toLowerCase()) {
    case "web":
      return Globe;
    case "ai":
      return Brain;
    case "backend":
      return Server;
    case "automation":
      return Bot;
    case "gaming":
      return Gamepad2;
    default:
      return Code;
  }
};

const getProjectGradient = (category?: string, tags?: string[]) => {
  if (tags?.some(tag => tag.toLowerCase().includes("game") || tag.toLowerCase().includes("gaming"))) {
    return "from-purple-500/30 via-pink-500/20 to-purple-500/30";
  }
  if (tags?.some(tag => tag.toLowerCase().includes("ai") || tag.toLowerCase().includes("automation"))) {
    return "from-blue-500/30 via-cyan-500/20 to-blue-500/30";
  }
  
  switch (category?.toLowerCase()) {
    case "web":
      return "from-primary/30 via-blue-500/20 to-primary/30";
    case "ai":
      return "from-blue-500/30 via-cyan-500/20 to-blue-500/30";
    case "backend":
      return "from-green-500/30 via-emerald-500/20 to-green-500/30";
    case "automation":
      return "from-orange-500/30 via-amber-500/20 to-orange-500/30";
    case "gaming":
      return "from-purple-500/30 via-pink-500/20 to-purple-500/30";
    default:
      return "from-primary/30 via-purple-500/20 to-primary/30";
  }
};

interface ProjectDetailPageProps {
  params: Promise<{ id: string }>;
}

export default function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  const { id } = use(params);
  const project = getProjectById(id);

  if (!project) {
    notFound();
  }

  const ProjectIcon = getProjectIcon(project.category, project.tags);
  const gradientClasses = getProjectGradient(project.category, project.tags);

  return (
    <div className="min-h-screen pt-24 px-4 sm:px-6 lg:px-8 pb-20">
      <div className="max-w-4xl mx-auto">
        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Button asChild variant="ghost" className="mb-8">
            <Link href="/projects">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Projects
            </Link>
          </Button>
        </motion.div>

        {/* Hero Icon Display */}
        <motion.div
          className={cn("relative h-48 xs:h-64 sm:h-96 rounded-xl overflow-hidden mb-6 sm:mb-8 bg-gradient-to-br flex items-center justify-center group", gradientClasses)}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
        >
          {/* Decorative elements */}
          <div className="absolute top-0 left-0 w-24 h-24 sm:w-32 sm:h-32 rounded-full bg-white/5 blur-2xl opacity-50" />
          <div className="absolute bottom-0 right-0 w-32 h-32 sm:w-40 sm:h-40 rounded-full bg-white/5 blur-2xl opacity-50" />
          
          {/* Icon */}
          <motion.div
            className="relative z-10"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            whileHover={{ scale: 1.1, rotate: 5 }}
          >
            <div className="relative">
              <div className="absolute inset-0 bg-primary/20 blur-3xl opacity-50 group-hover:opacity-100 transition-opacity" />
              <ProjectIcon className="relative h-24 w-24 xs:h-32 xs:w-32 sm:h-40 sm:w-40 text-primary drop-shadow-2xl" strokeWidth={1.5} />
            </div>
          </motion.div>
          
          {/* Shine effect */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
            animate={{ x: ["-100%", "200%"] }}
            transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
          />
        </motion.div>

        {/* Title & Links */}
        <motion.div
          className="mb-6 sm:mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4">{project.title}</h1>
          <p className="text-lg sm:text-xl text-muted-foreground mb-4 sm:mb-6">{project.longDescription}</p>

          <div className="flex flex-wrap gap-4">
            {project.githubUrl && (
              <Button asChild>
                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                  <Github className="mr-2 h-4 w-4" />
                  View Code
                </a>
              </Button>
            )}
            {project.liveUrl && (
              <Button asChild variant="outline">
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="mr-2 h-4 w-4" />
                  Live Demo
                </a>
              </Button>
            )}
          </div>
        </motion.div>

        {/* Tech Stack */}
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
            <Code className="h-6 w-6" />
            Tech Stack
          </h2>
          <div className="flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="px-4 py-2 bg-accent rounded-lg text-sm font-medium"
              >
                {tech}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Architecture */}
        {project.architecture && (
          <motion.div
            className="mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
              <Zap className="h-6 w-6" />
              Architecture
            </h2>
            <p className="text-muted-foreground leading-relaxed">{project.architecture}</p>
          </motion.div>
        )}

        {/* Challenges */}
        {project.challenges && project.challenges.length > 0 && (
          <motion.div
            className="mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            <h2 className="text-2xl font-semibold mb-4">Challenges</h2>
            <ul className="space-y-3">
              {project.challenges.map((challenge, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="text-primary mt-1">•</span>
                  <span className="text-muted-foreground">{challenge}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        )}

        {/* Impact */}
        {project.impact && project.impact.length > 0 && (
          <motion.div
            className="mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
          >
            <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
              <Target className="h-6 w-6" />
              Impact
            </h2>
            <ul className="space-y-3">
              {project.impact.map((impact, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="text-primary mt-1">✓</span>
                  <span className="text-muted-foreground">{impact}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </div>
    </div>
  );
}


