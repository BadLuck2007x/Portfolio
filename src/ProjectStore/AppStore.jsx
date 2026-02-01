import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { Search } from "lucide-react";
import FindProject from "./Logic/FilterProject";
import MainStore from "./MainStore";
import TopAppBar from "./TopBar";
import ShowApp from "./ShowApp";
import Error404 from "../Navigations/Error404";

export default function AppStore() {
  const { projectId } = useParams();
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  let selectedProject = null;
  if (projectId) {
    const project = FindProject(parseInt(projectId));
    if (!project) {
      selectedProject = "Project not found";
      return <Error404 text="Project not found" />;
    } else {
      selectedProject = project;
    }
  } else {
    selectedProject = null;
  }

  return (
    <>
      <TopAppBar
        SearchBar={
          projectId ? null : (
            <div className="relative w-full max-w-md mx-4">
              <Search
                className="absolute left-4 top-1/2 -translate-y-1/2 text-muted"
                size={18}
              />
              <input
                type="text"
                placeholder="Search apps..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-2.5 rounded-2xl focus:outline-none border-theme surface text-theme theme-placeholder"
              />
            </div>
          )
        }
        isScrolled={isScrolled}
      />
      {!projectId ? (
        <MainStore searchTerm={searchTerm} />
      ) : (
        <>
          {selectedProject ? (
            <AnimatePresence mode="wait">
              <ShowApp key={selectedProject.id} project={selectedProject} />
            </AnimatePresence>
          ) : (
            <div key="not-found">{selectedProject}</div>
          )}
        </>
      )}
    </>
  );
}
