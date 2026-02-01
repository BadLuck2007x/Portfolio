import { useEffect } from "react";
import Navbar from "./NavBar";
import HeroSection from "./HeroSection";
import ExperienceSection from "./ExperianceSection";
import ProjectsSection from "./ProjectSection";
import ContactSection from "./ContactSection";

export default function MainActivity() {
  useEffect(() => {
    // Intersection Observer for fade-in animations
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(
              "opacity-100",
              "translate-y-0",
              "translate-x-0",
            );
            entry.target.classList.remove(
              "opacity-0",
              "translate-y-10",
              "translate-x-10",
            );
          }
        });
      },
      { threshold: 0.1 },
    );

    document
      .querySelectorAll(".transition-all")
      .forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <>
      <div className="">
        <Navbar />
        <main>
          <HeroSection />
          <ExperienceSection />
          <ProjectsSection />
          <ContactSection />
        </main>
      </div>
    </>
  );
}
