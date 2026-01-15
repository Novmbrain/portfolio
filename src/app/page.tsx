import { Hero } from "@/components/sections/home/Hero";
import { Introduction } from "@/components/sections/home/Introduction";
import { FeaturedProjects } from "@/components/sections/home/FeaturedProjects";
import { Experience } from "@/components/sections/home/Experience";
import { Testimonials } from "@/components/sections/home/Testimonials";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Introduction />
      <Experience />
      <FeaturedProjects />
      <Testimonials />
    </>
  );
}
