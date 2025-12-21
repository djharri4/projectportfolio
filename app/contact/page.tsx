"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Check, Copy, Linkedin, Github, MapPin, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function ContactPage() {
  const [copied, setCopied] = useState(false);

  const email = "devonte.javan.harris@gmail.com";

  const copyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const socialLinks = [
    {
      name: "LinkedIn",
      icon: Linkedin,
      href: "https://linkedin.com/in/devontejharris",
      color: "hover:text-[#0077b5]",
      bgGradient: "from-[#0077b5]/10 to-[#0077b5]/5",
    },
    {
      name: "GitHub",
      icon: Github,
      href: "https://github.com/djharri4",
      color: "hover:text-foreground",
      bgGradient: "from-foreground/10 to-foreground/5",
    },
  ];

  return (
    <div className="min-h-screen pt-24 px-4 sm:px-6 lg:px-8 pb-20 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-purple-500/5 pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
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
            Get In Touch
          </motion.h1>
          <motion.p
            className="text-lg sm:text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto px-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            Feel free to reach out through email or connect on social media.
          </motion.p>
        </motion.div>

        {/* Contact Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* Email Card */}
          <motion.div
            className="group relative"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            whileHover={{ y: -5 }}
          >
            <div className="relative p-6 sm:p-8 rounded-2xl border border-border bg-card/50 backdrop-blur-sm overflow-hidden">
              {/* Animated background gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative z-10">
                <motion.div
                  className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4 sm:mb-6 group-hover:bg-primary/20 transition-colors"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <Mail className="h-6 w-6 sm:h-7 sm:w-7 text-primary" />
                </motion.div>
                
                <h3 className="text-xl sm:text-2xl font-bold mb-2">Email</h3>
                <p className="text-sm sm:text-base text-muted-foreground mb-4 sm:mb-6">
                  Send me an email directly
                </p>
                
                <div className="space-y-4">
                  <a
                    href={`mailto:${email}`}
                    className="block p-4 rounded-lg bg-accent/50 hover:bg-accent transition-colors group/email"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-sm break-all">{email}</span>
                      <ExternalLink className="h-4 w-4 text-muted-foreground group-hover/email:text-primary transition-colors flex-shrink-0 ml-2" />
                    </div>
                  </a>
                  
                  <Button
                    variant="outline"
                    onClick={copyEmail}
                    className={cn(
                      "w-full group/btn",
                      copied && "bg-primary text-primary-foreground border-primary"
                    )}
                  >
                    {copied ? (
                      <>
                        <Check className="mr-2 h-4 w-4" />
                        Copied to Clipboard!
                      </>
                    ) : (
                      <>
                        <Copy className="mr-2 h-4 w-4 transition-transform group-hover/btn:scale-110" />
                        Copy Email
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Location Card */}
          <motion.div
            className="group relative"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            whileHover={{ y: -5 }}
          >
            <div className="relative p-6 sm:p-8 rounded-2xl border border-border bg-card/50 backdrop-blur-sm overflow-hidden h-full">
              {/* Animated background gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-transparent to-cyan-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative z-10">
                <motion.div
                  className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-blue-500/10 flex items-center justify-center mb-4 sm:mb-6 group-hover:bg-blue-500/20 transition-colors"
                  whileHover={{ scale: 1.1, rotate: -5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <MapPin className="h-6 w-6 sm:h-7 sm:w-7 text-blue-500" />
                </motion.div>
                
                <h3 className="text-xl sm:text-2xl font-bold mb-2">Location</h3>
                <p className="text-sm sm:text-base text-muted-foreground mb-4 sm:mb-6">
                  Currently based in
                </p>
                
                <div className="p-4 rounded-lg bg-accent/50">
                  <p className="text-lg font-semibold">Rock Hill, SC</p>
                  <p className="text-sm text-muted-foreground mt-1">United States</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Social Links */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          <h3 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6 text-center">Connect on Social Media</h3>
          <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
            {socialLinks.map((social, index) => (
              <motion.a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 + index * 0.1, duration: 0.5 }}
                whileHover={{ scale: 1.1, y: -5 }}
                whileTap={{ scale: 0.95 }}
              >
                <div className={cn(
                  "relative p-6 rounded-2xl border border-border bg-card/50 backdrop-blur-sm overflow-hidden",
                  "bg-gradient-to-br",
                  social.bgGradient,
                  "group-hover:border-primary/50 transition-all duration-300"
                )}>
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  <div className="relative z-10 flex flex-col items-center gap-3">
                    <motion.div
                      className={cn(
                        "w-12 h-12 rounded-xl bg-accent/50 flex items-center justify-center",
                        "group-hover:bg-accent transition-colors"
                      )}
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      <social.icon className={cn("h-6 w-6 transition-colors", social.color)} />
                    </motion.div>
                    <span className="text-sm font-medium">{social.name}</span>
                    <ExternalLink className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* Fun interactive element */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.6 }}
        >
          <p className="text-muted-foreground text-sm">
            Open to opportunities and collaborations
          </p>
        </motion.div>
      </div>
    </div>
  );
}