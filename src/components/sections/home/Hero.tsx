"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { MagneticButton, ParticleField, MouseGlow } from "@/components/effects";

export function Hero() {
  return (
    <MouseGlow className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Particle Background */}
      <ParticleField />

      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-transparent to-background pointer-events-none" />

      <Container className="relative z-10">
        <div className="flex flex-col items-center text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-6"
          >
            <span className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-sm text-primary">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse mr-2" />
              Open to opportunities
            </span>
          </motion.div>

          {/* Main heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6"
          >
            <span className="block text-foreground">Wenjie FU</span>
            <span className="block mt-2">
              <span className="text-primary">Software Engineer</span>
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg sm:text-xl text-muted-foreground max-w-2xl mb-10"
          >
            Software Engineer at Murex, Paris. Building enterprise-grade financial systems.
            <br className="hidden sm:block" />
            Ex-Amazon, MathWorks. Master from IMT Atlantique.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center gap-4"
          >
            <MagneticButton
              as="a"
              href="/projects"
              className="bg-primary text-primary-foreground hover:bg-primary/90"
            >
              View My Work
            </MagneticButton>

            <MagneticButton
              as="a"
              href="https://github.com/Novmbrain"
              className="bg-muted text-foreground hover:bg-muted/80"
            >
              <Github className="w-4 h-4 mr-2" />
              GitHub
            </MagneticButton>

            <MagneticButton
              as="a"
              href="https://www.linkedin.com/in/wenjie-fu/"
              className="border border-border hover:bg-muted"
            >
              <Linkedin className="w-4 h-4 mr-2" />
              LinkedIn
            </MagneticButton>

            <MagneticButton
              as="a"
              href="mailto:fuwenjiexidian@gmail.com"
              className="border border-border hover:bg-muted"
            >
              <Mail className="w-4 h-4 mr-2" />
              Contact
            </MagneticButton>
          </motion.div>
        </div>
      </Container>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <Link
          href="#about"
          className="flex flex-col items-center text-muted-foreground hover:text-foreground transition-colors"
        >
          <span className="text-sm mb-2">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <ArrowDown className="w-5 h-5" />
          </motion.div>
        </Link>
      </motion.div>
    </MouseGlow>
  );
}
