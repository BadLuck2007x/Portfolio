import {ProjectManager,Categories} from './Settings/Configure.js';
import  { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Wheel } from './Assets/Icon';
import { Github, Star, Search,  Play } from 'lucide-react'; 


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
      <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl border border-gray-700 overflow-hidden shadow-2xl transition-all duration-300 hover:shadow-purple-500/20">
        {/* App Image */}
        <div className="relative h-48 overflow-hidden">
          <motion.img 
            src={project.image} 
            alt={project.title}
            className="w-full h-full object-cover"
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.3 }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent" />
          
          {/* Featured Badge */}
          {project.featured && (
            <motion.div 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute top-4 left-4"
            >
              <div className="flex items-center space-x-1 bg-gradient-to-r from-yellow-500 to-amber-500 text-gray-900 text-xs font-bold px-3 py-1 rounded-full">
                {/* FIX: FiStar changed to Star */}
                <Star className="fill-current" size={14} /> 
                <span>Featured</span>
              </div>
            </motion.div>
          )}

          {/* Category Badge */}
          <div className="absolute bottom-4 left-4">
            <span className="bg-black/50 backdrop-blur-sm text-white text-xs px-3 py-1 rounded-full border border-white/20">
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
                    className="p-3 bg-gray-800 text-white rounded-full shadow-lg border border-gray-700"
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
            <h3 className="font-bold text-lg text-white line-clamp-1">{project.title}</h3>
            <div className="flex items-center space-x-1 bg-gray-700 px-2 py-1 rounded-full">
              {/* FIX: FiStar changed to Star */}
              <Star className="text-yellow-400 fill-current" size={12} />
              <span className="text-xs text-white">{project.rating}</span>
            </div>
          </div>
          
          <p className="text-gray-400 text-sm mb-4 line-clamp-2">{project.description}</p>
          
          {/* Technologies */}
          <div className="flex flex-wrap gap-2 mb-4">
            {project.technologies.slice(0, 3).map((tech, idx) => (
              <span 
                key={idx}
                className="px-2 py-1 bg-gray-700 text-gray-300 text-xs rounded-md border border-gray-600"
              >
                {tech}
              </span>
            ))}
            {project.technologies.length > 3 && (
              <span className="px-2 py-1 bg-gray-700 text-gray-400 text-xs rounded-md">
                +{project.technologies.length - 3}
              </span>
            )}
          </div>

          {/* App Stats */}
          <div className="flex items-center justify-between pt-4 border-t border-gray-700">
            <div className="flex items-center space-x-4 text-xs text-gray-400">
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
                  className="px-3 py-1 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs rounded-full font-medium"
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
                className="px-3 py-1 bg-gray-700 text-gray-300 text-xs rounded-full font-medium border border-gray-600"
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
      className={`flex items-center space-x-3 px-5 py-2 rounded-2xl transition-all duration-300 ${
        isActive 
          ? `bg-gradient-to-r ${category.color} text-white shadow-lg`
          : 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white'
      }`}
    >
      <Icon size={20} />
      <span className="font-medium">{category.name}</span>
      <span className={`text-xs px-2 py-1 rounded-full ${
        isActive ? 'bg-white/20' : 'bg-gray-700'
      }`}>
        {category.count}
      </span>
    </motion.button>
  );
};

function Store() {
  const navigate = useNavigate();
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
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <style>{customStyles}</style> 
      
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-32 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float"></div>
        <div className="absolute -bottom-40 -left-32 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-40 left-1/2 w-80 h-80 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float" style={{ animationDelay: '4s' }}></div>
      </div>

      {/* Header */}
      <motion.header 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? 'bg-gray-900/80 backdrop-blur-lg border-b border-gray-800' : 'bg-transparent'
        }`}
      >
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <motion.div 
              className="flex items-center space-x-3"
              whileHover={{ scale: 1.05 }}
            >
              <div className="p-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl shadow-lg">
                 <Wheel />
              </div>
              <h1 className="text-2xl font-bold bg-gradient-to-r  from-purple-500 to-pink-500 bg-clip-text text-transparent">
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
                className="w-full pl-12 pr-4 py-3 bg-gray-800 border border-gray-700 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent text-white placeholder-gray-400"
              />
            </motion.div>
 
             <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="p-3 bg-gray-800 rounded-2xl border border-gray-700 cursor-pointer"
            >
              <button onClick={() => navigate("/")}>
                <div className="w-8 h-8 bg-gradient-to-r p-5 from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-sm "><Wheel/></span>
                </div>
              </button>
            </motion.div> 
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
          <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent">
            Development Hub
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Discover all my web applications, mobile apps, backend APIs, and terminal tools in one place
          </p>
        </motion.section>

        {/* Categories */}
        <motion.section 
          className="mb-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <div className="flex flex-wrap gap-4 justify-center">
            {Categories.map((category, index) => (
              <CategoryButton
                key={category.id}
                category={category}
                isActive={activeCategory === category.id}
                onClick={() => setActiveCategory(category.id)}
                index={index}
              />
            ))}
          </div>
        </motion.section>
        <hr className="border-gray-700 mb-12" />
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
                key={project.id} 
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
    </div>
  );
}

export default Store;
