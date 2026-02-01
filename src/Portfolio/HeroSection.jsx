import { SectionWrapper } from "../UI/Components/Wrappers";
import { scrollToSection } from "./Logics";
import { useState, useEffect } from "react";
import { CONFIG } from "../Settings/Configure";
import {
  Code,
  Mail,
  Star,
  Download,
  MapPin,
  ChevronDown,
  Sparkles,
} from "lucide-react";

const HeroSection = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const id = requestIdleCallback(() => setVisible(true));
    return () => cancelIdleCallback(id);
  }, []);

  return (
    <SectionWrapper id="home" className="min-h-screen flex items-center pt-20">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div
          className={`transition-all duration-1000 ease-out ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <div
            className={
              "flex items-center space-x-2 mb-4 " +
              (visible ? "animate-pulse" : "")
            }
            style={{ color: "var(--color-primary)" }}
          >
            <Sparkles className="w-5 h-5 animate-bounce" />
            <span className="font-medium">Welcome to my portfolio</span>
          </div>

          <h1
            id="Home"
            className="text-5xl lg:text-7xl font-bold mb-6 leading-tight"
            style={{ color: "var(--color-text)" }}
          >
            Hi, I'm <br />
            <span
              className="animate-gradient"
              style={{
                animation: "gradient 3s ease infinite",
                background:
                  "linear-gradient(90deg, var(--color-primary), var(--color-secondary))",
                backgroundSize: "200% 200%",
                WebkitBackgroundClip: "text",
                color: "transparent",
              }}
            >
              {`${CONFIG.personal.name} ${CONFIG.personal.surname}`}
            </span>
          </h1>

          <h2
            className={"text-2xl lg:text-3xl mb-6  muted animate-pulse"}
            style={{ color: "var(--color-muted)" }}
          >
            {CONFIG.personal.title}
          </h2>

          <p className="text-lg mb-8 leading-relaxed muted">
            {CONFIG.personal.bio}
          </p>

          <div className="flex flex-wrap gap-4 mb-8">
            <div className="flex items-center transition-all duration-300 hover:scale-105 muted">
              <MapPin className="w-4 h-4 mr-2 animate-pulse" />
              {CONFIG.personal.location}
            </div>
          </div>

          <div className="flex flex-wrap gap-4">
            <a
              href="#Contact"
              onClick={(e) => scrollToSection(e, "Contact")}
              className="px-8 py-3 rounded-full btn-accent hover:shadow-2xl hover:shadow-purple-500/40 font-medium  transition-all duration-500 transform hover:scale-110 hover:-translate-y-1 flex items-center group"
            >
              <Mail className="w-5 h-5 mr-2  transition-transform duration-300 group-hover:scale-125" />
              Contact Me
            </a>
            <a
              href={CONFIG.personal.resume}
              className="px-8 py-3 border rounded-full font-medium transition-all duration-500 transform hover:scale-105 flex items-center group surface"
              style={{
                borderColor: "var(--color-border)",
                color: "var(--color-text)",
              }}
            >
              <Download className="w-5 h-5 mr-2 transition-transform duration-300 group-hover:scale-110 group-hover:-translate-y-1" />
              Download CV
            </a>
          </div>
        </div>

        <div
          className={`transition-all duration-1000 ease-out delay-300 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <div className="relative group">
            <div className="w-80 h-80 lg:w-96 lg:h-96 mx-auto">
              <div
                className={`w-full h-full  rounded-full p-2 shadow-2xl transition-all duration-500 group-hover:scale-105 bg-accent  ${visible ? "animate-pulse" : ""}`}
              >
                <img
                  src={CONFIG.personal.avatar}
                  alt={CONFIG.personal.name}
                  width="304"
                  height="304"
                  loading="eager"
                  decoding="async"
                  fetchPriority="high"
                  className="w-full h-full object-cover rounded-full"
                  style={{ border: "4px solid var(--color-background)" }}
                />
              </div>
            </div>

            {/* Floating elements with enhanced animations */}
            <div
              className="absolute -top-4 -right-4 w-20 h-20 rounded-full flex items-center justify-center backdrop-blur-sm animate-bounce transition-all duration-500 group-hover:rotate-180"
              style={{
                backgroundColor: "var(--color-secondary)",
                opacity: 0.12,
              }}
            >
              <Star className="w-8 h-8 transition-transform duration-300 group-hover:scale-125 muted" />
            </div>
            <div
              className="absolute -bottom-4 -left-4 w-16 h-16 rounded-full flex items-center justify-center backdrop-blur-sm animate-bounce transition-all duration-500 delay-200 group-hover:-translate-y-2"
              style={{ backgroundColor: "var(--color-primary)", opacity: 0.08 }}
            >
              <Code className="w-6 h-6 transition-transform duration-300 group-hover:scale-110 muted" />
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce hover:scale-125 transition-transform duration-300">
        <ChevronDown
          className="w-6 h-6"
          style={{ color: "var(--color-muted)" }}
        />
      </div>
    </SectionWrapper>
  );
};

export default HeroSection;
