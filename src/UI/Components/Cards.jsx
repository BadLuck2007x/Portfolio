import { useState } from "react";
import { motion } from "framer-motion";
import { Star } from "lucide-react";

const GlowCard = ({ children, className = "", hoverable = true, ...props }) => (
  <div
    className={`rounded-2xl p-6 backdrop-blur-sm transition-all duration-500 ease-out ${className}`}
    style={{
      background: "var(--color-surface)",
      border: "1px solid var(--color-border)",
    }}
    {...props}
  >
    {children}
  </div>
);

const GlassCard = ({ children, title, subtitle }) => {
  return (
    <div className="relative group w-full max-w-md mx-auto">
      {/* Background Glow */}
      <div className="absolute inset-0 bg-yellow-400/10 blur-[80px] rounded-full scale-75 group-hover:scale-90 transition-transform duration-1000"></div>

      <div className="relative animate-[float_5s_ease-in-out_infinite]">
        {/* Main Glass Container */}
        <div className="relative z-20 overflow-hidden rounded-[2.5rem] border border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl p-8">
          {title && (
            <h3 className="text-white text-xl font-bold mb-1 tracking-tight">
              {title}
            </h3>
          )}
          {subtitle && (
            <p className="text-white/40 text-xs mb-6 font-mono uppercase tracking-[0.2em]">
              {subtitle}
            </p>
          )}

          <div className="text-white/80">{children}</div>
        </div>

        {/* Floating Glass Accents */}
        <div className="absolute -top-10 -right-10 w-32 h-32 bg-white/5 border border-white/10 backdrop-blur-md rounded-3xl -z-10 rotate-12 animate-pulse"></div>
        <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-white/5 border border-white/10 backdrop-blur-md rounded-2xl -z-10 -rotate-12"></div>

        {/* Ground Shadow */}
        <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 w-[70%] h-6 bg-black/60 blur-2xl rounded-full animate-[shadow_5s_ease-in-out_infinite]"></div>
      </div>

      <style
        dangerouslySetInnerHTML={{
          __html: `
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-25px) rotate(2deg); }
        }
        @keyframes shadow {
          0%, 100% { transform: translateX(-50%) scaleX(1); opacity: 0.6; }
          50% { transform: translateX(-50%) scaleX(0.7); opacity: 0.3; }
        }
      `,
        }}
      />
    </div>
  );
};

const ProjectCard = ({ project, index, onSelect }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -8 }}
      className="relative group cursor-pointer"
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      onClick={onSelect}
    >
      <div className="rounded-2xl border-theme overflow-hidden shadow-2xl transition-all duration-300 surface h-full">
        <div className="relative h-48 overflow-hidden">
          <motion.img
            src={project.image}
            className="w-full h-full object-cover"
            whileHover={{ scale: 1.1 }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to top, var(--color-surface), transparent)",
            }}
          />

          {project.featured && (
            <div className="absolute top-4 left-4 flex items-center space-x-1 text-xs font-bold px-3 py-1 rounded-full btn-accent">
              <Star className="fill-current" size={14} />
              <span>Featured</span>
            </div>
          )}
        </div>

        <div className="p-6">
          <div className="flex items-start justify-between mb-2">
            <h3 className="font-bold text-lg text-theme line-clamp-1">
              {project.title}
            </h3>
            <div className="flex items-center space-x-1 px-2 py-1 rounded-full border-theme surface">
              <Star
                size={12}
                className="text-secondary"
                style={{ color: "var(--color-secondary)" }}
              />
              <span className="text-xs text-muted">{project.rating}</span>
            </div>
          </div>
          <p className="text-sm text-muted mb-4 line-clamp-2">
            {project.description}
          </p>
          <div className="flex flex-wrap gap-2 mb-4">
            {project.technologies.slice(0, 3).map((tech, idx) => (
              <span
                key={idx}
                className="px-2 py-1 text-xs rounded-md border-theme text-muted surface"
              >
                {tech}
              </span>
            ))}
          </div>
          <div className="flex items-center justify-between pt-4 border-t border-theme">
            <span className="text-xs text-muted">
              {project.downloads} installs
            </span>
            <div className="flex space-x-2">
              <button className="px-3 py-1 text-xs rounded-full font-medium btn-accent">
                Details
              </button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export { GlowCard, ProjectCard, GlassCard };
