import { ButtonComponent, IconButton } from "../UI/Components/Buttons";
import { useNavigate } from "react-router-dom";
import { CONFIG } from "../Settings/Configure";
import { SectionWrapper } from "../UI/Components/Wrappers";
import { SectionTitle } from "../UI/Components/Titles";
import AppRoutes from "../Navigations/AppRoutes";
import { GlowCard } from "../UI/Components/Cards";
import { Star, ExternalLink } from "lucide-react";
import { SiGithub } from "react-icons/si";

const ProjectsSection = () => {
  const navigate = useNavigate();
  return (
    <SectionWrapper id="projects">
      <SectionTitle
        title="Featured Projects"
        subtitle="Some of my recent work"
        centered
        id="Projects"
      />

      <div className="space-y-12">
        {CONFIG.projects.map((project, index) => (
          <GlowCard
            key={index}
            className="hoverable transition-all  duration-500 hover:shadow-2xl hover:shadow-purple-500/40 hover:scale-110"
          >
            <div
              className={`flex flex-col lg:flex-row gap-8 items-center ${
                index % 2 === 1 ? "lg:flex-row-reverse" : ""
              }`}
            >
              <div className="lg:w-1/2 w-full group">
                <div className="relative overflow-hidden rounded-2xl">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-64 lg:h-80 object-cover rounded-xl transition-all duration-700 group-hover:scale-110 group-hover:rotate-1"
                  />
                  <div
                    className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-end justify-center p-6"
                    style={{
                      background:
                        "linear-gradient(to top, rgba(0,0,0,0.75), rgba(0,0,0,0))",
                    }}
                  >
                    <div className="flex space-x-4">
                      <a
                        href={project.liveUrl}
                        className="px-4 py-2 rounded-lg hover:shadow-2xl hover:shadow-purple-500/40 font-medium transition-all duration-300 transform hover:scale-110 hover:-translate-y-1 flex items-center group btn-accent"
                      >
                        <ExternalLink className="w-4 h-4 mr-2  transition-transform duration-300 group-hover:scale-125" />
                        Live Demo
                      </a>

                      <IconButton
                        text="Code"
                        onClick={() => {
                          window.open(project.githubUrl, "_blank");
                        }}
                        Icon={SiGithub}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:w-1/2 w-full">
                {project.featured && (
                  <span
                    className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium mb-4 transition-all duration-300"
                    style={{
                      background:
                        "linear-gradient(90deg, rgba(139,92,246,0.12), rgba(244,114,182,0.12))",
                      color: "var(--color-primary)",
                    }}
                  >
                    <Star
                      className="w-4 h-4 mr-1 animate-spin"
                      style={{ color: "var(--color-primary)" }}
                    />
                    Featured Project
                  </span>
                )}
                <h3
                  className="text-2xl lg:text-3xl font-bold mb-4 transition-colors duration-300"
                  style={{ color: "var(--color-text)" }}
                >
                  {project.title}
                </h3>
                <p
                  className="text-lg leading-relaxed mb-6"
                  style={{ color: "var(--color-muted)" }}
                >
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-full text-sm transition-all duration-300 hover:scale-110 hover:-translate-y-1"
                      style={{
                        background: "var(--color-surface)",
                        color: "var(--color-muted)",
                        border: "1px solid var(--color-border)",
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </GlowCard>
        ))}
      </div>
      <div className="flex justify-center mt-12">
        <ButtonComponent
          text="View More"
          onClick={() => {
            navigate(AppRoutes.STORE.MainStore);
          }}
        />
      </div>
    </SectionWrapper>
  );
};

export default ProjectsSection;
