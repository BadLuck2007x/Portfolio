import { GlowCard } from "../UI/Components/Cards";
import { SectionTitle } from "../UI/Components/Titles";
import { SectionWrapper } from "../UI/Components/Wrappers";
import { CONFIG } from "../Settings/Configure";
import { Star, MapPin, Calendar } from "lucide-react";

const ExperienceSection = () => (
  <SectionWrapper id="experience">
    <SectionTitle
      title="Work Experience"
      subtitle="My professional journey"
      centered
      id="Skills"
    />

    <div className="max-w-4xl mx-auto">
      {CONFIG.experience.map((exp, index) => (
        <GlowCard
          key={index}
          className="mb-8 hoverable transition-all duration-500 hover:rotate-1"
          style={{ animationDelay: `${index * 200}ms` }}
        >
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between">
            <div className="flex-1">
              <div className="flex items-start space-x-4 mb-4 group">
                <div
                  className="p-3 rounded-lg transition-all duration-500 group-hover:scale-110 group-hover:rotate-12 surface"
                  style={{ backgroundColor: "rgba(139,92,246,0.12)" }}
                >
                  <exp.icon
                    className="w-6 h-6 transition-all duration-500 group-hover:scale-125"
                    style={{ color: "var(--color-primary)" }}
                  />
                </div>
                <div>
                  <h3
                    className="text-xl font-bold transition-colors duration-300"
                    style={{ color: "var(--color-text)" }}
                  >
                    {exp.position}
                  </h3>
                  <p
                    className="text-lg transition-colors duration-300"
                    style={{ color: "var(--color-primary)" }}
                  >
                    {exp.company}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center text-gray-400 text-sm mb-4">
                <div className="flex items-center mr-6 transition-all duration-300 hover:text-purple-400 hover:scale-105">
                  <Calendar className="w-4 h-4 mr-2" />
                  {exp.period}
                </div>
                <div className="flex items-center transition-all duration-300 hover:text-purple-400 hover:scale-105">
                  <MapPin className="w-4 h-4 mr-2" />
                  {exp.location}
                </div>
              </div>

              <ul
                className="space-y-2 mb-4"
                style={{ color: "var(--color-muted)" }}
              >
                {exp.achievements.map((achievement, i) => (
                  <li
                    key={i}
                    className="flex items-start transition-all duration-300 hover:text-purple-400 hover:translate-x-2"
                  >
                    <Star
                      className="w-4 h-4 mr-2 mt-1 flex-shrink-0 transition-transform duration-300 hover:scale-125 hover:rotate-180"
                      style={{ color: "var(--color-primary)" }}
                    />
                    {achievement}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2">
                {exp.technologies.map((tech) => (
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
  </SectionWrapper>
);

export default ExperienceSection;
