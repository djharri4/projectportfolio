"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Download, ArrowLeft, FileText, ExternalLink, Check, Sparkles } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function ResumePage() {
  const [isLoading, setIsLoading] = useState(true);
  const [downloaded, setDownloaded] = useState(false);
  const [hovered, setHovered] = useState(false);

  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = "/Devonte_Resume_pe.pdf";
    link.download = "Devonte_Harris_Resume.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 2500);
  };

  const handleOpenInNewTab = () => {
    window.open("/Devonte_Resume_pe.pdf", "_blank");
  };

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 600);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen pt-20 pb-12 relative">
      {/* Animated background */}
      <div className="fixed inset-0 bg-gradient-to-br from-primary/[0.03] via-transparent to-purple-500/[0.03] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Minimal Header */}
        <motion.div
          className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6 sm:mb-8"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <motion.div whileHover={{ x: -3 }} whileTap={{ scale: 0.95 }}>
            <Button asChild variant="ghost" size="sm">
              <Link href="/" className="flex items-center gap-2">
                <ArrowLeft className="h-4 w-4" />
                <span className="hidden xs:inline">Back</span>
              </Link>
            </Button>
          </motion.div>

          <AnimatePresence mode="wait">
            {downloaded ? (
              <motion.div
                key="check"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                className="flex items-center gap-2 px-3 sm:px-4 py-2 rounded-full bg-green-500/10 border border-green-500/30"
              >
                <Check className="h-4 w-4 text-green-500" />
                <span className="text-xs sm:text-sm font-medium text-green-500">Downloaded!</span>
              </motion.div>
            ) : (
              <motion.div
                key="actions"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex gap-2"
              >
                <Button onClick={handleDownload} size="sm" className="gap-2 text-xs sm:text-sm">
                  <Download className="h-4 w-4" />
                  <span className="hidden sm:inline">Download</span>
                </Button>
                <Button onClick={handleOpenInNewTab} variant="outline" size="sm" className="p-2">
                  <ExternalLink className="h-4 w-4" />
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Title Section */}
        <motion.div
          className="text-center mb-6 sm:mb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div className="inline-flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-3">
            <Sparkles className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold">My Resume</h1>
            <Sparkles className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
          </div>
          <p className="text-muted-foreground text-base sm:text-lg">DeVonte Harris · Software Engineer</p>
        </motion.div>

        {/* PDF Viewer */}
        <motion.div
          className="relative group"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          <div className="absolute -inset-0.5 bg-gradient-to-r from-primary/20 via-purple-500/20 to-primary/20 rounded-2xl sm:rounded-3xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          
          <div className="relative bg-card rounded-2xl sm:rounded-3xl border-2 border-border shadow-2xl overflow-hidden">
            {/* PDF Container */}
            <div 
              className="relative bg-gray-100 dark:bg-gray-950 transition-all duration-300"
              style={{ 
                height: "calc(100vh - 280px)",
                minHeight: "600px",
                maxHeight: "1200px"
              }}
            >
              <AnimatePresence>
                {isLoading && (
                  <motion.div
                    className="absolute inset-0 flex items-center justify-center bg-background/95 backdrop-blur-sm z-10"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="text-center space-y-6">
                      <motion.div
                        className="w-16 h-16 mx-auto relative"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                      >
                        <div className="absolute inset-0 border-4 border-primary/10 rounded-full" />
                        <div className="absolute inset-0 border-4 border-primary border-t-transparent rounded-full" />
                        <FileText className="absolute inset-0 m-auto h-6 w-6 text-primary" />
                      </motion.div>
                      <div>
                        <p className="font-medium mb-1">Loading Resume</p>
                        <p className="text-sm text-muted-foreground">Please wait...</p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <iframe
                src="/Devonte_Resume_pe.pdf#toolbar=1&navpanes=0&view=FitH"
                className="w-full h-full border-0"
                title="DeVonte Harris Resume"
                onLoad={() => setIsLoading(false)}
              />
            </div>
          </div>

          {/* Floating Download Button - appears on hover (desktop only) */}
          <AnimatePresence>
            {hovered && (
              <motion.div
                className="hidden lg:block absolute bottom-6 right-6 z-20"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0, opacity: 0 }}
              >
                <Button
                  onClick={handleDownload}
                  size="lg"
                  className="rounded-full shadow-2xl h-14 w-14 p-0 gap-0"
                >
                  <Download className="h-5 w-5" />
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Bottom Actions */}
        <motion.div
          className="mt-6 sm:mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <Button
            onClick={handleDownload}
            variant="outline"
            size="sm"
            className="gap-2 group text-xs sm:text-sm"
          >
            <Download className="h-4 w-4 group-hover:translate-y-0.5 transition-transform" />
            <span className="hidden xs:inline">Download PDF</span>
            <span className="xs:hidden">Download</span>
          </Button>
          <Button
            onClick={handleOpenInNewTab}
            variant="outline"
            size="sm"
            className="gap-2 group text-xs sm:text-sm"
          >
            <ExternalLink className="h-4 w-4 group-hover:scale-110 transition-transform" />
            <span className="hidden xs:inline">Open in New Tab</span>
            <span className="xs:hidden">Open</span>
          </Button>
        </motion.div>
      </div>
    </div>
  );
}
