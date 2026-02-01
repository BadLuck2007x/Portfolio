import { Aperture } from "lucide-react";
import { ThemeToggle } from "../UI/Components/Buttons";
import { SiGithub } from "react-icons/si";

export default function TopAppBar({ SearchBar, isScrolled, gitLink }) {
  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? "surface shadow-lg border-b border-theme" : "bg-transparent"}`}
      >
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3 cursor-pointer">
            <Aperture
              className="w-8 h-8 transition-all"
              style={{ color: "var(--color-primary)" }}
            />
            <h1 className="text-2xl font-bold text-theme hidden sm:block">
              Store
            </h1>
          </div>

          {SearchBar}

          <div className="flex items-center space-x-3">
            <ThemeToggle />
            {gitLink ? (
              <a
                href={gitLink}
                className="p-2 rounded-xl border-theme surface text-muted"
              >
                <SiGithub size={20} />
              </a>
            ) : null}
          </div>
        </div>
      </header>
    </>
  );
}
