"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Quote } from "lucide-react";
import { Container } from "@/components/ui/Container";

interface Testimonial {
  id: string;
  content: string;
  author: string;
  role: string;
  company: string;
  relationship: string;
}

const testimonials: Testimonial[] = [
  {
    id: "1",
    content: "Wenjie is a strong engineer who did a 6 month internship in my team at Amazon. He demonstrated strong technical skills, ability to handle ambiguity and to deliver in the face of obstacles. He frequently sought feedback and acted on it. Thanks Wenjie, for the great work you did while working with us.",
    author: "David Saile",
    role: "Software Development Manager - Search",
    company: "Amazon",
    relationship: "Managed Wenjie directly",
  },
];

export function Testimonials() {
  const containerRef = useRef<HTMLElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  return (
    <section ref={containerRef} className="py-24 md:py-32 bg-card/30">
      <Container>
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            Recommendations
          </h2>
          <p className="mt-2 text-muted-foreground">
            What colleagues say about working with me
          </p>
        </motion.div>

        {/* Testimonials */}
        <div className="max-w-3xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative"
            >
              <div className="bg-card border border-border rounded-xl p-8 md:p-10">
                {/* Quote icon */}
                <Quote className="w-10 h-10 text-primary/20 mb-6" />

                {/* Content */}
                <blockquote className="text-lg md:text-xl text-foreground leading-relaxed mb-8">
                  &ldquo;{testimonial.content}&rdquo;
                </blockquote>

                {/* Author */}
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="text-primary font-semibold text-lg">
                      {testimonial.author.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">{testimonial.author}</p>
                    <p className="text-sm text-muted-foreground">
                      {testimonial.role} at {testimonial.company}
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {testimonial.relationship}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
