import {
  ShieldCheck,
  HelpCircle,
  Share2,
  ChevronLeft,
  Radio,
} from "lucide-react";
import { SiGithub } from "react-icons/si";
import { IconButton } from "../UI/Components/Buttons";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import DownloadFile from "./Logic/Download";
import { useState } from "react";
import ShareDialog from "./ShareDialog";

function ShowApp({ project }) {
  const navigate = useNavigate();
  const [popUp, setPopUp] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen pt-28 pb-12"
    >
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 mb-8 text-muted hover:text-theme transition-colors"
        >
          <ChevronLeft /> Back to Store
        </button>

        <div className="flex flex-col md:flex-row gap-8 items-start mb-12">
          <div className="w-32 h-32 md:w-48 md:h-48 rounded-3xl shadow-2xl border-theme surface overflow-hidden flex-shrink-0">
            <img
              src={project.image}
              className="w-full h-full object-cover"
              alt=""
            />
          </div>
          <div className="flex-grow">
            <h1 className="text-4xl md:text-5xl font-bold mb-2 text-theme">
              {project.title}
            </h1>
            <p
              className="font-medium text-lg mb-6"
              style={{ color: "var(--color-primary)" }}
            >
              {project.category || "Creative Developer"}
            </p>
            <div className="flex flex-wrap gap-3 mb-8">
              {project.liveUrl && (
                <IconButton
                  text="View Live"
                  onClick={() => window.open(project.liveUrl, "_blank")}
                  Icon={Radio}
                />
              )}
              {project.githubUrl && (
                <IconButton
                  text="View Code"
                  onClick={() => window.open(project.githubUrl, "_blank")}
                  Icon={SiGithub}
                />
              )}
              {project.downloadable && (
                <button
                  onClick={() => DownloadFile(project.id)}
                  className="text-on-primary font-medium px-10 py-2.5 rounded-xl transition-all shadow-lg hover:scale-105 btn-accent"
                >
                  Install
                </button>
              )}
              {project.shareable && (
                <button
                  onClick={() => setPopUp(!popUp)}
                  className="flex items-center gap-2 font-medium px-4 py-2.5 rounded-xl border-theme surface hover:brightness-95"
                >
                  <Share2 size={18} /> Share
                </button>
              )}
            </div>
          </div>
        </div>

        {project.screenshots && (
          <div className="mb-12 overflow-x-auto no-scrollbar flex gap-4 pb-4">
            {project.screenshots.map((src, i) => (
              <div
                key={i}
                className="flex-shrink-0 w-72 h-96 rounded-2xl overflow-hidden shadow-xl border-theme"
              >
                <img src={src} className="w-full h-full object-cover" alt="" />
              </div>
            ))}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="md:col-span-2">
            <h2 className="text-2xl font-bold mb-4 text-theme">
              About this project
            </h2>
            <p className="text-muted leading-relaxed mb-6">
              {project.description}
            </p>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tag) => (
                <span
                  key={tag}
                  className="px-4 py-1.5 border-theme rounded-full text-xs font-medium surface text-muted"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <div className="p-6 rounded-2xl border-theme surface">
            <h3 className="font-bold mb-4 text-theme">Data & Safety</h3>
            <div className="space-y-4 text-sm text-muted">
              <div className="flex items-center gap-3">
                <ShieldCheck size={18} /> Verified Build
              </div>
              <div className="flex items-center gap-3">
                <HelpCircle size={18} /> Support Center
              </div>
            </div>
          </div>
        </div>
      </div>
      <ShareDialog isOpen={popUp} onClose={() => setPopUp(false)} />
    </motion.div>
  );
}

export default ShowApp;
