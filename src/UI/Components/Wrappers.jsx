import { CONFIG } from "../../Settings/Configure";
import { useTheme } from "../Theme/ThemeContext";
import { useState, useEffect } from "react";
import DotCursor from "./Cursor";
function SectionWrapper({ children, className = "" }) {
  return (
    <section className={`py-20 lg:py-28 ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">{children}</div>
    </section>
  );
}

function PageWrapper({ children }) {
  const { themeName } = useTheme();
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="cursor-none relative min-h-screen bg-theme text-theme selection:bg-purple-500 selection:text-white overflow-x-hidden transition-colors duration-1000">
      <DotCursor mousePos={mousePos} />

      {/* 2. Base Ambient Layers */}
      <div className="fixed inset-0 pointer-events-none opacity-40">
        <div
          className="absolute top-[-20%] left-[-10%] w-[70%] h-[70%] blur-[160px] rounded-full transition-all duration-1000"
          style={{ backgroundColor: "var(--color-primary)", opacity: 0.12 }}
        />
        <div
          className="absolute bottom-[-20%] right-[-10%] w-[70%] h-[70%] blur-[160px] rounded-full transition-all duration-1000"
          style={{ backgroundColor: "var(--color-secondary)", opacity: 0.12 }}
        />
      </div>

      {/* 3. High-Precision Grid (Smaller boxes: 40px) */}
      <div
        className="fixed inset-0 pointer-events-none z-10 transition-all duration-1000"
        style={{
          backgroundImage: `
            linear-gradient(var(--color-border) 1px, transparent 1px), 
            linear-gradient(90deg, var(--color-border) 1px, transparent 1px)
          `,
          backgroundSize: "40px 40px",
          opacity: themeName === "dark" ? 0.35 : 0.65,
          maskImage:
            "radial-gradient(circle at center, black 40%, transparent 98%)",
          WebkitMaskImage:
            "radial-gradient(circle at center, black 40%, transparent 98%)",
        }}
      />

      {/* 4. Deep Animated Blobs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div
          className="absolute top-[20%] right-[10%] w-[45rem] h-[45rem] rounded-full filter blur-[120px] opacity-[0.06] animate-float-slow transition-colors duration-1000"
          style={{ backgroundColor: "var(--color-primary)" }}
        />
        <div
          className="absolute bottom-[20%] left-[5%] w-[40rem] h-[40rem] rounded-full filter blur-[120px] opacity-[0.06] animate-float-reverse transition-colors duration-1000"
          style={{ backgroundColor: "var(--color-secondary)" }}
        />
      </div>

      {/* 5. Main Content Layer */}
      <main className="relative  z-40 min-h-screen flex flex-col">
        {/* Background Glow Effects */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none opacity-50">
          <div
            className="absolute -top-40 -right-32 w-96 h-96 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse"
            style={{ background: "var(--color-primary)" }}
          ></div>
          <div
            className="absolute -bottom-40 -left-32 w-96 h-96 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse"
            style={{
              background: "var(--color-secondary)",
              animationDelay: "2s",
            }}
          ></div>
        </div>
        <div className="flex-grow">{children}</div>

        <footer className="py-12 border-t border-theme text-center  backdrop-blur-md">
          <div className="max-w-7xl mx-auto px-4">
            <p className="text-muted text-xs tracking-[0.3em] uppercase transition-all duration-300 hover:text-theme">
              &copy; {new Date().getFullYear()} {CONFIG.personal.nickname} •
              Precision Architecture
            </p>
          </div>
        </footer>
      </main>

      <style>{`
        @keyframes float-slow {
          0% { transform: translate(0, 0) rotate(0deg); }
          50% { transform: translate(30px, -40px) rotate(3deg); }
          100% { transform: translate(0, 0) rotate(0deg); }
        }
        @keyframes float-reverse {
          0% { transform: translate(0, 0); }
          50% { transform: translate(-30px, 40px); }
          100% { transform: translate(0, 0); }
        }
        .animate-float-slow { animation: float-slow 35s infinite ease-in-out; }
        .animate-float-reverse { animation: float-reverse 40s infinite ease-in-out; }
        
        html { scroll-behavior: smooth; }
      `}</style>
    </div>
  );
}

export { SectionWrapper, PageWrapper };
