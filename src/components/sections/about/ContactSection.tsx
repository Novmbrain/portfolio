"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Github, Linkedin, Twitter, Mail } from "lucide-react";
import { MagneticButton } from "@/components/effects";

const socialLinks = [
  {
    href: "https://github.com/yourusername",
    icon: Github,
    label: "GitHub",
    color: "hover:text-white hover:bg-[#333]",
  },
  {
    href: "https://linkedin.com/in/yourusername",
    icon: Linkedin,
    label: "LinkedIn",
    color: "hover:text-white hover:bg-[#0077B5]",
  },
  {
    href: "https://twitter.com/yourusername",
    icon: Twitter,
    label: "Twitter",
    color: "hover:text-white hover:bg-[#1DA1F2]",
  },
  {
    href: "mailto:your@email.com",
    icon: Mail,
    label: "Email",
    color: "hover:text-white hover:bg-primary",
  },
];

export function ContactSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  return (
    <div ref={containerRef} className="text-center">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
        className="text-2xl font-semibold text-foreground mb-4"
      >
        Let&apos;s Connect
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="text-muted-foreground mb-8 max-w-md mx-auto"
      >
        I&apos;m always open to discussing new opportunities, interesting projects,
        or just having a chat about technology.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="flex items-center justify-center gap-4"
      >
        {socialLinks.map((link) => (
          <MagneticButton
            key={link.label}
            as="a"
            href={link.href}
            className={`p-4 bg-muted rounded-full text-muted-foreground transition-all ${link.color}`}
            strength={0.4}
          >
            <link.icon className="w-6 h-6" />
          </MagneticButton>
        ))}
      </motion.div>
    </div>
  );
}
