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
                Hi! I&apos;m <span className="text-foreground font-medium">Wenjie FU</span>, a
                Software Engineer at <span className="text-primary font-medium">Murex</span> in Paris,
                building enterprise-grade financial software for the MX.3 platform.
              </p>

              <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                My journey includes impactful experiences at <span className="text-foreground font-medium">Amazon</span> where
                I built language detection features that improved search performance by 15% in MENA markets,
                and at <span className="text-foreground font-medium">MathWorks</span> developing automated testing frameworks.
              </p>

              <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                I hold a Master&apos;s degree in Computer Science from <span className="text-foreground font-medium">IMT Atlantique</span> (France)
                and a Bachelor&apos;s from <span className="text-foreground font-medium">Xidian University</span> (China).
                I&apos;m fluent in English, French (DELF B2), and Chinese.
              </p>

              <p className="text-lg text-muted-foreground leading-relaxed">
                I&apos;m passionate about clean code, test-driven development, and building
                systems that scale. Always eager to learn and take on new challenges.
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
