import { scrollToSection } from "./Logics";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { CONFIG } from "../Settings/Configure";
import { useTheme } from "../UI/Theme/ThemeContext";
import AppRoutes from "../Navigations/AppRoutes";
import { Aperture, Sun, Moon, BookDown, Images } from "lucide-react";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const { themeName, toggleTheme } = useTheme();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? "py-4 backdrop-blur-md shadow-2xl" : "py-6"}`}
      style={{
        backgroundColor: scrolled ? "var(--color-surface)" : "transparent",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        <div className="flex items-center space-x-2 group cursor-pointer">
          <Aperture
            className="w-8 h-8 transition-all duration-500 group-hover:rotate-180 group-hover:scale-110"
            style={{ color: "var(--color-primary)" }}
          />
          <span
            className="text-xl font-bold transition-all duration-300"
            style={{
              background:
                "linear-gradient(90deg, var(--color-primary), var(--color-secondary))",
              WebkitBackgroundClip: "text",
              color: "transparent",
            }}
          >
            {CONFIG.personal.name}
          </span>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex space-x-8 text-sm font-medium">
          {CONFIG.navItems.map((item, index) => (
            <a
              key={item}
              href={`#${item}`}
              onClick={(e) => scrollToSection(e, item)}
              className="transition-all duration-300 relative group"
              style={{
                transitionDelay: `${index * 100}ms`,
                color: "var(--color-muted)",
              }}
            >
              {item}
              <span
                className="absolute -bottom-1 left-0 w-0 h-0.5 transition-all duration-300 group-hover:w-full"
                style={{
                  background:
                    "linear-gradient(90deg, var(--color-primary), var(--color-secondary))",
                }}
              ></span>
            </a>
          ))}
        </div>

        <div className="flex items-center space-x-4">
          <button
            onClick={toggleTheme}
            title={`Switch to ${themeName === "light" ? "dark" : "light"} mode`}
            className="p-2 rounded-xl"
            style={{
              background: "var(--color-surface)",
              border: "1px solid var(--color-border)",
            }}
          >
            {themeName === "light" ? (
              <Moon
                className="w-5 h-5"
                style={{ color: "var(--color-primary)" }}
              />
            ) : (
              <Sun
                className="w-5 h-5"
                style={{ color: "var(--color-secondary)" }}
              />
            )}
          </button>
          <button
            onClick={() => {
              navigate(AppRoutes.STORE.MainStore);
            }}
            className="px-6 py-2 flex  gap-1 rounded-full btn-accent hover:shadow-2xl hover:shadow-purple-500/40 font-medium transition-all duration-500 transform hover:scale-110 hover:-translate-y-1"
          >
            <BookDown />
            View Store
          </button>
          {CONFIG.bolg.url && (
            <button
              onClick={() => {
                window.location.href = CONFIG.bolg.url;
              }}
              className="px-6 py-2 flex gap-2 rounded-full animate-pulse  hover:shadow-2xl font-medium transition-all duration-500 transform hover:scale-110 hover:-translate-y-1"
            >
              <Images />
              Bloging Page
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
