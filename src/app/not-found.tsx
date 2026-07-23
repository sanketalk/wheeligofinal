"use client";

import Link from "next/link";
import { motion } from "motion/react";

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center px-4 text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-md"
      >
        <h1 className="text-9xl font-heading font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent mb-4">
          404
        </h1>
        <h2 className="text-3xl font-heading font-semibold text-foreground mb-4">
          Page Not Found
        </h2>
        <p className="text-muted-foreground mb-8">
          The route you are looking for seems to have hit a dead end. Let's get you back on the main road.
        </p>
        <Link 
          href="/" 
          className="inline-flex items-center justify-center h-12 px-8 rounded-full bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors btn-glow"
        >
          Return Home
        </Link>
      </motion.div>
    </div>
  );
}
