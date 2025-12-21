"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { 
  ExternalLink, 
  Github, 
  Lock, 
  Globe, 
  Brain, 
  Database, 
  Code, 
  Gamepad2, 
  Rocket,
  Bot,
  FileCode,
  Server
} from "lucide-react";
import { Project } from "@/lib/projects";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  project: Project;
  className?: string;
}

// Map project categories to icons
const getProjectIcon = (category?: string, tags?: string[]) => {
  // Check tags first for more specific icons
  if (tags?.some(tag => tag.toLowerCase().includes("game") || tag.toLowerCase().includes("gaming"))) {
    return Gamepad2;
  }
  if (tags?.some(tag => tag.toLowerCase().includes("ai") || tag.toLowerCase().includes("machine learning") || tag.toLowerCase().includes("automation"))) {
    return Brain;
  }
  if (tags?.some(tag => tag.toLowerCase().includes("scraper") || tag.toLowerCase().includes("automation"))) {
    return Bot;
  }
  
  // Then check category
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

// Map categories to gradient colors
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

export function ProjectCard({ project, className }: ProjectCardProps) {
  const ProjectIcon = getProjectIcon(project.category, project.tags);
  const gradientClasses = getProjectGradient(project.category, project.tags);

  return (
    <motion.div
      className={cn("group relative", className)}
      whileHover={{ y: -8, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
    >
      <Link href={`/projects/${project.id}`}>
        <div className="relative overflow-hidden rounded-xl border border-border bg-card h-full cursor-pointer shadow-lg shadow-black/5 dark:shadow-black/20 group-hover:shadow-xl group-hover:shadow-primary/10 transition-all duration-300">
          {/* Icon Display */}
          <div className={cn("relative h-48 bg-gradient-to-br overflow-hidden flex items-center justify-center", gradientClasses)}>
            <motion.div
              className={cn("absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-500", gradientClasses)}
              initial={false}
            />
            
            {/* Icon Container */}
            <motion.div
              className="relative z-10 flex items-center justify-center"
              initial={{ scale: 0.8, opacity: 0.8 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
              whileHover={{ scale: 1.2, rotate: 5 }}
            >
              <div className="relative">
                {/* Icon glow effect */}
                <div className="absolute inset-0 bg-primary/20 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Main icon */}
                <ProjectIcon className="relative h-16 w-16 xs:h-20 xs:w-20 sm:h-24 sm:w-24 text-primary drop-shadow-lg" strokeWidth={1.5} />
              </div>
            </motion.div>
            
            {/* Decorative circles */}
            <div className="absolute top-4 left-4 w-16 h-16 rounded-full bg-white/5 blur-xl opacity-50 group-hover:opacity-100 transition-opacity" />
            <div className="absolute bottom-4 right-4 w-20 h-20 rounded-full bg-white/5 blur-xl opacity-50 group-hover:opacity-100 transition-opacity" />
            
            {project.confidential && (
              <motion.div
                className="absolute top-4 right-4 z-20 flex items-center gap-2 bg-background/90 backdrop-blur-md px-3 py-1.5 rounded-full text-sm border border-border/50 shadow-lg"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2 }}
              >
                <Lock className="h-4 w-4" />
                <span>Confidential</span>
              </motion.div>
            )}
            
            {/* Animated shine effect */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"
              initial={false}
            />
          </div>

          {/* Content */}
          <div className="p-4 sm:p-6 relative z-10">
            <h3 className="text-lg sm:text-xl font-semibold mb-2 sm:mb-3 group-hover:text-primary transition-colors duration-300">
              {project.title}
            </h3>
            <p className="text-sm sm:text-base text-muted-foreground mb-4 sm:mb-5 line-clamp-2 leading-relaxed">
              {project.description}
            </p>

            {/* Tech Stack */}
            <div className="flex flex-wrap gap-2 mb-5">
              {project.techStack.slice(0, 3).map((tech, index) => (
                <motion.span
                  key={tech}
                  className="text-xs px-3 py-1.5 bg-accent/50 hover:bg-accent rounded-lg text-muted-foreground font-medium border border-border/50"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ scale: 1.1, backgroundColor: "hsl(var(--primary) / 0.1)" }}
                >
                  {tech}
                </motion.span>
              ))}
              {project.techStack.length > 3 && (
                <span className="text-xs px-3 py-1.5 bg-accent/50 rounded-lg text-muted-foreground font-medium border border-border/50">
                  +{project.techStack.length - 3}
                </span>
              )}
            </div>

            {/* Links */}
            <motion.div
              className="flex items-center gap-4 pt-4 border-t border-border"
              initial={{ opacity: 0, y: 10 }}
              whileHover={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              {project.githubUrl && (
                <motion.a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors font-medium"
                  whileHover={{ x: 5 }}
                >
                  <Github className="h-4 w-4" />
                  <span>Code</span>
                </motion.a>
              )}
              {project.liveUrl && (
                <motion.a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors font-medium"
                  whileHover={{ x: 5 }}
                >
                  <ExternalLink className="h-4 w-4" />
                  <span>Live</span>
                </motion.a>
              )}
            </motion.div>
          </div>

          {/* Enhanced hover effect */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-purple-500/10 opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-500"
            initial={false}
          />
          
          {/* Corner accent */}
          <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-bl-full" />
        </div>
      </Link>
    </motion.div>
  );
}


