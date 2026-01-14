import {GlowCard, SectionTitle, SectionWrapper,ButtonComponent} from './Components/AppComponents.jsx';
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from 'react';
import {CONFIG} from './Settings/Configure';
import { useTheme } from './ThemeContext.jsx';
import { 
  Briefcase, Code,  Github, Linkedin, Mail, Aperture, Star, ExternalLink, Download,
  MapPin, Calendar, ChevronDown, Sparkles, Sun, Moon
} from 'lucide-react';


function scrollToSection(e, id) {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }


const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const { themeName, toggleTheme } = useTheme();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'py-4 backdrop-blur-md shadow-2xl' : 'py-6'}`} style={{ backgroundColor: scrolled ? 'var(--color-surface)' : 'transparent' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        <div className="flex items-center space-x-2 group cursor-pointer">
          <Aperture className="w-8 h-8 transition-all duration-500 group-hover:rotate-180 group-hover:scale-110" style={{ color: 'var(--color-primary)' }} />
          <span className="text-xl font-bold transition-all duration-300" style={{ background: 'linear-gradient(90deg, var(--color-primary), var(--color-secondary))', WebkitBackgroundClip: 'text', color: 'transparent' }}>
            {CONFIG.personal.name.split(' ')[0]}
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
              style={{ transitionDelay: `${index * 100}ms`, color: 'var(--color-muted)' }}
            >
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 transition-all duration-300 group-hover:w-full" style={{ background: 'linear-gradient(90deg, var(--color-primary), var(--color-secondary))' }}></span>
            </a>
          ))}
        </div>

        <div className="flex items-center space-x-4">
          <button
            onClick={toggleTheme}
            title={`Switch to ${themeName === 'light' ? 'dark' : 'light'} mode`}
            className="p-2 rounded-xl"
            style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)' }}
          >
            {themeName === 'light' ? <Moon className="w-5 h-5" style={{ color: 'var(--color-primary)' }} /> : <Sun className="w-5 h-5" style={{ color: 'var(--color-secondary)' }} />}
          </button>

          <button
            onClick={() => {navigate('/store')}}
            className="px-6 py-2 rounded-full btn-accent hover:shadow-2xl hover:shadow-purple-500/40 font-medium transition-all duration-500 transform hover:scale-110 hover:-translate-y-1"
          >
            View Store
          </button>
        </div>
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
          <div className="flex items-center space-x-2 mb-4 animate-pulse" style={{ color: 'var(--color-primary)' }}>
            <Sparkles className="w-5 h-5 animate-bounce" />
            <span className="font-medium">Welcome to my portfolio</span>
          </div>
          
          <h1 id='Home' className="text-5xl lg:text-7xl font-bold mb-6 leading-tight" style={{ color: 'var(--color-text)' }}>
            Hi, I'm{' '}
            <span className="animate-gradient"   style={{
                      animation:'gradient 3s ease infinite',
                      background: 'linear-gradient(90deg, var(--color-primary), var(--color-secondary))',
                      backgroundSize: '200% 200%',
                      WebkitBackgroundClip: 'text',
                      color: 'transparent'
                    }}>
              {CONFIG.personal.name}
            </span>
          </h1>
          
          <h2 className="text-2xl lg:text-3xl mb-6 animate-pulse muted">
            {CONFIG.personal.title}
          </h2>
          
          <p className="text-lg mb-8 leading-relaxed muted">
            {CONFIG.personal.bio}
          </p>

          <div className="flex flex-wrap gap-4 mb-8">
            <div className="flex items-center transition-all duration-300 hover:scale-105 muted" >
              <MapPin className="w-4 h-4 mr-2 animate-pulse" />
              {CONFIG.personal.location}
            </div>
          </div>

          <div className="flex flex-wrap gap-4">
            <a
              href="#Contact"
              onClick={(e) => scrollToSection(e, 'Contact')}
              className="px-8 py-3 rounded-full btn-accent hover:shadow-2xl hover:shadow-purple-500/40 font-medium  transition-all duration-500 transform hover:scale-110 hover:-translate-y-1 flex items-center group"
            >
              <Mail className="w-5 h-5 mr-2  transition-transform duration-300 group-hover:scale-125"  />
              Contact Me
            </a>
            <a
              href={CONFIG.personal.resume}
              className="px-8 py-3 border rounded-full font-medium transition-all duration-500 transform hover:scale-105 flex items-center group surface"
              style={{ borderColor: 'var(--color-border)', color: 'var(--color-text)' }}
            >
              <Download className="w-5 h-5 mr-2 transition-transform duration-300 group-hover:scale-110 group-hover:-translate-y-1" />
              Download CV
            </a>
          </div>
        </div>

        <div className={`transition-all duration-1000 ease-out delay-300 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="relative group">
            <div className="w-80 h-80 lg:w-96 lg:h-96 mx-auto">
              <div className="w-full h-full rounded-full p-2 animate-pulse shadow-2xl transition-all duration-500 group-hover:scale-105 bg-accent">
                <img
                  src={CONFIG.personal.avatar}
                  alt={CONFIG.personal.name}
                  className="w-full h-full object-cover rounded-full transition-all duration-500"
                  style={{ border: '4px solid var(--color-background)' }}
                />
              </div>
            </div>
            
            {/* Floating elements with enhanced animations */}
            <div className="absolute -top-4 -right-4 w-20 h-20 rounded-full flex items-center justify-center backdrop-blur-sm animate-bounce transition-all duration-500 group-hover:rotate-180" style={{ backgroundColor: 'var(--color-secondary)', opacity: 0.12 }}>
              <Star className="w-8 h-8 transition-transform duration-300 group-hover:scale-125 muted" />
            </div>
            <div className="absolute -bottom-4 -left-4 w-16 h-16 rounded-full flex items-center justify-center backdrop-blur-sm animate-bounce transition-all duration-500 delay-200 group-hover:-translate-y-2" style={{ backgroundColor: 'var(--color-primary)', opacity: 0.08 }}>
              <Code className="w-6 h-6 transition-transform duration-300 group-hover:scale-110 muted" />
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce hover:scale-125 transition-transform duration-300">
        <ChevronDown className="w-6 h-6" style={{ color: 'var(--color-muted)' }} />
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
                <div className="p-3 rounded-lg transition-all duration-500 group-hover:scale-110 group-hover:rotate-12 surface" style={{ backgroundColor: 'rgba(139,92,246,0.12)' }}>
                  <exp.icon className="w-6 h-6 transition-all duration-500 group-hover:scale-125" style={{ color: 'var(--color-primary)' }} />
                </div>
                <div>
                  <h3 className="text-xl font-bold transition-colors duration-300" style={{ color: 'var(--color-text)' }}>
                    {exp.position}
                  </h3>
                  <p className="text-lg transition-colors duration-300" style={{ color: 'var(--color-primary)' }}>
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

              <ul className="space-y-2 mb-4" style={{ color: 'var(--color-muted)' }}>
                {exp.achievements.map((achievement, i) => (
                  <li key={i} className="flex items-start transition-all duration-300 hover:text-purple-400 hover:translate-x-2">
                    <Star className="w-4 h-4 mr-2 mt-1 flex-shrink-0 transition-transform duration-300 hover:scale-125 hover:rotate-180" style={{ color: 'var(--color-primary)' }} />
                    {achievement}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2">
                {exp.technologies.map(tech => (
                  <span 
                    key={tech}
                    className="px-3 py-1 rounded-full text-sm transition-all duration-300 hover:scale-110 hover:-translate-y-1"
                    style={{ background: 'var(--color-surface)', color: 'var(--color-muted)', border: '1px solid var(--color-border)' }}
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

const ProjectsSection = () => {
  const navigate = useNavigate();
  return (<SectionWrapper id="projects">
    <SectionTitle 
      title="Featured Projects" 
      subtitle="Some of my recent work"
      centered
      id='Projects'
    />

    <div className="space-y-12">
      {CONFIG.projects.map((project, index) => (
        <GlowCard key={index} className="hoverable transition-all  duration-500 hover:shadow-2xl hover:shadow-purple-500/40 hover:scale-110">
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
                <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-end justify-center p-6" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.75), rgba(0,0,0,0))' }}>
                  <div className="flex space-x-4">
                    <a 
                      href={project.liveUrl}
                      className="px-4 py-2 rounded-lg hover:shadow-2xl hover:shadow-purple-500/40 font-medium transition-all duration-300 transform hover:scale-110 hover:-translate-y-1 flex items-center group btn-accent"
                    >
                      <ExternalLink className="w-4 h-4 mr-2  transition-transform duration-300 group-hover:scale-125" />
                      Live Demo
                    </a>
                    <a 
                      href={project.githubUrl}
                      className="px-4 py-2 rounded-lg font-medium hover:shadow-lg transition-all  duration-300 transform hover:scale-110 hover:-translate-y-1 flex items-center group"
                      style={{ background: 'var(--color-on-primary)', color: 'var(--color-muted)', border: '1px solid var(--color-border)' }}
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
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium mb-4 transition-all duration-300" style={{ background: 'linear-gradient(90deg, rgba(139,92,246,0.12), rgba(244,114,182,0.12))', color: 'var(--color-primary)' }}>
                  <Star className="w-4 h-4 mr-1 animate-spin" style={{ color: 'var(--color-primary)' }} />
                  Featured Project
                </span>
              )}
              <h3 className="text-2xl lg:text-3xl font-bold mb-4 transition-colors duration-300" style={{ color: 'var(--color-text)' }}>
                {project.title}
              </h3>
              <p className="text-lg leading-relaxed mb-6" style={{ color: 'var(--color-muted)' }}>
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                {project.technologies.map(tech => (
                  <span 
                    key={tech}
                    className="px-3 py-1 rounded-full text-sm transition-all duration-300 hover:scale-110 hover:-translate-y-1"
                    style={{ background: 'var(--color-surface)', color: 'var(--color-muted)', border: '1px solid var(--color-border)' }}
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
    <div className="flex justify-center mt-12">
        <ButtonComponent text="View More" onClick={() => { navigate('/store') }} />
    </div>
  </SectionWrapper>
);}

const ContactSection = () => (
  <SectionWrapper id="contact" className="rounded-3xl backdrop-blur-sm" style={{ backgroundColor: 'var(--color-surface)', opacity: 0.9 }}>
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
          <Mail className="w-8 h-8 mx-auto mb-4 transition-all duration-300" style={{ color: 'var(--color-primary)' }} />
          <h3 className="text-lg font-semibold mb-2" style={{ color: 'var(--color-text)' }}>Email</h3>
          <a
            href={`https://mail.google.com/mail/?view=cm&fs=1&to=${CONFIG.personal.email}&su=Hello%20Arpan&body=I%20checked%20your%20portfolio%20and...`} 
            target="_blank"
            className="text-gray-400 hover:text-purple-400 transition-all duration-300 hover:scale-105"
          >
            {CONFIG.personal.email}
          </a>
        </GlowCard>

        <GlowCard hoverable={false} className="text-center transition-all duration-500 hover:scale-105 hover:-rotate-1">
          <MapPin className="w-8 h-8 mx-auto mb-4 transition-all duration-300" style={{ color: 'var(--color-primary)' }} />
          <h3 className="text-lg font-semibold mb-2" style={{ color: 'var(--color-text)' }}>Location</h3>
          <p className="transition-colors duration-300" style={{ color: 'var(--color-muted)' }}>{CONFIG.personal.location}</p>
        </GlowCard>

        <GlowCard hoverable={false} className="text-center transition-all duration-500 hover:scale-105 hover:rotate-1">
          <Briefcase className="w-8 h-8 mx-auto mb-4 transition-all duration-300" style={{ color: 'var(--color-primary)' }} />
          <h3 className="text-lg font-semibold mb-2" style={{ color: 'var(--color-text)' }}>Availability</h3>
          <p className="transition-colors duration-300" style={{ color: 'var(--color-muted)' }}>Open to opportunities</p>
        </GlowCard>
      </div>

      <a
        href={`https://mail.google.com/mail/?view=cm&fs=1&to=${CONFIG.personal.email}&su=Hello%20Arpan&body=I%20checked%20your%20portfolio%20and...`} 
        target="_blank"
        className="inline-flex hover:shadow-2xl hover:shadow-purple-500/40 items-center px-8 py-4 text-lg font-bold btn-accent rounded-xl shadow-2xl transition-all duration-500 transform hover:scale-110 hover:-translate-y-2 group"
      >
        <Mail className="w-6 h-6 mr-3 transition-transform duration-300 group-hover:scale-125 group-hover:rotate-12" />
        Send Message
      </a>

      <div className="flex justify-center space-x-6 mt-12">
        {[
          { href: CONFIG.personal.social.github, icon: Github },
          { href: CONFIG.personal.social.linkedin, icon: Linkedin },
          { href: `https://mail.google.com/mail/?view=cm&fs=1&to=${CONFIG.personal.social.email}&su=Hello%20Arpan&body=I%20checked%20your%20portfolio%20and...`, icon: Mail }
        ].map((social, index) => {
          const Icon = social.icon;
          return (
            <a 
              key={index}
              href={social.href}
              target="_blank"
              className="p-3 border border-theme rounded-full text-muted hover:text-on-primary transition-all duration-500 transform hover:scale-125 hover:-translate-y-2 hover:shadow-2xl group"
            >
              <Icon className="w-6 h-6 transition-transform duration-300 group-hover:rotate-12" />
            </a>
          );
        })}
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
    <div className="min-h-screen selection:bg-purple-900 selection:text-purple-300" style={{ backgroundColor: 'var(--color-background)', color: 'var(--color-text)' }}>
      <Navbar />
      
      <main>
        <HeroSection />
        <ExperienceSection />
        <ProjectsSection />
        <ContactSection />
      </main>

      <footer className="py-8 border-t border-purple-900/50 text-center text-gray-500 text-sm backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="transition-all duration-300 hover:text-purple-400 hover:scale-105">
            {new Date().getFullYear()} {CONFIG.personal.name}. Designed and built with React & Tailwind CSS.
          </p>
        </div>
      </footer>
    </div>
  );
}