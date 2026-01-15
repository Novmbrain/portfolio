import { Hero } from "@/components/sections/home/Hero";
import { Introduction } from "@/components/sections/home/Introduction";
import { FeaturedProjects } from "@/components/sections/home/FeaturedProjects";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Introduction />
      <FeaturedProjects />
    </>
  );
}
