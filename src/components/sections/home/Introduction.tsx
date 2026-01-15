"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Container } from "@/components/ui/Container";
import { TextReveal } from "@/components/effects";
import { skillCategories } from "@/data/skills";

export function Introduction() {
  const containerRef = useRef<HTMLElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  return (
    <section id="about" ref={containerRef} className="py-24 md:py-32">
      <Container>
        <div className="max-w-4xl mx-auto">
          {/* Main text */}
          <TextReveal className="text-2xl sm:text-3xl md:text-4xl font-medium leading-relaxed text-foreground mb-16">
            Software Engineer with a passion for building enterprise-grade systems. From workflow orchestration at Murex to search optimization at Amazon, I deliver scalable solutions that drive real business impact.
          </TextReveal>

          {/* Tech Stack */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-8">
              Tech Stack
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {skillCategories.map((category, categoryIndex) => (
                <motion.div
                  key={category.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.4 + categoryIndex * 0.1 }}
                >
                  <h4 className="text-lg font-semibold text-foreground mb-4">
                    {category.title}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, skillIndex) => (
                      <motion.span
                        key={skill.name}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={isInView ? { opacity: 1, scale: 1 } : {}}
                        transition={{
                          duration: 0.3,
                          delay: 0.5 + categoryIndex * 0.1 + skillIndex * 0.05,
                        }}
                        whileHover={{ scale: 1.05, y: -2 }}
                        className="px-3 py-1.5 text-sm bg-muted rounded-md text-foreground hover:bg-primary/10 hover:text-primary transition-colors cursor-default"
                      >
                        {skill.name}
                      </motion.span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
