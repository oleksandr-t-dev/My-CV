'use client';

import React, { useState, useEffect, useRef } from 'react';
import { 
  Moon, Sun, Mail, Github, Linkedin, Phone, Download, 
  ArrowRight, ExternalLink, Menu, Palette, 
  Zap, Sparkles, Rocket, ChevronRight, Star,
  Layers, Figma, Code
} from 'lucide-react';
import { motion, useScroll, useTransform, AnimatePresence, useInView } from 'framer-motion';
import { useSpring as fmUseSpring } from 'framer-motion';

// Custom cursor component
const CustomCursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [hidden, setHidden] = useState(false);
  const [clicked, setClicked] = useState(false);
  
  useEffect(() => {
    const move = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };
    
    const leave = () => setHidden(true);
    const enter = () => setHidden(false);
    const down = () => setClicked(true);
    const up = () => setClicked(false);
    
    window.addEventListener('mousemove', move);
    window.addEventListener('mouseleave', leave);
    window.addEventListener('mouseenter', enter);
    window.addEventListener('mousedown', down);
    window.addEventListener('mouseup', up);
    
    return () => {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mouseleave', leave);
      window.removeEventListener('mouseenter', enter);
      window.removeEventListener('mousedown', down);
      window.removeEventListener('mouseup', up);
    };
  }, []);
  
  return (
    <motion.div
      className="fixed pointer-events-none z-[9999] mix-blend-difference"
      animate={{
        x: position.x - 8,
        y: position.y - 8,
        scale: clicked ? 0.8 : 1,
        opacity: hidden ? 0 : 1
      }}
      transition={{ type: "spring", mass: 0.1 }}
    >
      <div className="w-4 h-4 border border-white rounded-full backdrop-blur-sm" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 border border-white/20 rounded-full" />
    </motion.div>
  );
};

// Floating background elements
const FloatingElements = () => {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Animated gradient orbs */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full"
        animate={{
          x: [0, 30, 0],
          y: [0, -30, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear"
        }}
        style={{
          background: 'radial-gradient(circle at 30% 30%, rgba(59, 130, 246, 0.15) 0%, transparent 70%)',
          filter: 'blur(60px)'
        }}
      />
      
      <motion.div
        className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full"
        animate={{
          x: [0, -20, 0],
          y: [0, 20, 0],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "linear"
        }}
        style={{
          background: 'radial-gradient(circle at 70% 70%, rgba(168, 85, 247, 0.1) 0%, transparent 70%)',
          filter: 'blur(60px)'
        }}
      />
      
      {/* Floating shapes */}
      <motion.div
        className="absolute top-1/3 right-20 w-4 h-4 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500"
        animate={{
          y: [0, -40, 0],
          rotate: 360,
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      
      <motion.div
        className="absolute bottom-1/3 left-20 w-6 h-6 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500"
        animate={{
          y: [0, 40, 0],
          rotate: -360,
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
    </div>
  );
};

// Glassmorphism card component
const GlassCard = ({ children, className = "", hover = true }) => {
  return (
    <motion.div
      className={`
        relative rounded-3xl backdrop-blur-xl 
        bg-gradient-to-br from-white/5 to-white/2
        border border-white/10
        shadow-2xl shadow-black/20
        overflow-hidden
        ${className}
      `}
      whileHover={hover ? { 
        y: -8, 
        borderColor: 'rgba(59, 130, 246, 0.3)',
        boxShadow: '0 20px 40px rgba(59, 130, 246, 0.1)'
      } : {}}
      transition={{ duration: 0.3 }}
    >
      {/* Subtle inner glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-transparent to-purple-500/5 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/5 via-transparent to-transparent pointer-events-none" />
      
      <div className="relative z-10">
        {children}
      </div>
    </motion.div>
  );
};

// Glowing button component
const GlowButton = ({ children, icon: Icon, variant = 'primary', className = "", ...props }) => {
  const variants = {
    primary: 'bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 hover:shadow-[0_0_40px_rgba(59,130,246,0.4)]',
    secondary: 'bg-white/10 hover:bg-white/20 hover:shadow-[0_0_30px_rgba(255,255,255,0.2)]',
    outline: 'border border-white/20 hover:border-blue-500/50 hover:shadow-[0_0_30px_rgba(59,130,246,0.3)]'
  };
  
  return (
    <motion.button
      className={`
        relative px-8 py-4 rounded-xl font-medium
        transition-all duration-300
        ${variants[variant]}
        ${className}
      `}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      {...props}
    >
      <span className="flex items-center justify-center gap-3">
        {Icon && <Icon size={20} />}
        {children}
      </span>
      
      {/* Glow effect */}
      <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-600/20 via-purple-600/20 to-pink-600/20 blur-xl opacity-0 hover:opacity-100 transition-opacity duration-300 -z-10" />
    </motion.button>
  );
};

export default function Portfolio() {
  const [darkMode, setDarkMode] = useState(true);
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  
  const { scrollYProgress } = useScroll();
  const heroRef = useRef(null);
  
  // Scroll progress for navigation
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      const sections = ['home', 'about', 'skills', 'projects', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      
      if (current) setActiveSection(current);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  // Scroll indicator animation
  const scaleX = fmUseSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });
  
  const NavLink = ({ href, children, mobile = false }) => {
    const isActive = activeSection === href.slice(1);
    
    return (
      <motion.a
        href={href}
        onClick={() => mobile && setMobileMenuOpen(false)}
        className={`
          relative font-medium tracking-wider
          ${mobile ? 'text-2xl py-4' : 'text-sm'}
          transition-all duration-300
          ${isActive 
            ? 'text-white' 
            : 'text-gray-400 hover:text-white'
          }
        `}
        whileHover={{ x: 5 }}
      >
        {children}
        
        {/* Animated underline */}
        {isActive && (
          <motion.div
            className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
            layoutId="underline"
          />
        )}
        
        {/* Hover glow effect */}
        {!isActive && (
          <div className="absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-300">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 blur-sm" />
          </div>
        )}
      </motion.a>
    );
  };
  
  const SectionTitle = ({ number, title, subtitle }) => {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, amount: 0.25 });
    const variants = {
      hidden: { opacity: 0, y: 20 },
      visible: { opacity: 1, y: 0 }
    };
    
    return (
      <div className="mb-16" ref={ref}>
        <motion.div
          variants={variants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-4 mb-4"
        >
          <span className="text-blue-500 font-mono text-lg tracking-widest">
            {number}.
          </span>
          <h2 className="text-5xl md:text-7xl font-bold tracking-tight">
            <span className="bg-gradient-to-r from-white via-blue-100 to-purple-100 bg-clip-text text-transparent">
              {title}
            </span>
          </h2>
        </motion.div>
        {subtitle && (
          <p className="text-xl text-gray-400 max-w-2xl leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
    );
  };
  
  const SkillCard = ({ icon: Icon, title, description, color = 'blue', index }) => {
    const colorMap = {
      blue: 'from-blue-500 to-cyan-500',
      purple: 'from-purple-500 to-pink-500',
      green: 'from-emerald-500 to-teal-500',
      orange: 'from-orange-500 to-amber-500'
    };
    
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, amount: 0.25 });
    const variants = {
      hidden: { opacity: 0, y: 30 },
      visible: { opacity: 1, y: 0 }
    };
    
    return (
      <motion.div
        ref={ref}
        variants={variants}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
        transition={{ delay: index * 0.1 }}
        className="relative group"
      >
        <GlassCard className="p-8 h-full">
          {/* Gradient corner accent */}
          <div className={`
            absolute top-0 right-0 w-20 h-20 
            bg-gradient-to-br ${colorMap[color]}
            rounded-full opacity-10 blur-xl
            group-hover:opacity-20 transition-opacity duration-500
          `} />
          
          <div className={`
            w-14 h-14 rounded-xl mb-6
            bg-gradient-to-br ${colorMap[color]}
            flex items-center justify-center
            shadow-lg shadow-current/20
          `}>
            <Icon className="text-white" size={24} />
          </div>
          
          <h3 className="text-xl font-bold mb-3 text-white">
            {title}
          </h3>
          
          <p className="text-gray-400 leading-relaxed">
            {description}
          </p>
          
          {/* Hover effect line */}
          <div className={`
            absolute bottom-0 left-0 h-0.5
            bg-gradient-to-r ${colorMap[color]}
            transform origin-left scale-x-0 group-hover:scale-x-100
            transition-transform duration-500
          `} />
        </GlassCard>
      </motion.div>
    );
  };
  
  const ProjectCard = ({ title, description, technologies, featured, delay }) => {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, amount: 0.25 });
    const variants = {
      hidden: { opacity: 0, y: 40 },
      visible: { opacity: 1, y: 0 }
    };

    return (
      <motion.div
        ref={ref}
        variants={variants}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
        transition={{ delay: delay * 0.1 }}
        className="relative group"
      >
        <GlassCard className="overflow-visible">
          <div className="p-8">
            <div className="flex items-start justify-between mb-6">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  {featured && (
                    <span className="px-4 py-1.5 bg-gradient-to-r from-blue-600/20 to-purple-600/20 border border-blue-500/30 text-blue-400 rounded-full text-sm font-mono flex items-center gap-2">
                      <Star size={12} />
                      FEATURED
                    </span>
                  )}
                </div>
                
                <h3 className="text-3xl font-bold mb-4 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                  {title}
                </h3>
              </div>
              
              <motion.div
                className="opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                whileHover={{ rotate: 45 }}
              >
                <ExternalLink className="text-gray-500" size={20} />
              </motion.div>
            </div>
            
            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
              {description}
            </p>
            
            <div className="flex flex-wrap gap-3">
              {technologies.map((tech, i) => (
                <span
                  key={i}
                  className="px-4 py-2 text-sm font-mono bg-white/5 border border-white/10 rounded-lg text-gray-300 hover:border-blue-500/50 hover:text-white transition-all duration-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </GlassCard>
      </motion.div>
    );
  };

  const socialLinks = [
    { icon: Github, url: "https://github.com/OleksandrTat" },
    { icon: Linkedin, url: "https://www.linkedin.com/in/oleksandr-t" },
    { icon: Mail, url: "mailto:oleksandr.tataryn.dev@gmail.com" }
  ];
  
  return (
    <div className={darkMode ? 'dark text-white' : ''}>
      {/* Background gradient */}
      <div className="fixed inset-0 bg-gradient-to-br from-gray-950 via-black to-gray-950 z-[-2]" />
      
      {/* Animated grid background */}
      <div className="fixed inset-0 z-[-1] opacity-20">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(rgba(59, 130, 246, 0.1) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(59, 130, 246, 0.1) 1px, transparent 1px)`,
          backgroundSize: '50px 50px',
          maskImage: 'radial-gradient(circle at center, black, transparent 80%)'
        }} />
      </div>
      
      <FloatingElements />
      <CustomCursor />
      
      {/* Scroll progress bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 z-50 origin-left"
        style={{ scaleX }}
      />
      
      {/* Navigation */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`
          fixed top-0 left-0 right-0 z-40
          transition-all duration-500
          ${isScrolled 
            ? 'py-4 bg-black/20 backdrop-blur-xl border-b border-white/10' 
            : 'py-6'
          }
        `}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-3"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center">
                <Rocket className="text-white" size={20} />
              </div>
              <span className="text-xl font-bold tracking-tighter bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                O.TATARYN
              </span>
            </motion.div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              {['home', 'about', 'skills', 'projects', 'contact'].map((section) => (
                <NavLink key={section} href={`#${section}`}>
                  {section.charAt(0).toUpperCase() + section.slice(1)}
                </NavLink>
              ))}
              
              {/* Theme toggle */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setDarkMode(!darkMode)}
                className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:border-blue-500/50 transition-colors"
              >
                {darkMode ? <Sun size={18} /> : <Moon size={18} />}
              </motion.button>
            </div>
            
            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center"
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
        
        {/* Mobile Navigation */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="md:hidden mt-4 pt-4 border-t border-white/10"
            >
              <div className="flex flex-col gap-4">
                {['home', 'about', 'skills', 'projects', 'contact'].map((section) => (
                  <NavLink key={section} href={`#${section}`} mobile>
                    {section.charAt(0).toUpperCase() + section.slice(1)}
                  </NavLink>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
      
      {/* Hero Section */}
      <section id="home" ref={heroRef} className="min-h-screen flex items-center justify-center px-6 pt-20">
        <div className="max-w-7xl w-full">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            {/* Pre-title */}
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-3 mb-8 px-6 py-2 rounded-full bg-gradient-to-r from-blue-600/10 to-purple-600/10 border border-blue-500/20"
            >
              <Sparkles size={14} className="text-blue-400" />
              <span className="text-sm font-mono tracking-widest text-blue-400">
                PREMIUM WEB DEVELOPER
              </span>
            </motion.div>
            
            {/* Main title */}
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold mb-6 tracking-tighter">
              <span className="block bg-gradient-to-r from-white via-blue-100 to-purple-100 bg-clip-text text-transparent">
                OLEKSANDR
              </span>
              <span className="block bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                TATARYN
              </span>
            </h1>
            
            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-2xl md:text-3xl text-gray-400 mb-12 max-w-3xl mx-auto leading-relaxed"
            >
              Crafting <span className="text-blue-400">cinematic</span> digital experiences with{" "}
              <span className="text-purple-400">modern</span> front-end architecture
            </motion.p>
            
            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-wrap gap-4 justify-center mb-12"
            >
              <GlowButton 
                icon={ArrowRight}
                variant="primary"
                className="min-w-[200px]"
                onClick={() => {
                  document.getElementById('contact')?.scrollIntoView({
                    behavior: 'smooth'
                  });
                }}
              >
                Start Project
              </GlowButton>

              
              <GlowButton 
                icon={Download} 
                variant="secondary" 
                className="min-w-[200px]"
                onClick={() => {
                  window.open('/CV.pdf', '_blank');
                }}
              >
                Download CV
              </GlowButton>
            </motion.div>
            
            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="flex justify-center gap-4"
            >
              {socialLinks.map(({ icon: Icon, url }, i) => (
                <motion.a
                  key={i}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:border-blue-500/50 hover:bg-blue-500/10 transition-all duration-300 group"
                >
                  <Icon className="text-gray-400 group-hover:text-white transition-colors" size={20} />
                </motion.a>
              ))}

            </motion.div>
          </motion.div>
        </div>
      </section>
      
      {/* About Section */}
      <section id="about" className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <SectionTitle 
            number="01"
            title="About Me"
            subtitle="A passionate developer focused on creating premium digital experiences with cutting-edge technologies"
          />
          
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Left column */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <GlassCard className="p-8">
                <h3 className="text-2xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  Philosophy
                </h3>
                <div className="space-y-4 text-gray-300">
                  <p className="leading-relaxed">
                    I believe in creating digital experiences that are not just functional, but 
                    <span className="text-blue-400"> cinematic</span> and <span className="text-purple-400">emotionally resonant</span>. 
                    Every pixel, every interaction, every animation should tell a story.
                  </p>
                  <p className="leading-relaxed">
                    With a background in both design and development, I bridge the gap between 
                    <span className="text-cyan-400"> visual elegance</span> and <span className="text-green-400">technical excellence</span>.
                  </p>
                </div>
              </GlassCard>
              
              <GlassCard className="p-8">
                <h3 className="text-2xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                  Education
                </h3>
                <div className="space-y-6">
                  {[
                    { years: '2024 - 2026', school: 'iFP Hospitalet', degree: 'Degree - Web Application Development' },
                    { years: '2020 - 2023', school: 'IT STEP Academy', degree: 'Curs - Fundamental IT Technologies' }
                  ].map((edu, i) => (
                    <div key={i} className="flex items-start gap-4">
                      <div className="w-3 h-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 mt-2" />
                      <div>
                        <div className="text-blue-400 font-mono text-sm mb-1">{edu.years}</div>
                        <div className="font-bold text-lg mb-1">{edu.school}</div>
                        <div className="text-gray-400">{edu.degree}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </GlassCard>
            </motion.div>
            
            {/* Right column */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <GlassCard className="p-8">
                <h3 className="text-2xl font-bold mb-8 bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                  Technical Focus
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  {['React Ecosystem', 'TypeScript', 'JavaScript', 'HTML', 'Tailwind', 'GSAP'].map((tech, i) => (
                    <div key={i} className="flex items-center gap-3 p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
                      <ChevronRight size={16} className="text-blue-400" />
                      <span className="text-sm">{tech}</span>
                    </div>
                  ))}
                </div>
              </GlassCard>
              
              <GlassCard className="p-8">
                <h3 className="text-2xl font-bold mb-6 bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
                  Languages
                </h3>
                <div className="space-y-6">
                  {[
                    { language: 'Ukrainian', level: 'Native', width: '100%' },
                    { language: 'Spanish', level: 'Professional', width: '85%' },
                    { language: 'Crafted with precision in React & Next.js', level: 'Fluent', width: '70%' }
                  ].map((lang, i) => (
                    <div key={i}>
                      <div className="flex justify-between mb-2">
                        <span className="font-medium">{lang.language}</span>
                        <span className="text-purple-400 font-mono">{lang.level}</span>
                      </div>
                      <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: lang.width }}
                          viewport={{ once: true, amount: 0.5 }}
                          transition={{ duration: 1, delay: i * 0.2 }}
                          className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </GlassCard>
            </motion.div>
          </div>
        </div>
      </section>
      
      {/* Skills Section */}
      <section id="skills" className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <SectionTitle 
            number="02"
            title="Expertise"
            subtitle="Specialized skills that deliver premium results"
          />
          
          {/* Skill Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {[
              { icon: Code, title: 'Frontend Architecture', description: 'Modern React patterns, state management, and performance optimization', color: 'blue' },
              { icon: Palette, title: 'UI/UX Design', description: 'Creating intuitive interfaces with attention to detail and user psychology', color: 'purple' },
              { icon: Zap, title: 'Performance', description: 'Optimizing for speed, efficiency, and smooth 60fps animations', color: 'green' },
              { icon: Layers, title: 'Full-Stack', description: 'End-to-end development with modern backend technologies', color: 'orange' }
            ].map((skill, i) => (
              <SkillCard key={i} index={i} {...skill} />
            ))}
          </div>
          
          {/* Tech Stack */}
          <GlassCard className="p-8">
            <h3 className="text-2xl font-bold mb-8 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Technology Stack
            </h3>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { title: 'Frontend', techs: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'Framer Motion', 'Three.js', 'HTML', 'CSS', 'JS', 'GSAP'] },
                { title: 'Backend', techs: ['Node.js', 'SQL', 'PHP'] },
                { title: 'Tools', techs: ['Git', 'Figma', 'Vercel', 'VS Code'] }
              ].map((category, i) => (
                <div key={i}>
                  <h4 className="text-lg font-bold mb-4 text-blue-400">{category.title}</h4>
                  <div className="flex flex-wrap gap-3">
                    {category.techs.map((tech, j) => (
                      <span
                        key={j}
                        className="px-3 py-1.5 text-sm bg-white/5 rounded-lg border border-white/10 hover:border-blue-500/50 hover:text-white transition-all duration-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </section>
      
      {/* Projects Section */}
      <section id="projects" className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <SectionTitle 
            number="03"
            title="Featured Work"
            subtitle="Premium projects showcasing modern front-end architecture"
          />
          
          <div className="space-y-12">
            {[
              {
              title: 'Svitlytsia Maystra',
              description: 'A premium e-commerce platform with cinematic product presentations, real-time inventory management, and immersive 3D product visualization.',
              technologies: ['HTML', 'CSS', 'JS', 'Bootstrap', 'Figma'],
              featured: true,
              href: "https://oleksandrtat.github.io/Svitlytsia-Maystra/index_en.html"
              }
            ].map((project, i) => (
              <a 
              key={i} 
              href={project.href} 
              target="_blank" 
              rel="noopener noreferrer"
              className="block"
              >
              <ProjectCard delay={i} {...project} />
              </a>
            ))}
          </div>
        </div>
      </section>
      
      {/* Contact Section */}
      <section id="contact" className="py-32 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <span className="text-blue-400 font-mono tracking-widest text-sm mb-4 block">
              04. LET'S CONNECT
            </span>
            
            <h2 className="text-6xl md:text-7xl font-bold mb-8">
              <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                Start Your Project
              </span>
            </h2>
            
            <p className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
              Ready to create something extraordinary? Let's discuss your vision and bring it to life with premium execution.
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {[
              { icon: Mail, title: 'Email', value: 'oleksandr.tataryn.dev@gmail.com', color: 'blue' },
              { icon: Phone, title: 'Phone', value: '+34 691 160 551', color: 'purple' },
              { icon: Github, title: 'GitHub', value: 'github.com/OleksandrTat', color: 'gray' },
              { icon: Linkedin, title: 'LinkedIn', value: 'https://www.linkedin.com/in/oleksandr-t', color: 'blue' }
            ].map((contact, i) => (
              <motion.a
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                href={
                  contact.title === 'Email'
                    ? 'mailto:' + contact.value
                    : contact.title === 'Phone'
                      ? 'tel:' + contact.value
                      : contact.title === 'GitHub'
                        ? 'https://github.com/OleksandrTat'
                        : contact.title === 'LinkedIn'
                          ? 'https://www.linkedin.com/in/oleksandr-t-998ba5360?utm_source=share_via&utm_content=profile&utm_medium=member_android'
                          : '#'
                }
                target="_blank"
                rel="noopener noreferrer"
                
                  
                className="block"
              >
                <GlassCard className="p-8 text-left group">
                  <div className={`w-12 h-12 rounded-xl mb-6 bg-gradient-to-br from-${contact.color}-500/20 to-${contact.color}-600/20 border border-${contact.color}-500/30 flex items-center justify-center`}>
                    <contact.icon className={`text-${contact.color}-400`} size={24} />
                  </div>
                  
                  <div className="text-sm text-gray-400 mb-2 font-mono">
                    {contact.title}
                  </div>
                  
                  <div className="font-medium text-lg group-hover:text-white transition-colors">
                    {contact.value}
                  </div>
                  
                  <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <ArrowRight className="text-gray-400" size={20} />
                  </div>
                </GlassCard>
              </motion.a>
            ))}
          </div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            <GlowButton 
              icon={Mail}
              variant="primary"
              className="w-full max-w-md mx-auto"
            >
              Send Message
            </GlowButton>
          </motion.div>
        </div>
      </section>
      
      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center">
                <Rocket className="text-white" size={20} />
              </div>
              <div>
                <div className="text-lg font-bold">Oleksandr Tataryn</div>
                <div className="text-sm text-gray-500">Premium Front-End Engineer</div>
              </div>
            </div>
            
            <div className="text-center text-gray-500 text-sm">
              © {new Date().getFullYear()} All rights reserved.
              <br />
              Desde Ucrania, con pasión y dedicación.
            </div>
            
            <div className="flex items-center gap-4">
              <div className="text-sm text-gray-500">Connect:</div>
              <div className="flex gap-3">
              {socialLinks.map(({ icon: Icon, url }, i) => (
                <a 
                  key={i} 
                  href={url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <Icon size={20} />
                </a>
              ))}

              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}