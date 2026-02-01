import Categories from "../ProjectStore/Logic/Catogories";
import ProjectManager from "../ProjectStore/Logic/Projects";
import AppRoute from "../Navigations/AppRoutes";
import { useNavigate } from "react-router-dom";
import { ProjectCard } from "../UI/Components/Cards";
import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function MainStore({ searchTerm }) {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState("All");
  if (!searchTerm) searchTerm = "";

  const filteredProjects = useMemo(() => {
    return ProjectManager.filter((p) => {
      let matchCat = false;
      if (activeCategory === "Featured") {
        matchCat = p.featured;
      } else {
        matchCat = activeCategory === "All" || p.category === activeCategory;
      }
      const matchSearch = p.title
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [activeCategory, searchTerm]);

  return (
    <>
      <AnimatePresence mode="wait">
        <motion.main
          key="store"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="container mx-auto px-6 pt-32 pb-20"
        >
          <div className="text-center mb-16">
            <h2 className="text-5xl font-extrabold mb-4 text-theme">
              App Market
            </h2>
            <p className="text-lg text-muted max-w-xl mx-auto">
              Explore premium web experiences, productivity tools, and creative
              experiments.
            </p>
          </div>

          <div className="flex flex-wrap gap-4 justify-center mb-12">
            {Categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.name)}
                className={`flex items-center space-x-2 px-6 py-2.5 rounded-2xl transition-all ${activeCategory === cat.id ? "btn-accent shadow-lg" : "surface border-theme text-muted"}`}
              >
                <cat.icon size={18} />
                <span className="font-semibold">{cat.name}</span>
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredProjects.map((p, i) => (
              <ProjectCard
                key={p.id}
                project={p}
                index={i}
                onSelect={navigate.bind(
                  null,
                  `${AppRoute.STORE.MainStore}${p.id}`,
                )}
              />
            ))}
          </div>
        </motion.main>
      </AnimatePresence>
    </>
  );
}
