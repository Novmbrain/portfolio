import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SkillsSection } from "@/components/sections/about/SkillsSection";
import { ExperienceTimeline } from "@/components/sections/about/ExperienceTimeline";
import { ContactSection } from "@/components/sections/about/ContactSection";

export const metadata: Metadata = {
  title: "About",
  description: "Learn more about my background, skills, and experience.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen py-24">
      <Container>
        {/* Page header */}
        <div className="mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            About Me
          </h1>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Avatar placeholder */}
            <div className="lg:col-span-1">
              <div className="aspect-square bg-card border border-border rounded-2xl overflow-hidden">
                <div className="w-full h-full bg-gradient-to-br from-primary/20 to-transparent flex items-center justify-center">
                  <span className="text-8xl">👨‍💻</span>
                </div>
              </div>
            </div>

            {/* Bio */}
            <div className="lg:col-span-2 flex flex-col justify-center">
              <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                Hi! I&apos;m a <span className="text-foreground font-medium">Backend Engineer</span> with
                a passion for building scalable systems and high-performance APIs.
                After years of crafting robust server-side solutions, I&apos;m now expanding
                my expertise into <span className="text-primary font-medium">Full Stack Development</span>.
              </p>

              <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                I believe that the best products are built when you understand both
                ends of the stack. My backend experience gives me unique insights into
                building frontends that work seamlessly with APIs and databases.
              </p>

              <p className="text-lg text-muted-foreground leading-relaxed">
                When I&apos;m not coding, you can find me exploring new technologies,
                contributing to open source projects, or writing about my learning journey.
              </p>
            </div>
          </div>
        </div>

        {/* Skills */}
        <div className="mb-20">
          <SkillsSection />
        </div>

        {/* Experience */}
        <div className="mb-20">
          <ExperienceTimeline />
        </div>

        {/* Contact */}
        <div className="py-12 border-t border-border">
          <ContactSection />
        </div>
      </Container>
    </div>
  );
}
