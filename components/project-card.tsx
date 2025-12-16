"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ExternalLink, Github, Lock } from "lucide-react";
import { Project } from "@/lib/projects";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  project: Project;
  className?: string;
}

export function ProjectCard({ project, className }: ProjectCardProps) {
  return (
    <motion.div
      className={cn("group relative", className)}
      whileHover={{ y: -5 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
    >
      <Link href={`/projects/${project.id}`}>
        <div className="relative overflow-hidden rounded-lg border border-border bg-card h-full cursor-pointer">
          {/* Image */}
          <div className="relative h-48 bg-gradient-to-br from-primary/20 to-purple-500/20 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent z-10" />
            {project.confidential && (
              <div className="absolute top-4 right-4 z-20 flex items-center gap-2 bg-background/80 backdrop-blur-sm px-3 py-1 rounded-full text-sm">
                <Lock className="h-4 w-4" />
                <span>Confidential</span>
              </div>
            )}
          </div>

          {/* Content */}
          <div className="p-6">
            <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
              {project.title}
            </h3>
            <p className="text-muted-foreground mb-4 line-clamp-2">
              {project.description}
            </p>

            {/* Tech Stack */}
            <div className="flex flex-wrap gap-2 mb-4">
              {project.techStack.slice(0, 3).map((tech) => (
                <span
                  key={tech}
                  className="text-xs px-2 py-1 bg-accent rounded-md text-muted-foreground"
                >
                  {tech}
                </span>
              ))}
              {project.techStack.length > 3 && (
                <span className="text-xs px-2 py-1 bg-accent rounded-md text-muted-foreground">
                  +{project.techStack.length - 3}
                </span>
              )}
            </div>

            {/* Links */}
            <div className="flex items-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  <Github className="h-4 w-4" />
                  <span>Code</span>
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  <ExternalLink className="h-4 w-4" />
                  <span>Live</span>
                </a>
              )}
            </div>
          </div>

          {/* Hover effect */}
          <motion.div
            className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 pointer-events-none"
            initial={false}
          />
        </div>
      </Link>
    </motion.div>
  );
}
