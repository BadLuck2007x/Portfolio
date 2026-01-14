import ProjectManager from "./Settings/Project.js"
import  Categories from './Settings/Catogories.js';
import  { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Wheel } from './Assets/Icon';
import { Github, Star, Search,  Play, Sun, Moon } from 'lucide-react'; 
import { useTheme } from './ThemeContext.jsx';

const ThemeToggle = () => {
  const { themeName, toggleTheme } = useTheme();
  return (
    <button
      onClick={toggleTheme}
      title={`Switch to ${themeName === 'light' ? 'dark' : 'light'} mode`}
      className="p-2 rounded-xl"
      style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)' }}
    >
      {themeName === 'light' ? <Moon className="w-5 h-5 primary" /> : <Sun className="w-5 h-5 primary" />}
    </button>
  );
};


const customStyles = `
  @keyframes float {
      0% { transform: translate(0, 0px); }
      50% { transform: translate(0, 15px); }
      100% { transform: translate(0, -0px); }
  }
  .animate-float {
      animation: float 6s ease-in-out infinite;
  }
`;


const ProjectCard = ({ project, index }) => {
  const [isHovered, setIsHovered] = useState(false);
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      whileHover={{ y: -8 }}
      className="relative group cursor-pointer"
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
    >
      <div className="rounded-2xl border border-theme overflow-hidden shadow-2xl transition-all duration-300 surface hover:shadow-2xl">
        {/* App Image */}
        <div className="relative h-48 overflow-hidden">
          <motion.img 
            src={project.image} 
            alt={project.title}
            className="w-full h-full object-cover"
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.3 }}
          />
          <div className="absolute inset-0" style={{background: 'linear-gradient(to top, var(--color-surface), transparent)'}} />
          
          {/* Featured Badge */}
          {project.featured && (
            <motion.div 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute top-4 left-4"
            >
              <div className="flex items-center space-x-1 text-xs font-bold px-3 py-1 rounded-full" style={{background: 'var(--color-secondary)', color: 'var(--color-on-secondary)'}}>
                {/* FIX: FiStar changed to Star */}
                <Star className="fill-current" size={14} /> 
                <span>Featured</span>
              </div>
            </motion.div>
          )}

          {/* Category Badge */}
          <div className="absolute bottom-4 left-4">
            <span className="text-xs px-3 py-1 rounded-full" style={{background: 'rgba(255,255,255,0.03)', color: 'var(--color-muted)', border: '1px solid rgba(255,255,255,0.06)'}}>
              {project.category}
            </span>
          </div>

          {/* Hover Overlay */}
          <AnimatePresence>
            {isHovered && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="flex space-x-4"
                >
                  {project.liveUrl && project.liveUrl !== '#' && (
                    <motion.a
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 bg-white text-gray-900 rounded-full shadow-lg"
                    >
                      {/* FIX: FiPlay changed to Play */}
                      <Play size={20} />
                    </motion.a>
                  )}
                  <motion.a
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-full shadow-lg"
                    style={{ background: 'var(--color-surface)', color: 'var(--color-text)', border: '1px solid var(--color-border)' }}
                  >
                    {/* FIX: FiGithub changed to Github */}
                    <Github size={20} />
                  </motion.a>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* App Info */}
        <div className="p-6">
          <div className="flex items-start justify-between mb-3">
            <h3 className="font-bold text-lg line-clamp-1" style={{ color: 'var(--color-text)' }}>{project.title}</h3>
            <div className="flex items-center space-x-1 px-2 py-1 rounded-full" style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)' }}>
              <Star size={12} style={{ color: 'var(--color-secondary)' }} />
              <span className="text-xs" style={{ color: 'var(--color-muted)' }}>{project.rating}</span>
            </div>
          </div>

          <p className="text-sm mb-4 line-clamp-2" style={{ color: 'var(--color-muted)' }}>{project.description}</p>
          
          {/* Technologies */}
          <div className="flex flex-wrap gap-2 mb-4">
            {project.technologies.slice(0, 3).map((tech, idx) => (
              <span 
                key={idx}
                className="px-2 py-1 text-xs rounded-md"
                style={{ background: 'var(--color-surface)', color: 'var(--color-muted)', border: '1px solid var(--color-border)' }}
              >
                {tech}
              </span>
            ))}
            {project.technologies.length > 3 && (
              <span className="px-2 py-1 text-xs rounded-md" style={{ background: 'var(--color-surface)', color: 'var(--color-muted)', border: '1px solid var(--color-border)' }}>
                +{project.technologies.length - 3}
              </span>
            )}
          </div>

          {/* App Stats */}
          <div className="flex items-center justify-between pt-4" style={{ borderTop: '1px solid var(--color-border)' }}>
            <div className="flex items-center space-x-4 text-xs" style={{ color: 'var(--color-muted)' }}>
              <span>{project.downloads} installs</span>
            </div>
            <div className="flex space-x-2">
              {project.liveUrl && project.liveUrl !== '#' && (
                <motion.a
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1 text-xs rounded-full font-medium btn-accent"
                >
                  Demo
                </motion.a>
              )}
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1 text-xs rounded-full font-medium"
                style={{ background: 'var(--color-surface)', color: 'var(--color-muted)', border: '1px solid var(--color-border)' }}
              >
                Code
              </motion.a>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const CategoryButton = ({ category, isActive, onClick, index }) => {
  const Icon = category.icon;
  
  return (
    <motion.button
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3, delay: index * 0.1 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={`flex items-center space-x-3 px-5 py-2 rounded-2xl transition-all duration-300 ${isActive ? 'shadow-lg' : 'surface'}`}
      style={isActive ? { background: 'linear-gradient(90deg, var(--color-primary), var(--color-secondary))', color: 'var(--color-on-primary)' } : { color: 'var(--color-muted)', background: 'var(--color-surface)' }}
    >
      <Icon size={20} />
      <span className="font-medium">{category.name}</span>
      <span className={`text-xs px-2 py-1 rounded-full ${
        isActive ? 'bg-white/20' : 'surface'
      }`}>
        {category.count}
      </span>
    </motion.button>
  );
};

function Store() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [isScrolled, setIsScrolled] = useState(false);
  const searchRef = useRef(null);

  /* filters of search */
  const filteredProjects = ProjectManager.filter(project => {
    let matchesCategory = false;
    if (activeCategory === project.category) matchesCategory = true;
    else if (activeCategory === 'featured' && project.featured) matchesCategory = true;
    else if (activeCategory === 'all') matchesCategory = true;
    
    const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.technologies.some(tech => 
                           tech.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--color-background)', color: 'var(--color-text)' }}>
      <style>{customStyles}</style> 
      
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-32 w-80 h-80 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float" style={{ background: 'linear-gradient(90deg, var(--color-primary), var(--color-secondary))' }}></div>
        <div className="absolute -bottom-40 -left-32 w-80 h-80 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float" style={{ animationDelay: '2s', background: 'var(--color-surface)' }}></div>
        <div className="absolute top-40 left-1/2 w-80 h-80 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float" style={{ animationDelay: '4s', background: 'var(--color-secondary)' }}></div>
      </div>

      {/* Header */}
      <motion.header 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300`}
        style={{ backgroundColor: isScrolled ? 'var(--color-surface)' : 'transparent', borderBottom: isScrolled ? '1px solid var(--color-border)' : 'none' }}
      >
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <motion.div 
              className="flex items-center space-x-3"
              whileHover={{ scale: 1.05 }}
            >
                <div className="p-2 rounded-xl shadow-lg bg-accent">
                  <Wheel />
                </div>
              <h1 className="text-2xl font-bold bg-size-200 animate-gradient" style={{ background: 'linear-gradient(90deg, var(--color-primary), var(--color-secondary))', WebkitBackgroundClip: 'text', color: 'transparent' }}>
                Project Store
              </h1>
            </motion.div>

              <motion.div 
                className="relative w-96"
                whileFocus={{ scale: 1.02 }}
              >
              {/* FIX: FiSearch changed to Search */}
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                ref={searchRef}
                type="text"
                placeholder="Search apps and projects..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-2xl focus:outline-none focus:border-transparent theme-placeholder"
                style={{ background: 'var(--color-surface)', borderColor: 'var(--color-border)', color: 'var(--color-text)' }}
              />
            </motion.div>
 
                <div className="flex items-center space-x-3">
                  <ThemeToggle />
                </div>
          </div>
        </div>
      </motion.header>

      {/* Main Content */}
      <main className="container mx-auto px-6 pt-32 pb-16 relative z-10">
        {/* Hero Section */}
        <motion.section 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold mb-6 bg-size-200 animate-gradient" style={{ background: 'linear-gradient(90deg, var(--color-text), var(--color-primary))', WebkitBackgroundClip: 'text', color: 'transparent' }}>
            Development Hub
          </h2>
          <p className="text-xl max-w-2xl mx-auto" style={{ color: 'var(--color-muted)' }}>
            Discover all my web applications, mobile apps, backend APIs, and terminal tools in one place
          </p>
        </motion.section>

        
        <motion.section 
          className="mb-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <div className="flex flex-wrap gap-4 justify-center">
            {Categories.map((category, index) => (
              <CategoryButton
                key={index}
                category={category}
                isActive={activeCategory === category.id}
                onClick={() => setActiveCategory(category.id)}
                index={index}
              />
            ))}
          </div>
        </motion.section>
        <hr style={{ borderColor: 'var(--color-border)' }} className="mb-12" />
        {/* Projects Grid */}
        <motion.section
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
        >
          <AnimatePresence mode="wait">
            {filteredProjects.map((project, index) => (
              <ProjectCard 
                key={index} 
                project={project} 
                index={index}
              />
            ))}
          </AnimatePresence>
        </motion.section>

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-20"
          >
            <div className="text-8xl mb-6 flex justify-center">👾</div>
            <h3 className="text-2xl font-semibold text-gray-400 mb-4">No projects found</h3>
            <p className="text-gray-500 max-w-md mx-auto">
              Try adjusting your search terms or browse a different category
            </p>
          </motion.div>
        )}
      </main>
     
      <footer className="py-8 border-t border-purple-900/50 text-center text-gray-500 text-sm backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="transition-all duration-300 hover:text-purple-900/50 hover:scale-105">
            {new Date().getFullYear()}. Designed and built with React & Tailwind CSS.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default Store;
