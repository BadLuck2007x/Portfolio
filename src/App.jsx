import React, { useState, useEffect } from 'react';
import CONFIG from './Settings/Configure';
import { 
  Briefcase, Code, Terminal, Zap, Github, Linkedin, Mail, 
  ArrowUpRight, Aperture, Star, ExternalLink, Download,
  MapPin, Calendar, ChevronDown, Sparkles
} from 'lucide-react';

// ===== REUSABLE COMPONENTS =====
const SectionWrapper = ({ children, className = '' }) => (
  <section className={`py-20 lg:py-28 ${className}`}>
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {children}
    </div>
  </section>
);

const SectionTitle = ({ title, subtitle, centered = false,id="" }) => (
  <div className={`mb-16 ${centered ? 'text-center' : ''}`}>
    {subtitle && (
      <p className="text-purple-400 font-medium text-lg mb-2 tracking-wider">
        {subtitle}
      </p>
    )}
    <h2 id={id} className="text-4xl lg:text-5xl font-bold text-white">
      {title}
    </h2>
    <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mt-4 mx-auto"></div>
  </div>
);

const GlowCard = ({ 
  children, 
  className = '', 
  hoverable = true,
  ...props 
}) => (
  <div 
    className={`
      rounded-2xl p-6 backdrop-blur-sm bg-gray-900/50
      border border-purple-500/20
      bg-gradient-to-br from-purple-500/10 to-pink-500/10
      transition-all duration-500 ease-out
      ${hoverable ? 'hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/30 hover:border-purple-500/40 hover:-translate-y-2' : ''}
      ${className}
    `}
    {...props}
  >
    {children}
  </div>
);


// ===== MAIN COMPONENTS =====
const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      scrolled ? 'py-4 backdrop-blur-md bg-gray-900/90 shadow-2xl shadow-purple-500/10' : 'py-6'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        <div className="flex items-center space-x-2 group cursor-pointer">
          <Aperture className="w-8 h-8 text-purple-500 transition-all duration-500 group-hover:rotate-180 group-hover:scale-110 group-hover:text-pink-500" />
          <span className="text-xl font-bold text-white transition-all duration-300 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-pink-400">
            {CONFIG.personal.name.split(' ')[0]}
          </span>
        </div>
        
        {/* Desktop Navigation */}
        <div className="hidden md:flex space-x-8 text-sm font-medium">
          {CONFIG.navItems.map((item, index) => (
            <a 
              key={item} 
              href={`#${item}`}
              className="text-gray-300 hover:text-purple-400 transition-all duration-300 relative group"
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-500 to-pink-500 transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
        </div>

        <a
          href="#Contact"
          className="px-6 py-2 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full text-white font-medium hover:shadow-2xl hover:shadow-purple-500/40 transition-all duration-500 transform hover:scale-110 hover:-translate-y-1"
        >
          Get In Touch
        </a>
      </div>
    </nav>
  );
};

const HeroSection = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(true);
  }, []);

  return (
    <SectionWrapper id="home" className="min-h-screen flex items-center pt-20">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div className={`transition-all duration-1000 ease-out ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="flex items-center space-x-2 text-purple-400 mb-4 animate-pulse">
            <Sparkles className="w-5 h-5 animate-bounce" />
            <span className="font-medium">Welcome to my portfolio</span>
          </div>
          
          <h1 id='Home' className="text-5xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            Hi, I'm{' '}
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent bg-size-200 animate-gradient">
              {CONFIG.personal.name}
            </span>
          </h1>
          
          <h2 className="text-2xl lg:text-3xl text-gray-300 mb-6 animate-pulse">
            {CONFIG.personal.title}
          </h2>
          
          <p className="text-lg text-gray-400 mb-8 leading-relaxed">
            {CONFIG.personal.bio}
          </p>

          <div className="flex flex-wrap gap-4 mb-8">
            <div className="flex items-center text-gray-400 transition-all duration-300 hover:text-purple-400 hover:scale-105">
              <MapPin className="w-4 h-4 mr-2 animate-pulse" />
              {CONFIG.personal.location}
            </div>
          </div>

          <div className="flex flex-wrap gap-4">
            <a
              href="#Contact"
              className="px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full text-white font-medium hover:shadow-2xl hover:shadow-purple-500/40 transition-all duration-500 transform hover:scale-110 hover:-translate-y-1 flex items-center group"
            >
              <Mail className="w-5 h-5 mr-2 transition-transform duration-300 group-hover:scale-125" />
              Contact Me
            </a>
            <a
              href="/resume.pdf"
              className="px-8 py-3 border border-purple-500/30 rounded-full text-white font-medium hover:shadow-2xl hover:shadow-purple-500/20 transition-all duration-500 transform hover:scale-105 flex items-center group bg-gradient-to-r from-purple-500/10 to-pink-500/10 hover:from-purple-500/20 hover:to-pink-500/20"
            >
              <Download className="w-5 h-5 mr-2 transition-transform duration-300 group-hover:scale-110 group-hover:-translate-y-1" />
              Download CV
            </a>
          </div>
        </div>

        <div className={`transition-all duration-1000 ease-out delay-300 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="relative group">
            <div className="w-80 h-80 lg:w-96 lg:h-96 mx-auto">
              <div className="w-full h-full bg-gradient-to-br from-purple-600 to-pink-600 rounded-full p-2 animate-pulse shadow-2xl shadow-purple-500/30 hover:shadow-purple-500/50 transition-all duration-500 group-hover:scale-105">
                <img
                  src={CONFIG.personal.avatar}
                  alt={CONFIG.personal.name}
                  className="w-full h-full object-cover rounded-full border-4 border-gray-900 transition-all duration-500 group-hover:border-purple-400"
                />
              </div>
            </div>
            
            {/* Floating elements with enhanced animations */}
            <div className="absolute -top-4 -right-4 w-20 h-20 bg-yellow-500/20 rounded-full flex items-center justify-center backdrop-blur-sm animate-bounce transition-all duration-500 group-hover:rotate-180">
              <Star className="w-8 h-8 text-yellow-400 transition-transform duration-300 group-hover:scale-125" />
            </div>
            <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-blue-500/20 rounded-full flex items-center justify-center backdrop-blur-sm animate-bounce transition-all duration-500 delay-200 group-hover:-translate-y-2">
              <Code className="w-6 h-6 text-blue-400 transition-transform duration-300 group-hover:scale-110" />
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce hover:scale-125 transition-transform duration-300">
        <ChevronDown className="w-6 h-6 text-gray-400 hover:text-purple-400" />
      </div>
    </SectionWrapper>
  );
};

const AboutSection = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const element = document.getElementById('about');
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <SectionWrapper id="about" className="bg-gray-800/30 rounded-3xl backdrop-blur-sm">
      <SectionTitle 
        title="About Me" 
        subtitle="Get to know me better"
        centered
        id='About'
      />

      <div className="grid lg:grid-cols-2 gap-12">
        <div className={`transition-all duration-700 ease-out ${visible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
          <h3 className="text-2xl font-bold text-white mb-6">My Journey</h3>
          <p className="text-gray-400 mb-6 leading-relaxed">
            {CONFIG.journey.experiance1}
          </p>
          <p className="text-gray-400 mb-8 leading-relaxed">
            {CONFIG.journey.experiance2}
          </p>

          <div className="grid grid-cols-2 gap-6">
            <div className="text-center transition-all duration-500 hover:scale-110 hover:-translate-y-2 p-4 rounded-2xl bg-gradient-to-br from-purple-500/10 to-pink-500/10 hover:shadow-lg hover:shadow-purple-500/20">
              <div className="text-3xl font-bold text-purple-400 mb-2 animate-pulse">{CONFIG.journey.CompleteProjects}</div>
              <div className="text-gray-400">Projects Completed</div>
            </div>
            <div className="text-center transition-all duration-500 hover:scale-110 hover:-translate-y-2 p-4 rounded-2xl bg-gradient-to-br from-purple-500/10 to-pink-500/10 hover:shadow-lg hover:shadow-purple-500/20">
              <div className="text-3xl font-bold text-purple-400 mb-2 animate-pulse delay-200">{CONFIG.journey.year_experiance}</div>
              <div className="text-gray-400">Years Experience</div>
            </div>
          </div>
        </div>

        <div className={`transition-all duration-700 ease-out delay-300 ${visible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
          <h3 className="text-2xl font-bold text-white mb-6">Technical Skills</h3>
          <div className="space-y-4">
            {CONFIG.skills.technical.map((skill, index) => (
              <div 
                key={skill.name} 
                className="transition-all duration-500 ease-out opacity-0 translate-y-4"
                style={{
                  animationDelay: `${index * 100}ms`,
                  animation: visible ? `fadeInUp 0.6s ease-out ${index * 100}ms forwards` : 'none'
                }}
              >
                <div className="flex justify-between text-sm text-gray-300 mb-2">
                  <span className="transition-colors duration-300 hover:text-purple-400">{skill.name}</span>
                  <span className="transition-colors duration-300 hover:text-pink-400">{skill.level}%</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2 overflow-hidden">
                  <div 
                    className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full transition-all duration-1000 ease-out hover:shadow-lg hover:shadow-purple-500/30"
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};

const ExperienceSection = () => (
  <SectionWrapper id="experience">
    <SectionTitle 
      title="Work Experience" 
      subtitle="My professional journey"
      centered
      id='Skills'
    />

    <div className="max-w-4xl mx-auto">
      {CONFIG.experience.map((exp, index) => (
        <GlowCard 
          key={index} 
          className="mb-8 hoverable transition-all duration-500 hover:rotate-1"
          style={{ animationDelay: `${index * 200}ms` }}
        >
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between">
            <div className="flex-1">
              <div className="flex items-start space-x-4 mb-4 group">
                <div className="p-3 bg-purple-500/20 rounded-lg transition-all duration-500 group-hover:scale-110 group-hover:bg-pink-500/20 group-hover:rotate-12">
                  <exp.icon className="w-6 h-6 text-purple-400 transition-all duration-500 group-hover:text-pink-400 group-hover:scale-125" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white transition-colors duration-300 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-pink-400">
                    {exp.position}
                  </h3>
                  <p className="text-lg text-purple-400 transition-colors duration-300 group-hover:text-pink-400">
                    {exp.company}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center text-gray-400 text-sm mb-4">
                <div className="flex items-center mr-6 transition-all duration-300 hover:text-purple-400 hover:scale-105">
                  <Calendar className="w-4 h-4 mr-2" />
                  {exp.period}
                </div>
                <div className="flex items-center transition-all duration-300 hover:text-purple-400 hover:scale-105">
                  <MapPin className="w-4 h-4 mr-2" />
                  {exp.location}
                </div>
              </div>

              <ul className="text-gray-400 space-y-2 mb-4">
                {exp.achievements.map((achievement, i) => (
                  <li key={i} className="flex items-start transition-all duration-300 hover:text-purple-400 hover:translate-x-2">
                    <Star className="w-4 h-4 text-purple-400 mr-2 mt-1 flex-shrink-0 transition-transform duration-300 hover:scale-125 hover:rotate-180" />
                    {achievement}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2">
                {exp.technologies.map(tech => (
                  <span 
                    key={tech}
                    className="px-3 py-1 bg-gray-800 rounded-full text-sm text-gray-300 transition-all duration-300 hover:bg-gradient-to-r hover:from-purple-600 hover:to-pink-600 hover:text-white hover:scale-110 hover:-translate-y-1"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </GlowCard>
      ))}
    </div>
  </SectionWrapper>
);

const ProjectsSection = () => (
  <SectionWrapper id="projects">
    <SectionTitle 
      title="Featured Projects" 
      subtitle="Some of my recent work"
      centered
      id='Projects'
    />

    <div className="space-y-12">
      {CONFIG.projects.map((project, index) => (
        <GlowCard key={index} className="hoverable transition-all duration-500 hover:shadow-2xl hover:shadow-purple-500/30">
          <div className={`flex flex-col lg:flex-row gap-8 items-center ${
            index % 2 === 1 ? 'lg:flex-row-reverse' : ''
          }`}>
            <div className="lg:w-1/2 w-full group">
              <div className="relative overflow-hidden rounded-2xl">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-64 lg:h-80 object-cover rounded-xl transition-all duration-700 group-hover:scale-110 group-hover:rotate-1"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 to-transparent rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-end justify-center p-6">
                  <div className="flex space-x-4">
                    <a 
                      href={project.liveUrl}
                      className="px-4 py-2 bg-white text-gray-900 rounded-lg font-medium hover:bg-gray-100 transition-all duration-300 transform hover:scale-110 hover:-translate-y-1 flex items-center group"
                    >
                      <ExternalLink className="w-4 h-4 mr-2 transition-transform duration-300 group-hover:scale-125" />
                      Live Demo
                    </a>
                    <a 
                      href={project.githubUrl}
                      className="px-4 py-2 border border-purple-500 text-white rounded-lg font-medium hover:shadow-lg transition-all duration-300 transform hover:scale-110 hover:-translate-y-1 flex items-center group bg-gradient-to-r from-purple-500/20 to-pink-500/20 hover:from-purple-500/40 hover:to-pink-500/40"
                    >
                      <Github className="w-4 h-4 mr-2 transition-transform duration-300 group-hover:scale-125" />
                      Code
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:w-1/2 w-full">
              {project.featured && (
                <span className="inline-flex items-center px-3 py-1 bg-purple-500/20 text-purple-400 rounded-full text-sm font-medium mb-4 transition-all duration-300 hover:scale-105 hover:bg-pink-500/20 hover:text-pink-400">
                  <Star className="w-4 h-4 mr-1 animate-spin" />
                  Featured Project
                </span>
              )}
              <h3 className="text-2xl lg:text-3xl font-bold text-white mb-4 transition-colors duration-300 hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-purple-400 hover:to-pink-400">
                {project.title}
              </h3>
              <p className="text-gray-400 text-lg leading-relaxed mb-6">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                {project.technologies.map(tech => (
                  <span 
                    key={tech}
                    className="px-3 py-1 bg-gray-800 rounded-full text-sm text-gray-300 transition-all duration-300 hover:bg-gradient-to-r hover:from-purple-600 hover:to-pink-600 hover:text-white hover:scale-110 hover:-translate-y-1"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </GlowCard>
      ))}
    </div>
  </SectionWrapper>
);

const ContactSection = () => (
  <SectionWrapper id="contact" className="bg-gray-800/30 rounded-3xl backdrop-blur-sm">
    <SectionTitle 
      title="Let's Work Together" 
      subtitle="Get in touch"
      centered
      id='Contact'
    />

    <div className="max-w-4xl mx-auto text-center">
      <p className="text-xl text-gray-400 mb-12 leading-relaxed">
        I'm currently open to new opportunities and interesting projects. 
        Whether you have a question or just want to say hi, I'll try my best to get back to you!
      </p>

      <div className="grid md:grid-cols-3 gap-8 mb-12">
        <GlowCard hoverable={false} className="text-center transition-all duration-500 hover:scale-105 hover:rotate-1">
          <Mail className="w-8 h-8 text-purple-400 mx-auto mb-4 transition-all duration-300 hover:scale-125 hover:text-pink-400" />
          <h3 className="text-lg font-semibold text-white mb-2">Email</h3>
          <a
            href={`https://mail.google.com/mail/?view=cm&fs=1&to=${CONFIG.personal.email}&su=Hello%20Arpan&body=I%20checked%20your%20portfolio%20and...`} 
            target="_blank"
            className="text-gray-400 hover:text-purple-400 transition-all duration-300 hover:scale-105"
          >
            {CONFIG.personal.email}
          </a>
        </GlowCard>

        <GlowCard hoverable={false} className="text-center transition-all duration-500 hover:scale-105 hover:-rotate-1">
          <MapPin className="w-8 h-8 text-purple-400 mx-auto mb-4 transition-all duration-300 hover:scale-125 hover:text-pink-400" />
          <h3 className="text-lg font-semibold text-white mb-2">Location</h3>
          <p className="text-gray-400 transition-colors duration-300 hover:text-purple-400">{CONFIG.personal.location}</p>
        </GlowCard>

        <GlowCard hoverable={false} className="text-center transition-all duration-500 hover:scale-105 hover:rotate-1">
          <Briefcase className="w-8 h-8 text-purple-400 mx-auto mb-4 transition-all duration-300 hover:scale-125 hover:text-pink-400" />
          <h3 className="text-lg font-semibold text-white mb-2">Availability</h3>
          <p className="text-gray-400 transition-colors duration-300 hover:text-purple-400">Open to opportunities</p>
        </GlowCard>
      </div>

      <a
        href={`https://mail.google.com/mail/?view=cm&fs=1&to=${CONFIG.personal.email}&su=Hello%20Arpan&body=I%20checked%20your%20portfolio%20and...`} 
        target="_blank"
        className="inline-flex items-center px-8 py-4 text-lg font-bold text-white bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl shadow-2xl shadow-purple-500/30 transition-all duration-500 transform hover:scale-110 hover:-translate-y-2 hover:shadow-purple-500/50 hover:from-purple-500 hover:to-pink-500 group"
      >
        <Mail className="w-6 h-6 mr-3 transition-transform duration-300 group-hover:scale-125 group-hover:rotate-12" />
        Send Message
      </a>

      <div className="flex justify-center space-x-6 mt-12">
        {[
          { href: CONFIG.personal.social.github, icon: Github },
          { href: CONFIG.personal.social.linkedin, icon: Linkedin },
          { href: `https://mail.google.com/mail/?view=cm&fs=1&to=${CONFIG.personal.social.email}&su=Hello%20Arpan&body=I%20checked%20your%20portfolio%20and...`, icon: Mail }
        ].map((social, index) => (
          <a 
            key={index}
            href={social.href}
            target="_blank"
            className="p-3 border border-purple-500/30 rounded-full text-gray-400 hover:text-purple-400 transition-all duration-500 transform hover:scale-125 hover:-translate-y-2 hover:shadow-2xl hover:shadow-purple-500/30 bg-gradient-to-br from-purple-500/10 to-pink-500/10 hover:from-purple-500/20 hover:to-pink-500/20 group"
          >
            <social.icon className="w-6 h-6 transition-transform duration-300 group-hover:rotate-12" />
          </a>
        ))}
      </div>
    </div>
  </SectionWrapper>
);

// ===== MAIN APPLICATION =====
export default function App() {
  useEffect(() => {
    // Add custom animation styles
    const style = document.createElement('style');
    style.textContent = `
      @keyframes fadeInUp {
        from {
          opacity: 0;
          transform: translateY(30px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }
      @keyframes gradient {
        0% { background-position: 0% 50%; }
        50% { background-position: 100% 50%; }
        100% { background-position: 0% 50%; }
      }
      .animate-gradient {
        background-size: 200% 200%;
        animation: gradient 3s ease infinite;
      }
    `;
    document.head.appendChild(style);

    // Intersection Observer for fade-in animations
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('opacity-100', 'translate-y-0', 'translate-x-0');
            entry.target.classList.remove('opacity-0', 'translate-y-10', 'translate-x-10');
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('.transition-all').forEach(el => observer.observe(el));

    return () => {
      document.head.removeChild(style);
      observer.disconnect();
    };
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 text-white selection:bg-purple-900 selection:text-purple-300">
      <Navbar />
      
      <main>
        <HeroSection />
        <AboutSection />
        <ExperienceSection />
        <ProjectsSection />
        <ContactSection />
      </main>

      <footer className="py-8 border-t border-purple-900/50 text-center text-gray-500 text-sm backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="transition-all duration-300 hover:text-purple-400 hover:scale-105">
            &copy; {new Date().getFullYear()} {CONFIG.personal.name}. Designed and built with React & Tailwind CSS.
          </p>
        </div>
      </footer>
    </div>
  );
}