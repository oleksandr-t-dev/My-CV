'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Moon, Sun, Mail, Github, Linkedin, Phone, Download, ArrowRight, ExternalLink, Menu, X, Code2, Palette, Zap, Users, Sparkles, Rocket, Cpu, Database, Server, Smartphone, Globe } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Реєструємо плагін ScrollTrigger
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Portfolio() {
  const [darkMode, setDarkMode] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [cursorVariant, setCursorVariant] = useState('default');
  const [particles, setParticles] = useState([]);
  
  const sectionRefs = useRef({});
  const heroRef = useRef(null);
  const aboutRef = useRef(null);
  const skillsRef = useRef(null);
  const projectsRef = useRef(null);
  const contactRef = useRef(null);

  // Ініціалізація GSAP анімацій
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const ctx = gsap.context(() => {
      // Hero section animations
      gsap.fromTo('.hero-title', 
        { y: 100, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, ease: 'power3.out', stagger: 0.2 }
      );

      gsap.fromTo('.hero-subtitle', 
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, delay: 0.8, ease: 'power2.out' }
      );

      gsap.fromTo('.hero-buttons', 
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, delay: 1.2, ease: 'back.out(1.7)' }
      );

      gsap.fromTo('.social-links', 
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, delay: 1.5, stagger: 0.1 }
      );

      // Floating elements animation
      gsap.to('.floating-element-1', {
        y: 20,
        rotation: 5,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      });

      gsap.to('.floating-element-2', {
        y: -15,
        rotation: -3,
        duration: 2.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: 0.5
      });

      // Section title animations
      gsap.fromTo('.section-title', {
        x: -50,
        opacity: 0
      }, {
        x: 0,
        opacity: 1,
        duration: 1,
        scrollTrigger: {
          trigger: '.section-title',
          start: 'top 80%',
          end: 'bottom 20%',
          toggleActions: 'play none none reverse'
        }
      });

      // Skill cards animation
      gsap.fromTo('.skill-card', {
        y: 60,
        opacity: 0,
        scale: 0.8
      }, {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 0.8,
        stagger: 0.1,
        ease: 'back.out(1.2)',
        scrollTrigger: {
          trigger: '#skills',
          start: 'top 70%',
          end: 'bottom 30%',
          toggleActions: 'play none none reverse'
        }
      });

      // Project cards animation
      gsap.fromTo('.project-card', {
        y: 80,
        opacity: 0,
        rotationX: 15
      }, {
        y: 0,
        opacity: 1,
        rotationX: 0,
        duration: 1,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '#projects',
          start: 'top 60%',
          end: 'bottom 40%',
          toggleActions: 'play none none reverse'
        }
      });

      // Contact section animation
      gsap.fromTo('.contact-card', {
        y: 40,
        opacity: 0,
        scale: 0.9
      }, {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 0.7,
        stagger: 0.2,
        ease: 'back.out(1.3)',
        scrollTrigger: {
          trigger: '#contact',
          start: 'top 70%',
          end: 'bottom 30%',
          toggleActions: 'play none none reverse'
        }
      });

      // Navigation animation
      gsap.fromTo('nav', {
        y: -100,
        opacity: 0
      }, {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: 'power2.out'
      });

      // Continuous background animations
      gsap.to('.bg-pulse-1', {
        scale: 1.1,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      });

      gsap.to('.bg-pulse-2', {
        scale: 1.2,
        duration: 5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: 1
      });
    });

    return () => ctx.revert();
  }, []);

  // Анімації для курсора та частинок залишаються незмінними
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      
      const sections = ['home', 'about', 'skills', 'projects', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 150 && rect.bottom >= 150;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      
      // Create particles on mouse move
      if (Math.random() > 0.7) {
        const newParticle = {
          id: Math.random(),
          x: e.clientX,
          y: e.clientY,
          size: Math.random() * 3 + 1,
          speedX: (Math.random() - 0.5) * 4,
          speedY: (Math.random() - 0.5) * 4,
          life: 1
        };
        setParticles(prev => [...prev.slice(-50), newParticle]);
      }
    };

    // Particle animation
    const particleInterval = setInterval(() => {
      setParticles(prev => 
        prev.map(p => ({
          ...p,
          x: p.x + p.speedX,
          y: p.y + p.speedY,
          life: p.life - 0.02
        })).filter(p => p.life > 0)
      );
    }, 50);

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
      clearInterval(particleInterval);
    };
  }, []);

  const NavLink = ({ href, children, mobile }) => (
    <a
      href={href}
      onClick={() => mobile && setMobileMenuOpen(false)}
      className={`${mobile ? 'text-2xl' : 'text-sm'} font-medium transition-all duration-300 relative group ${
        activeSection === href.slice(1) 
          ? 'text-blue-500' 
          : 'text-gray-600 dark:text-gray-400 hover:text-blue-500 dark:hover:text-blue-400'
      }`}
    >
      {children}
      <span className={`absolute -bottom-1 left-0 h-0.5 bg-blue-500 transition-all duration-300 ${
        activeSection === href.slice(1) ? 'w-full' : 'w-0 group-hover:w-full'
      }`}></span>
    </a>
  );

  const SkillCard = ({ icon: Icon, title, description, delay, color = 'blue' }) => {
    const gradients = {
      blue: 'from-blue-500 to-cyan-600',
      purple: 'from-purple-500 to-pink-600',
      green: 'from-emerald-500 to-teal-600',
      orange: 'from-orange-500 to-red-600'
    };

    return (
      <div 
        className="skill-card group relative p-6 rounded-2xl bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm border border-gray-200/50 dark:border-gray-800/50 hover:border-blue-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-blue-500/10 hover:-translate-y-2 overflow-hidden"
        style={{ animationDelay: `${delay}ms` }}
        onMouseEnter={() => setCursorVariant('hover')}
        onMouseLeave={() => setCursorVariant('default')}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-white/50 to-transparent dark:from-gray-900/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${gradients[color]} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 relative z-10`}>
          <Icon className="text-white" size={24} />
        </div>
        <h3 className="text-xl font-bold mb-2 relative z-10">{title}</h3>
        <p className="text-gray-600 dark:text-gray-400 text-sm relative z-10">{description}</p>
      </div>
    );
  };

  const ProjectCard = ({ title, description, technologies, link, github, image, status, featured, delay }) => (
    <div 
      className="project-card group relative rounded-2xl overflow-hidden bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm border border-gray-200/50 dark:border-gray-800/50 hover:border-blue-500/50 transition-all duration-500 hover:shadow-2xl hover:-translate-y-2"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      
      <div className="p-8">
        <div className="flex items-start justify-between mb-6">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-3">
              {featured && (
                <span className="px-3 py-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-xs font-mono rounded-full flex items-center gap-1">
                  <Sparkles size={12} />
                  FEATURED
                </span>
              )}
              {status && (
                <span className={`px-3 py-1 text-xs font-mono rounded-full ${
                  status === 'Completed' 
                    ? 'bg-green-500/20 text-green-600 dark:text-green-400' 
                    : 'bg-yellow-500/20 text-yellow-600 dark:text-yellow-400'
                }`}>
                  {status}
                </span>
              )}
            </div>
            <h3 className="text-3xl font-bold mb-3 bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-400 bg-clip-text text-transparent">
              {title}
            </h3>
          </div>
          <div className="flex gap-2">
            {github && (
              <a 
                href={github} 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-3 border border-gray-300 dark:border-gray-800 rounded-xl hover:border-blue-600 dark:hover:border-blue-400 transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-blue-500/20"
              >
                <Github size={20} />
              </a>
            )}
            {link && (
              <a 
                href={link} 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-3 border border-gray-300 dark:border-gray-800 rounded-xl hover:border-purple-600 dark:hover:border-purple-400 transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-purple-500/20"
              >
                <ExternalLink size={20} />
              </a>
            )}
          </div>
        </div>

        <p className="text-gray-600 dark:text-gray-400 text-lg mb-6 leading-relaxed">
          {description}
        </p>

        <div className="flex flex-wrap gap-3">
          {technologies.map((tech, i) => (
            <span 
              key={i}
              className="px-4 py-2 text-sm font-mono bg-gradient-to-r from-blue-600/10 to-purple-600/10 dark:from-blue-600/20 dark:to-purple-600/20 text-blue-600 dark:text-blue-400 rounded-lg border border-blue-600/20 hover:border-blue-600/50 transition-all duration-300 hover:scale-105"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );

  const TechStack = () => {
    const techCategories = [
      {
        title: "Frontend",
        icon: Smartphone,
        color: "blue",
        technologies: ["React", "TypeScript", "JavaScript", "HTML5", "CSS3", "Tailwind CSS", "Bootstrap", "SASS"]
      },
      {
        title: "Backend",
        icon: Server,
        color: "purple",
        technologies: ["Node.js", "PHP", "Python", "Express", "REST APIs", "MySQL", "MongoDB"]
      },
      {
        title: "Tools & Others",
        icon: Cpu,
        color: "green",
        technologies: ["Git & GitHub", "VS Code", "Figma", "Webpack", "Jest", "Docker", "Linux"]
      }
    ];

    return (
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {techCategories.map((category, index) => (
          <div 
            key={index}
            className="group p-6 rounded-2xl bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm border border-gray-200/50 dark:border-gray-800/50 hover:border-blue-500/50 transition-all duration-500 hover:shadow-xl"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className={`w-10 h-10 rounded-lg bg-gradient-to-br from-${category.color}-500 to-${category.color}-600 flex items-center justify-center`}>
                <category.icon className="text-white" size={20} />
              </div>
              <h3 className="text-xl font-bold">{category.title}</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {category.technologies.map((tech, techIndex) => (
                <span 
                  key={techIndex}
                  className="px-3 py-1 text-xs font-mono bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-lg border border-gray-200 dark:border-gray-700 hover:border-blue-500 dark:hover:border-blue-400 transition-all duration-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-50 to-blue-900/30 dark:from-gray-950 dark:via-gray-900 dark:to-blue-950/20 text-gray-900 dark:text-gray-100 transition-colors duration-500 overflow-x-hidden">
        
        {/* Animated Background Particles */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none">
          {particles.map(particle => (
            <div
              key={particle.id}
              className="absolute w-1 h-1 bg-blue-500/30 rounded-full"
              style={{
                left: particle.x,
                top: particle.y,
                width: particle.size,
                height: particle.size,
                opacity: particle.life,
                transform: `scale(${particle.life})`
              }}
            />
          ))}
          <div 
            className="absolute w-96 h-96 bg-blue-500/10 dark:bg-blue-500/5 rounded-full blur-3xl transition-all duration-1000"
            style={{
              left: `${mousePosition.x - 192}px`,
              top: `${mousePosition.y - 192}px`,
            }}
          ></div>
          <div className="bg-pulse-1 absolute top-20 right-20 w-72 h-72 bg-purple-500/10 dark:bg-purple-500/5 rounded-full blur-3xl"></div>
          <div className="bg-pulse-2 absolute bottom-20 left-20 w-80 h-80 bg-pink-500/10 dark:bg-pink-500/5 rounded-full blur-3xl"></div>
        </div>

        {/* Custom Cursor Effect */}
        <div 
          className={`fixed top-0 left-0 w-6 h-6 rounded-full pointer-events-none z-50 transition-transform duration-150 ${
            cursorVariant === 'hover' ? 'scale-150 bg-blue-500/20' : 'scale-100 bg-blue-500/10'
          }`}
          style={{
            transform: `translate(${mousePosition.x - 12}px, ${mousePosition.y - 12}px) ${cursorVariant === 'hover' ? 'scale(1.5)' : 'scale(1)'}`,
          }}
        />

        {/* Scroll Progress Bar */}
        <div className="fixed top-0 left-0 w-full h-1 bg-gray-200 dark:bg-gray-800 z-50">
          <div 
            className="h-full bg-gradient-to-r from-blue-600 to-purple-600 transition-all duration-300"
            style={{ width: `${(typeof window !== 'undefined' ? (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100 : 0)}%` }}
          />
        </div>

        {/* Navigation */}
        <nav className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          scrolled 
            ? 'bg-white/70 dark:bg-gray-950/70 backdrop-blur-xl shadow-lg border-b border-gray-200/50 dark:border-gray-800/50' 
            : ''
        }`}>
          <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center">
                <Rocket className="text-white" size={16} />
              </div>
              <div className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                OT
              </div>
            </div>
            
            <div className="hidden md:flex items-center gap-8">
              <NavLink href="#home">Home</NavLink>
              <NavLink href="#about">About</NavLink>
              <NavLink href="#skills">Skills</NavLink>
              <NavLink href="#projects">Projects</NavLink>
              <NavLink href="#contact">Contact</NavLink>
            </div>

            <div className="flex items-center gap-4">
              <button
                onClick={() => setDarkMode(!darkMode)}
                className="p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-900 transition-all duration-300 hover:scale-110 relative group"
                aria-label="Toggle dark mode"
              >
                {darkMode ? <Sun size={20} /> : <Moon size={20} />}
                <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 opacity-0 group-hover:opacity-100 -z-10 transition-opacity duration-300 blur-sm"></div>
              </button>
              
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-900 transition-colors"
                aria-label="Toggle mobile menu"
              >
                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </nav>

        {/* Mobile Menu */}
        <div className={`fixed inset-0 z-40 md:hidden transition-all duration-500 ${
          mobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}>
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setMobileMenuOpen(false)}></div>
          <div className={`absolute right-0 top-0 bottom-0 w-64 bg-white dark:bg-gray-950 shadow-2xl transition-transform duration-500 ${
            mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}>
            <div className="flex flex-col gap-8 p-8 pt-24">
              <NavLink href="#home" mobile>Home</NavLink>
              <NavLink href="#about" mobile>About</NavLink>
              <NavLink href="#skills" mobile>Skills</NavLink>
              <NavLink href="#projects" mobile>Projects</NavLink>
              <NavLink href="#contact" mobile>Contact</NavLink>
            </div>
          </div>
        </div>

        {/* Hero Section */}
        <section id="home" className="min-h-screen flex items-center justify-center px-6 pt-20 relative">
          <div className="max-w-6xl w-full relative z-10">
            <div className="space-y-8 animate-fade-in">
              <div className="flex items-center gap-3">
                <div className="h-px w-16 bg-gradient-to-r from-blue-600 to-purple-600"></div>
                <span className="text-blue-600 dark:text-blue-400 font-mono text-sm tracking-wider">Hello, I'm</span>
              </div>
              
              <h1 className="hero-title text-6xl md:text-8xl lg:text-9xl font-bold leading-tight">
                <span className="bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-400 bg-clip-text text-transparent">
                  Oleksandr
                </span>
                <br />
                <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                  Tataryn
                </span>
              </h1>
              
              <p className="hero-subtitle text-2xl md:text-3xl text-gray-600 dark:text-gray-400 max-w-3xl leading-relaxed">
                Junior Web Developer crafting
                <span className="text-blue-600 dark:text-blue-400 font-semibold"> modern</span> and
                <span className="text-purple-600 dark:text-purple-400 font-semibold"> intuitive</span> digital experiences
              </p>

              <div className="hero-buttons flex flex-wrap gap-4 pt-8">
                <a
                  href="#contact"
                  className="group inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-xl transition-all duration-300 shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/50 hover:scale-105"
                >
                  Get In Touch
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform duration-300" />
                </a>
                <a
                  href="/cv.pdf"
                  download
                  className="group inline-flex items-center gap-2 px-8 py-4 border-2 border-gray-900 dark:border-white hover:bg-gray-900 hover:text-white dark:hover:bg-white dark:hover:text-gray-900 rounded-xl transition-all duration-300 hover:scale-105"
                >
                  <Download size={18} />
                  Download CV
                </a>
              </div>

              <div className="social-links flex gap-4 pt-4">
                {[
                  { icon: Github, href: 'https://github.com/OleksandrTat' },
                  { icon: Linkedin, href: 'https://www.linkedin.com/in/oleksandr-t-998ba5360' },
                  { icon: Mail, href: 'mailto:oleksandr.tataryn.dev@gmail.com' }
                ].map((social, i) => (
                  <a 
                    key={i}
                    href={social.href}
                    target={social.icon !== Mail ? "_blank" : undefined}
                    rel={social.icon !== Mail ? "noopener noreferrer" : undefined}
                    className="p-4 border border-gray-300 dark:border-gray-800 rounded-xl hover:border-blue-600 dark:hover:border-blue-400 transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-blue-500/20 group"
                  >
                    <social.icon size={20} className="group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors" />
                  </a>
                ))}
              </div>
            </div>

            {/* Floating Elements */}
            <div className="floating-element-1 absolute top-1/4 right-0 w-20 h-20 border-4 border-blue-500/20 rounded-full"></div>
            <div className="floating-element-2 absolute bottom-1/4 left-10 w-16 h-16 border-4 border-purple-500/20 rounded-lg"></div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-32 px-6 relative">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center gap-4 mb-16">
              <span className="text-blue-600 dark:text-blue-400 font-mono text-lg">01.</span>
              <h2 className="section-title text-5xl md:text-6xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-400 bg-clip-text text-transparent">
                About Me
              </h2>
              <div className="h-px flex-1 bg-gradient-to-r from-gray-300 to-transparent dark:from-gray-800 ml-4"></div>
            </div>

            <div className="grid lg:grid-cols-2 gap-12 items-start">
              <div className="space-y-6 text-gray-600 dark:text-gray-400 text-lg leading-relaxed">
                <p className="hover:text-gray-900 dark:hover:text-gray-200 transition-colors duration-300">
                  I'm a <span className="text-blue-600 dark:text-blue-400 font-semibold">proactive web developer</span> focused on building modern, intuitive, and responsive interfaces. 
                  I have experience working with various Front-End and Back-End technologies.
                </p>
                <p className="hover:text-gray-900 dark:hover:text-gray-200 transition-colors duration-300">
                  Currently studying at <span className="text-purple-600 dark:text-purple-400 font-semibold">iFP Hospitalet</span>, I'm constantly improving my skills and striving for professional growth. 
                  My approach combines technical expertise with creative problem-solving.
                </p>
                
                <div className="grid grid-cols-2 gap-3 pt-4">
                  {['React', 'TypeScript', 'Node.js', 'MySQL', 'Tailwind', 'Git'].map((tech, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm">
                      <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                      <span className="font-mono">{tech}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-6">
                <div className="group p-8 rounded-2xl bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm border border-gray-200/50 dark:border-gray-800/50 hover:border-blue-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-blue-500/10">
                  <h3 className="text-2xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    Education
                  </h3>
                  <div className="space-y-6">
                    {[
                      { years: '2024 - 2026', school: 'iFP Hospitalet', degree: 'Desarrollo de Aplicaciones Web' },
                      { years: '2020 - 2023', school: 'IT STEP Ternopil', degree: 'Fundamental IT Technologies' }
                    ].map((edu, i) => (
                      <div key={i} className="relative pl-6 border-l-2 border-blue-500/30">
                        <div className="absolute -left-[5px] top-0 w-2 h-2 bg-blue-600 rounded-full"></div>
                        <div className="text-blue-600 dark:text-blue-400 font-mono text-sm mb-1">{edu.years}</div>
                        <div className="font-semibold text-lg mb-1">{edu.school}</div>
                        <div className="text-gray-600 dark:text-gray-400 text-sm">{edu.degree}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="group p-8 rounded-2xl bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm border border-gray-200/50 dark:border-gray-800/50 hover:border-purple-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-purple-500/10">
                  <h3 className="text-2xl font-bold mb-6 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                    Languages
                  </h3>
                  <div className="space-y-4">
                    {[
                      { lang: 'Ukrainian', level: 'C2', width: '100%' },
                      { lang: 'Spanish', level: 'B2', width: '80%' },
                      { lang: 'English', level: 'B1', width: '60%' }
                    ].map((lang, i) => (
                      <div key={i}>
                        <div className="flex justify-between mb-2">
                          <span className="font-medium">{lang.lang}</span>
                          <span className="text-purple-600 dark:text-purple-400 font-mono text-sm">{lang.level}</span>
                        </div>
                        <div className="h-2 bg-gray-200 dark:bg-gray-800 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-gradient-to-r from-purple-600 to-pink-600 rounded-full transition-all duration-1000"
                            style={{ width: lang.width }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="py-32 px-6 relative">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center gap-4 mb-16">
              <span className="text-blue-600 dark:text-blue-400 font-mono text-lg">02.</span>
              <h2 className="section-title text-5xl md:text-6xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-400 bg-clip-text text-transparent">
                Skills & Expertise
              </h2>
              <div className="h-px flex-1 bg-gradient-to-r from-gray-300 to-transparent dark:from-gray-800 ml-4"></div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              <SkillCard 
                icon={Code2}
                title="Development"
                description="Building scalable web applications with modern technologies"
                delay={0}
                color="blue"
              />
              <SkillCard 
                icon={Palette}
                title="UI/UX Design"
                description="Creating beautiful and intuitive user interfaces"
                delay={100}
                color="purple"
              />
              <SkillCard 
                icon={Zap}
                title="Performance"
                description="Optimizing applications for speed and efficiency"
                delay={200}
                color="green"
              />
              <SkillCard 
                icon={Users}
                title="Collaboration"
                description="Working effectively in team environments"
                delay={300}
                color="orange"
              />
            </div>

            <TechStack />

            
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-32 px-6 relative">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center gap-4 mb-16">
              <span className="text-blue-600 dark:text-blue-400 font-mono text-lg">03.</span>
              <h2 className="section-title text-5xl md:text-6xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-400 bg-clip-text text-transparent">
                Featured Work
              </h2>
              <div className="h-px flex-1 bg-gradient-to-r from-gray-300 to-transparent dark:from-gray-800 ml-4"></div>
            </div>

            <div className="space-y-12">
              <ProjectCard 
                title="Svitlytsia Maystra"
                description="Modern website with intuitive navigation, responsive design, and careful attention to brand aesthetics. Built with focus on user experience and performance optimization."
                technologies={['HTML', 'CSS', 'JavaScript', 'Bootstrap', 'Figma']}
                link="https://github.com/OleksandrTat"
                github="https://github.com/OleksandrTat"
                featured={true}
                status="Completed"
                delay={0}
              />

            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-32 px-6 relative">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-block mb-6">
              <span className="text-blue-600 dark:text-blue-400 font-mono text-sm tracking-wider">04. WHAT'S NEXT?</span>
            </div>
            
            <h2 className="section-title text-5xl md:text-7xl font-bold mb-8 bg-gradient-to-r from-gray-900 via-blue-600 to-purple-600 dark:from-white dark:via-blue-400 dark:to-purple-400 bg-clip-text text-transparent">
              Get In Touch
            </h2>
            
            <p className="text-xl text-gray-600 dark:text-gray-400 mb-16 max-w-2xl mx-auto leading-relaxed">
              I'm currently looking for new opportunities. Whether you have a question or just want to say hi, 
              I'll do my best to get back to you!
            </p>

            <div className="grid md:grid-cols-2 gap-6 mb-12">
              <a 
                href="mailto:oleksandr.tataryn.dev@gmail.com" 
                className="contact-card group p-8 rounded-2xl bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm border border-gray-200/50 dark:border-gray-800/50 hover:border-blue-500/50 transition-all duration-500 text-left hover:shadow-2xl hover:shadow-blue-500/10 hover:-translate-y-2"
              >
                <Mail className="mb-4 text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform duration-300" size={28} />
                <div className="text-sm text-gray-600 dark:text-gray-400 mb-2 font-mono">EMAIL</div>
                <div className="font-medium text-lg group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors break-all">
                  oleksandr.tataryn.dev@gmail.com
                </div>
              </a>

              <a 
                href="tel:+34691160551" 
                className="contact-card group p-8 rounded-2xl bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm border border-gray-200/50 dark:border-gray-800/50 hover:border-purple-500/50 transition-all duration-500 text-left hover:shadow-2xl hover:shadow-purple-500/10 hover:-translate-y-2"
              >
                <Phone className="mb-4 text-purple-600 dark:text-purple-400 group-hover:scale-110 transition-transform duration-300" size={28} />
                <div className="text-sm text-gray-600 dark:text-gray-400 mb-2 font-mono">PHONE</div>
                <div className="font-medium text-lg group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors break-all flex items-center gap-2">
                  +34 691 160 551
                  <ExternalLink size={20} className="opacity-70 group-hover:opacity-100 transition" />
                </div>
              </a>
            </div>

            <div className="flex justify-center gap-4">
              {[
                { icon: Github, href: 'https://github.com/OleksandrTat', label: 'GitHub' },
                { icon: Linkedin, href: 'https://www.linkedin.com/in/oleksandr-t-998ba5360', label: 'LinkedIn' },
                { icon: Mail, href: 'mailto:oleksandr.tataryn.dev@gmail.com', label: 'Email' }
              ].map((social, i) => (
                <a 
                  key={i}
                  href={social.href}
                  target={social.icon !== Mail ? "_blank" : undefined}
                  rel={social.icon !== Mail ? "noopener noreferrer" : undefined}
                  className="flex items-center gap-2 px-6 py-3 border border-gray-300 dark:border-gray-800 rounded-xl hover:border-blue-600 dark:hover:border-blue-400 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-blue-500/20 group"
                >
                  <social.icon size={18} className="group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors" />
                  <span className="text-sm font-medium">{social.label}</span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Footer */}
        {/* Ukrainian Themed Footer */}
<footer className="mt-40 relative">
  {/* Subtle Ukrainian gradient glow */}
  <div className="absolute inset-0 bg-gradient-to-t from-yellow-400/5 via-transparent to-blue-500/5 pointer-events-none blur-2xl"></div>

  <div className="relative border-t border-white/10 dark:border-white/5 bg-white/20 dark:bg-white/10 backdrop-blur-2xl shadow-xl shadow-black/5 rounded-t-3xl">
    <div className="max-w-7xl mx-auto px-8 py-16">

      <div className="grid md:grid-cols-3 gap-12">

        {/* Brand */}
        <div className="space-y-5">
          <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-500 to-yellow-400 bg-clip-text text-transparent">
            Oleksandr Tataryn
          </h2>

          <p className="text-sm text-gray-700 dark:text-gray-300 max-w-sm leading-relaxed">
            Frontend Developer. Building clean interfaces, refined user journeys, 
            and modern, performant digital experiences.
          </p>

          {/* Minimal UA Identity */}
          <div className="flex items-center gap-2 pt-1">
            <div className="w-5 h-5 rounded-full overflow-hidden shadow ring-1 ring-gray-300 dark:ring-gray-600">
              <div className="w-full h-1/2 bg-blue-600"></div>
              <div className="w-full h-1/2 bg-yellow-400"></div>
            </div>
            <span className="text-xs text-gray-600 dark:text-gray-400">Ukrainian Developer</span>
          </div>
        </div>

        {/* Navigation */}
        <div>
          <h4 className="text-sm uppercase tracking-wide text-gray-700 dark:text-gray-300 mb-4 font-semibold">
            Navigation
          </h4>
          <ul className="space-y-2 text-gray-700 dark:text-gray-300 text-sm">
            <li><a className="hover:text-blue-600 dark:hover:text-blue-400 transition" href="#about">About</a></li>
            <li><a className="hover:text-blue-600 dark:hover:text-blue-400 transition" href="#skills">Skills</a></li>
            <li><a className="hover:text-blue-600 dark:hover:text-blue-400 transition" href="#projects">Projects</a></li>
            <li><a className="hover:text-blue-600 dark:hover:text-blue-400 transition" href="#contact">Contact</a></li>
          </ul>
        </div>

        {/* Contacts */}
        <div>
          <h4 className="text-sm uppercase tracking-wide text-gray-700 dark:text-gray-300 mb-4 font-semibold">
            Contacts
          </h4>
          <ul className="space-y-3 text-gray-700 dark:text-gray-300 text-sm">
            <li>
              <a href="mailto:oleksandr.tataryn.dev@gmail.com" className="hover:text-blue-600 dark:hover:text-blue-400 transition">
                oleksandr.tataryn.dev@gmail.com
              </a>
            </li>
            <li>
              <a href="https://github.com/OleksandrTat" target="_blank" className="hover:text-blue-600 dark:hover:text-blue-400 transition">
                GitHub
              </a>
            </li>
            <li>
              <a href="https://www.linkedin.com/in/oleksandr-t-998ba5360" target="_blank" className="hover:text-blue-600 dark:hover:text-blue-400 transition">
                LinkedIn
              </a>
            </li>
          </ul>
        </div>

      </div>

      {/* Bottom */}
      <div className="mt-16 pt-8 border-t border-white/10 dark:border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
        <p className="text-xs text-gray-600 dark:text-gray-400">
          © {new Date().getFullYear()} Oleksandr Tataryn. All rights reserved.
        </p>

        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-600 dark:text-gray-400">
            Made in Ukraine
          </span>
          <div className="w-6 h-4 rounded-md ring-1 ring-gray-400/40 overflow-hidden">
            <div className="h-1/2 bg-blue-600"></div>
            <div className="h-1/2 bg-yellow-400"></div>
          </div>
        </div>
      </div>

    </div>
  </div>
</footer>



      </div>
    </div>
  );
}