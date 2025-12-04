"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  Moon,
  Sun,
  Mail,
  Github,
  Linkedin,
  Phone,
  Download,
  ArrowRight,
  ExternalLink,
  Menu,
  Palette,
  Zap,
  Sparkles,
  Rocket,
  ChevronRight,
  Star,
  Layers,
  Code,
} from "lucide-react";
import { motion, useScroll, AnimatePresence, useInView } from "framer-motion";
import { useSpring as fmUseSpring } from "framer-motion";

// NOTE
// This single-file component implements a robust dark / light theme switch.
// Strategy:
// - A single `darkMode` state toggles a `data-theme` attribute on <html>
// - A small helper `cx(dark, light)` returns the correct utility classes for the current theme
// - Light-mode color palette is chosen to be soft and accessible (slate text, warm borders, soft card backgrounds)
// - The rest of the layout, animation and behaviour from your original file is preserved.

// ---------- Helper hooks / utils ----------
const useThemeAttribute = (darkMode: boolean) => {
  useEffect(() => {
    const attr = darkMode ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", attr);
    // also keep tailwind 'dark' class for any tailwind dark: utilities
    if (darkMode) document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");
  }, [darkMode]);
};

// Custom cursor component
const CustomCursor: React.FC<{ darkMode: boolean }> = ({ darkMode }) => {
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

    window.addEventListener("mousemove", move);
    window.addEventListener("mouseleave", leave);
    window.addEventListener("mouseenter", enter);
    window.addEventListener("mousedown", down);
    window.addEventListener("mouseup", up);

    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseleave", leave);
      window.removeEventListener("mouseenter", enter);
      window.removeEventListener("mousedown", down);
      window.removeEventListener("mouseup", up);
    };
  }, []);

  return (
    <motion.div
      className="fixed pointer-events-none z-[9999] mix-blend-difference"
      animate={{
        x: position.x - 8,
        y: position.y - 8,
        scale: clicked ? 0.8 : 1,
        opacity: hidden ? 0 : 1,
      }}
      transition={{ type: "spring", mass: 0.1 }}
    >
      <div
        className={`w-4 h-4 border rounded-full backdrop-blur-sm ${
          darkMode ? "border-white" : "border-slate-700"
        }`}
      />
      <div
        className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full ${
          darkMode ? "border-white/20" : "border-slate-700/20"
        }`}
      />
    </motion.div>
  );
};

// Floating background elements (subtle differences per theme)
const FloatingElements: React.FC<{ darkMode: boolean }> = ({ darkMode }) => {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      <motion.div
        className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full"
        animate={{ x: [0, 30, 0], y: [0, -30, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        style={{
          background: darkMode
            ? "radial-gradient(circle at 30% 30%, rgba(59,130,246,0.15) 0%, transparent 70%)"
            : "radial-gradient(circle at 30% 30%, rgba(14,165,233,0.08) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />

      <motion.div
        className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full"
        animate={{ x: [0, -20, 0], y: [0, 20, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        style={{
          background: darkMode
            ? "radial-gradient(circle at 70% 70%, rgba(168,85,247,0.1) 0%, transparent 70%)"
            : "radial-gradient(circle at 70% 70%, rgba(168,85,247,0.06) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />

      <motion.div
        className="absolute top-1/3 right-20 w-4 h-4 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500"
        animate={{ y: [0, -40, 0], rotate: 360 }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className="absolute bottom-1/3 left-20 w-6 h-6 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500"
        animate={{ y: [0, 40, 0], rotate: -360 }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
};

// Glassmorphism card component (uses cx to alter visuals per theme)
const GlassCard: React.FC<{ children?: React.ReactNode; className?: string; hover?: boolean; darkMode?: boolean }> = ({
  children,
  className = "",
  hover = true,
  darkMode = true,
}) => {
  return (
    <motion.div
      className={`relative rounded-3xl backdrop-blur-xl overflow-hidden ${className} transition-all`}
      whileHover={hover ? { y: -8 } : {}}
      transition={{ duration: 0.3 }}
      style={
        darkMode
          ? {
              background: "linear-gradient(135deg, rgba(255,255,255,0.03), rgba(255,255,255,0.02))",
              border: "1px solid rgba(255,255,255,0.08)",
              boxShadow: "0 10px 30px rgba(0,0,0,0.25)",
            }
          : {
              background: "linear-gradient(180deg, rgba(255,255,255,0.9), rgba(248,250,252,0.9))",
              border: "1px solid rgba(15,23,42,0.06)",
              boxShadow: "0 8px 20px rgba(2,6,23,0.04)",
            }
      }
    >
      <div className="absolute inset-0 pointer-events-none" />
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
};

// Glowing button component
const GlowButton: React.FC<any> = ({
  children,
  icon: Icon,
  variant = "primary",
  className = "",
  darkMode = true,
  ...props
}) => {
  const variants: any = {
    primary: darkMode
      ? "bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white"
      : "bg-gradient-to-r from-sky-500 via-indigo-500 to-purple-500 text-white",

    secondary: darkMode
      ? "bg-white/10 text-white"
      : "bg-slate-200 text-slate-900",

    outline: darkMode
      ? "border border-white/20 text-white"
      : "border border-slate-300 text-slate-900",
  };

  return (
    <motion.button
      className={`relative px-8 py-4 rounded-xl font-medium transition-all duration-300 ${variants[variant]} ${className}`}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      {...props}
    >
      <span className="flex items-center justify-center gap-3">
        {Icon && <Icon size={20} />}
        {children}
      </span>
    </motion.button>
  );
};


export default function Portfolio() {
  const [darkMode, setDarkMode] = useState(true);
  useThemeAttribute(darkMode);

  // small helper to switch class strings based on theme
  const cx = (dark: string, light: string) => (darkMode ? dark : light);

  const [activeSection, setActiveSection] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const { scrollYProgress } = useScroll();
  const heroRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      const sections = ["home", "about", "skills", "projects", "contact"];
      const current = sections.find((section) => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 120 && rect.bottom >= 120;
        }
        return false;
      });

      if (current) setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scaleX = fmUseSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  const NavLink: React.FC<{ href: string; children?: React.ReactNode; mobile?: boolean }> = ({ href, children, mobile = false }) => {
    const isActive = activeSection === href.slice(1);
    return (
      <motion.a
        href={href}
        onClick={() => mobile && setMobileMenuOpen(false)}
        className={`relative font-medium tracking-wider ${mobile ? "text-2xl py-4" : "text-sm"} transition-all duration-300 ${
          isActive ? cx("text-white", "text-slate-900") : cx("text-gray-400 hover:text-white", "text-slate-600 hover:text-slate-900")
        }`}
        whileHover={{ x: 5 }}
      >
        {children}
        {isActive && <motion.div className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full" layoutId="underline" />}
      </motion.a>
    );
  };

  const SectionTitle: React.FC<{ number: string; title: string; subtitle?: string }> = ({ number, title, subtitle }) => {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, amount: 0.25 });
    const variants = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } };

    return (
      <div className="mb-16" ref={ref as any}>
        <motion.div variants={variants} initial="hidden" animate={inView ? "visible" : "hidden"} transition={{ duration: 0.5 }} className="flex items-center gap-4 mb-4">
          <span className={"font-mono text-lg tracking-widest " + cx("text-blue-400", "text-sky-600")}>{number}.</span>
          <h2 className="text-5xl md:text-7xl font-bold tracking-tight">
            <span
              className={
                cx(
                  "bg-gradient-to-r from-white via-blue-100 to-purple-100",
                  "bg-gradient-to-r from-slate-900 via-sky-600 to-indigo-600"
                ) + " bg-clip-text text-transparent"
              }
            >
              {title}
            </span>
          </h2>

        </motion.div>
        {subtitle && <p className={"text-xl max-w-2xl leading-relaxed " + cx("text-gray-400", "text-slate-600")}>{subtitle}</p>}
      </div>
    );
  };

  const SkillCard: React.FC<{ icon: any; title: string; description: string; color?: string; index: number }> = ({ icon: Icon, title, description, color = "blue", index }) => {
    const colorMap: Record<string, string> = {
      blue: "from-blue-500 to-cyan-500",
      purple: "from-purple-500 to-pink-500",
      green: "from-emerald-500 to-teal-500",
      orange: "from-orange-500 to-amber-500",
    };

    const ref = useRef(null);
    const inView = useInView(ref, { once: true, amount: 0.25 });
    const variants = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } };

    return (
      <motion.div ref={ref as any} variants={variants} initial="hidden" animate={inView ? "visible" : "hidden"} transition={{ delay: index * 0.1 }} className="relative group">
        <GlassCard className="p-8 h-full" darkMode={darkMode}>
          <div className={`absolute top-0 right-0 w-20 h-20 ${colorMap[color]} rounded-full opacity-10 blur-xl group-hover:opacity-20 transition-opacity duration-500`} />

          <div className={`w-14 h-14 rounded-xl mb-6 ${colorMap[color]} flex items-center justify-center shadow-lg`}> 
            <Icon className={cx('text-white','text-gray-900')} size={20} />
          </div>

          <h3 className={"text-xl font-bold mb-3 " + cx("text-white", "text-slate-900")}>{title}</h3>

          <p className={"leading-relaxed " + cx("text-gray-400", "text-slate-600")}>{description}</p>

          <div className={`absolute bottom-0 left-0 h-0.5 bg-gradient-to-r ${colorMap[color]} transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500`} />
        </GlassCard>
      </motion.div>
    );
  };

  const ProjectCard: React.FC<{ title: string; description: string; technologies: string[]; featured?: boolean; delay?: number }> = ({ title, description, technologies, featured, delay = 0 }) => {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, amount: 0.25 });
    const variants = { hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0 } };

    return (
      <motion.div ref={ref as any} variants={variants} initial="hidden" animate={inView ? "visible" : "hidden"} transition={{ delay: delay * 0.1 }} className="relative group">
        <GlassCard className="overflow-visible p-0" darkMode={darkMode}>
          <div className="p-8">
            <div className="flex items-start justify-between mb-6">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  {featured && (
                    <span className={"px-4 py-1.5 " + cx("bg-gradient-to-r from-blue-600/20 to-purple-600/20 border border-blue-500/30 text-blue-400", "bg-slate-100 border border-slate-200 text-sky-600") + " rounded-full text-sm font-mono flex items-center gap-2"}>
                      <Star size={12} /> FEATURED
                    </span>
                  )}
                </div>

                <h3 className={"text-3xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-300 dark:from-white " + cx("", "")}>{title}</h3>
              </div>

              <motion.div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300" whileHover={{ rotate: 45 }}>
                <ExternalLink className={cx("text-gray-500", "text-slate-500")} size={20} />
              </motion.div>
            </div>

            <p className={"text-lg mb-8 leading-relaxed " + cx("text-gray-400", "text-slate-600")}>{description}</p>

            <div className="flex flex-wrap gap-3">
              {technologies.map((tech, i) => (
                <span key={i} className={"px-4 py-2 text-sm font-mono rounded-lg " + cx("bg-white/5 border border-white/10 text-gray-300 hover:border-blue-500/50 hover:text-white","bg-slate-100 border border-slate-200 text-slate-700 hover:border-sky-500")}>{tech}</span>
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
    { icon: Mail, url: "mailto:oleksandr.tataryn.dev@gmail.com" },
  ];

  return (
    <div className={cx("dark text-white", "text-slate-900") + " min-h-screen relative"}>
      {/* lightweight theme CSS overrides live here: */}
      <style>{`
        :root[data-theme="light"] {
          --bg: #ffffff;
          --muted: #64748b; /* slate-500 */
          --card-bg: rgba(255,255,255,0.95);
          --border: rgba(15,23,42,0.06);
          --accent: linear-gradient(90deg,#0ea5e9,#7c3aed);
        }

        :root[data-theme="dark"] {
          --bg: #0b1020;
          --muted: rgba(148,163,184,0.9);
          --card-bg: rgba(255,255,255,0.02);
          --border: rgba(255,255,255,0.06);
          --accent: linear-gradient(90deg,#3b82f6,#8b5cf6,#ec4899);
        }

        /* small accessibility tweak for focus outlines */
        :focus { outline: 2px solid rgba(59,130,246,0.18); outline-offset: 2px; }
      `}</style>

      {/* Background */}
      <div className={"fixed inset-0 z-[-2] " + (darkMode ? "bg-gradient-to-br from-gray-950 via-black to-gray-950" : "bg-gradient-to-br from-white via-slate-50 to-white")} />

      {/* Subtle grid */}
      <div className={"fixed inset-0 z-[-1] opacity-20 " + (darkMode ? "" : "")}> 
        <div className="absolute inset-0" style={{ backgroundImage: `linear-gradient(rgba(59,130,246,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.06) 1px, transparent 1px)`, backgroundSize: '50px 50px' }} />
      </div>

      <FloatingElements darkMode={darkMode} />
      <CustomCursor darkMode={darkMode} />

      <motion.div className="fixed top-0 left-0 right-0 h-0.5 z-50 origin-left" style={{ scaleX }}>
        <div style={{ height: '100%', background: 'linear-gradient(90deg,#3b82f6,#8b5cf6,#ec4899)' }} />
      </motion.div>

      {/* Navigation */}
      <motion.nav initial={{ y: -100 }} animate={{ y: 0 }} className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${isScrolled ? cx('py-4 bg-black/20 backdrop-blur-xl border-b border-white/10', 'py-4 bg-white/60 backdrop-blur-sm border-b border-slate-200') : 'py-6'}`}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between">
            <motion.div whileHover={{ scale: 1.05 }} className="flex items-center gap-3">
              <div className={"w-10 h-10 rounded-xl flex items-center justify-center " + (darkMode ? "bg-gradient-to-br from-blue-600 to-purple-600" : "bg-gradient-to-br from-sky-500 to-indigo-500")}>
                <Rocket className="text-white" size={20} />
              </div>
              <span className={"text-xl font-bold tracking-tighter bg-clip-text text-transparent " + (darkMode ? "bg-gradient-to-r from-white to-gray-300" : "bg-gradient-to-r from-slate-900 to-slate-700")}>
                O.TATARYN
              </span>
            </motion.div>

            <div className="hidden md:flex items-center gap-8">
              {['home', 'about', 'skills', 'projects', 'contact'].map((section) => (
                <NavLink key={section} href={`#${section}`}>
                  {section.charAt(0).toUpperCase() + section.slice(1)}
                </NavLink>
              ))}

              <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={() => setDarkMode(!darkMode)} className={"w-10 h-10 rounded-xl flex items-center justify-center " + (darkMode ? "bg-white/5 border border-white/10" : "bg-slate-100 border border-slate-200")}>
                {darkMode ? <Sun size={18} /> : <Moon size={18} />}
              </motion.button>
            </div>

            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden w-10 h-10 rounded-xl flex items-center justify-center">
              <Menu size={20} />
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="md:hidden mt-4 pt-4 border-t border-white/10">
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

      {/* Hero */}
      <section id="home" ref={heroRef as any} className="min-h-screen flex items-center justify-center px-6 pt-20">
        <div className="max-w-7xl w-full">
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="text-center">
            <motion.div initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }} className={"inline-flex items-center gap-3 mb-8 px-6 py-2 rounded-full " + cx('bg-gradient-to-r from-blue-600/10 to-purple-600/10 border border-blue-500/20', 'bg-gradient-to-r from-sky-500/5 to-indigo-500/5 border border-slate-200') }>
              <Sparkles size={14} className={cx('text-blue-400', 'text-sky-600')} />
              <span className={"text-sm font-mono tracking-widest " + cx('text-blue-400','text-sky-600')}>PREMIUM WEB DEVELOPER</span>
            </motion.div>

            <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold mb-6 tracking-tighter">
              <span className={"block bg-clip-text text-transparent bg-gradient-to-r " + (darkMode ? "from-white via-blue-100 to-purple-100" : "from-slate-900 via-sky-600 to-indigo-600")}>OLEKSANDR</span>
              <span className={"block bg-clip-text text-transparent bg-gradient-to-r " + (darkMode ? "from-blue-500 via-purple-500 to-pink-500" : "from-sky-600 via-indigo-600 to-rose-500")}>TATARYN</span>
            </h1>

            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className={"text-2xl md:text-3xl mb-12 max-w-3xl mx-auto leading-relaxed " + cx('text-gray-400', 'text-slate-600')}>
              Crafting <span className={cx('text-blue-400','text-sky-600')}>cinematic</span> digital experiences with <span className={cx('text-purple-400','text-indigo-600')}>modern</span> front-end architecture
            </motion.p>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="flex flex-wrap gap-4 justify-center mb-12">
              <GlowButton icon={ArrowRight} variant="primary" className="min-w-[200px]" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
                Start Project
              </GlowButton>

              <GlowButton icon={Download} darkMode={darkMode} variant="secondary" className="min-w-[200px]" onClick={() => window.open('/CV.pdf', '_blank')}>
                Download CV
              </GlowButton>
            </motion.div>

            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }} className="flex justify-center gap-4">
              {socialLinks.map(({ icon: Icon, url }, i) => (
                <motion.a key={i} href={url} target="_blank" rel="noopener noreferrer" className={"w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 group " + cx('bg-white/5 border border-white/10 hover:border-blue-500/50 hover:bg-blue-500/10','bg-slate-100 border border-slate-200 hover:bg-slate-50')}>
                  <Icon className={cx('text-gray-400 group-hover:text-white','text-slate-700 group-hover:text-slate-900')} size={20} />
                </motion.a>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <SectionTitle number="01" title="About Me" subtitle="A passionate developer focused on creating premium digital experiences with cutting-edge technologies" />

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="space-y-8">
              <GlassCard className="p-8" darkMode={darkMode}>
                <h3 className={"text-2xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r " + (darkMode ? "from-blue-400 to-cyan-400" : "from-sky-600 to-cyan-500")}>
                  Philosophy
                </h3>
                <div className={"space-y-4 " + cx('text-gray-300','text-slate-700')}>
                  <p className="leading-relaxed">
                    I believe in creating digital experiences that are not just functional, but <span className={cx('text-blue-400','text-sky-600')}>cinematic</span> and <span className={cx('text-purple-400','text-indigo-600')}>emotionally resonant</span>. Every pixel, every interaction, every animation should tell a story.
                  </p>
                  <p className="leading-relaxed">
                    With a background in both design and development, I bridge the gap between <span className={cx('text-cyan-400','text-sky-600')}> visual elegance</span> and <span className={cx('text-green-400','text-emerald-600')}>technical excellence</span>.
                  </p>
                </div>
              </GlassCard>

              <GlassCard className="p-8" darkMode={darkMode}>
                <h3 className={"text-2xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r " + (darkMode ? "from-purple-400 to-pink-400" : "from-indigo-600 to-rose-500")}>
                  Education
                </h3>
                <div className="space-y-6">
                  {[
                    { years: '2024 - 2026', school: 'iFP Hospitalet', degree: 'Degree - Web Application Development' },
                    { years: '2020 - 2023', school: 'IT STEP Academy', degree: 'Curs - Fundamental IT Technologies' },
                  ].map((edu, i) => (
                    <div key={i} className="flex items-start gap-4">
                      <div className="w-3 h-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 mt-2" />
                      <div>
                        <div className={"font-mono text-sm mb-1 " + cx('text-blue-400','text-sky-600')}>{edu.years}</div>
                        <div className={"font-bold text-lg mb-1 " + cx('text-white','text-slate-900')}>{edu.school}</div>
                        <div className={"" + cx('text-gray-400','text-slate-600')}>{edu.degree}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </GlassCard>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="space-y-8">
              <GlassCard className="p-8" darkMode={darkMode}>
                <h3 className={"text-2xl font-bold mb-8 bg-clip-text text-transparent bg-gradient-to-r " + (darkMode ? "from-cyan-400 to-blue-400" : "from-sky-600 to-indigo-600")}>
                  Technical Focus
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  {['React Ecosystem', 'TypeScript', 'JavaScript', 'HTML', 'Tailwind', 'GSAP'].map((tech, i) => (
                    <div key={i} className={"flex items-center gap-3 p-3 rounded-lg transition-colors " + cx('bg-white/5 hover:bg-white/10','bg-slate-100 hover:bg-slate-50') }>
                      <ChevronRight size={16} className={cx('text-blue-400','text-sky-600')} />
                      <span className={cx('text-sm text-white','text-sm text-slate-800')}>{tech}</span>
                    </div>
                  ))}
                </div>
              </GlassCard>

              <GlassCard className="p-8" darkMode={darkMode}>
                <h3 className={"text-2xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r " + (darkMode ? "from-pink-400 to-purple-400" : "from-rose-500 to-indigo-600")}>
                  Languages
                </h3>
                <div className="space-y-6">
                  {[
                    { language: 'Ukrainian', level: 'Native', width: '100%' },
                    { language: 'Spanish', level: 'Professional', width: '85%' },
                    { language: 'English', level: 'Fluent', width: '70%' },
                  ].map((lang, i) => (
                    <div key={i}>
                      <div className="flex justify-between mb-2">
                        <span className={cx('font-medium text-white','font-medium text-slate-800')}>{lang.language}</span>
                        <span className={"font-mono " + cx('text-purple-400','text-indigo-600')}>{lang.level}</span>
                      </div>
                      <div className="h-1.5 rounded-full overflow-hidden" style={{ background: darkMode ? 'rgba(255,255,255,0.06)' : '#e6eef8' }}>
                        <motion.div initial={{ width: 0 }} whileInView={{ width: lang.width }} viewport={{ once: true, amount: 0.5 }} transition={{ duration: 1, delay: i * 0.2 }} className={"h-full rounded-full " + (darkMode ? 'bg-gradient-to-r from-purple-500 to-pink-500' : 'bg-gradient-to-r from-indigo-600 to-rose-500') } />
                      </div>
                    </div>
                  ))}
                </div>
              </GlassCard>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <SectionTitle number="02" title="Expertise" subtitle="Specialized skills that deliver premium results" />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {[
              { icon: Code, title: 'Frontend Architecture', description: 'Modern React patterns, state management, and performance optimization', color: 'blue' },
              { icon: Palette, title: 'UI/UX Design', description: 'Creating intuitive interfaces with attention to detail and user psychology', color: 'purple' },
              { icon: Zap, title: 'Performance', description: 'Optimizing for speed, efficiency, and smooth 60fps animations', color: 'green' },
              { icon: Layers, title: 'Full-Stack', description: 'End-to-end development with modern backend technologies', color: 'orange' },
            ].map((skill, i) => (
              <SkillCard key={i} index={i} {...skill} />
            ))}
          </div>

          <GlassCard className="p-8" darkMode={darkMode}>
            <h3 className={"text-2xl font-bold mb-8 bg-clip-text text-transparent bg-gradient-to-r " + (darkMode ? "from-white to-gray-300" : "from-slate-900 to-slate-700") }>
              Technology Stack
            </h3>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { title: 'Frontend', techs: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'Framer Motion', 'Three.js', 'HTML', 'CSS', 'JS', 'GSAP'] },
                { title: 'Backend', techs: ['Node.js', 'SQL', 'PHP'] },
                { title: 'Tools', techs: ['Git', 'Figma', 'Vercel', 'VS Code'] },
              ].map((category, i) => (
                <div key={i}>
                  <h4 className={"text-lg font-bold mb-4 " + cx('text-blue-400','text-sky-600')}>{category.title}</h4>
                  <div className="flex flex-wrap gap-3">
                    {category.techs.map((tech, j) => (
                      <span key={j} className={"px-3 py-1.5 text-sm rounded-lg " + cx('bg-white/5 border border-white/10','bg-slate-100 border border-slate-200')}>{tech}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <SectionTitle number="03" title="Featured Work" subtitle="Premium projects showcasing modern front-end architecture" />

          <div className="space-y-12">
            {[
              {
                title: 'Svitlytsia Maystra',
                description: 'A premium e-commerce platform with cinematic product presentations, real-time inventory management, and immersive 3D product visualization.',
                technologies: ['HTML', 'CSS', 'JS', 'Bootstrap', 'Figma'],
                featured: true,
                href: "https://oleksandrtat.github.io/Svitlytsia-Maystra/index_en.html",
              },
            ].map((project, i) => (
              <a key={i} href={project.href} target="_blank" rel="noopener noreferrer" className="block">
                <ProjectCard delay={i} {...project} />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-32 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} className="mb-16">
            <span className={"font-mono tracking-widest text-sm mb-4 block " + cx('text-blue-400','text-sky-600')}>04. LET'S CONNECT</span>

            <h2 className={"text-6xl md:text-7xl font-bold mb-8 " + cx('','')}>
              <span className={"bg-clip-text text-transparent bg-gradient-to-r " + (darkMode ? "from-blue-400 via-purple-400 to-pink-400" : "from-sky-600 via-indigo-600 to-rose-500")}>Start Your Project</span>
            </h2>

            <p className={"text-xl max-w-2xl mx-auto leading-relaxed " + cx('text-gray-400','text-slate-600')}>
              Ready to create something extraordinary? Let's discuss your vision and bring it to life with premium execution.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {[
              { icon: Mail, title: 'Email', value: 'oleksandr.tataryn.dev@gmail.com', color: 'blue' },
              { icon: Phone, title: 'Phone', value: '+34 691 160 551', color: 'purple' },
              { icon: Github, title: 'GitHub', value: 'github.com/OleksandrTat', color: 'gray' },
              { icon: Linkedin, title: 'LinkedIn', value: 'https://www.linkedin.com/in/oleksandr-t', color: 'blue' },
            ].map((contact, i) => (
              <motion.a key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} href={contact.title === 'Email' ? 'mailto:' + contact.value : contact.title === 'Phone' ? 'tel:' + contact.value : contact.title === 'GitHub' ? 'https://github.com/OleksandrTat' : 'https://www.linkedin.com/in/oleksandr-t-998ba5360?utm_source=share_via&utm_content=profile&utm_medium=member_android'} target="_blank" rel="noopener noreferrer" className="block">
                <GlassCard className="p-8 text-left group" darkMode={darkMode}>
                  <div className={"w-12 h-12 rounded-xl mb-6 flex items-center justify-center " + (darkMode ? `bg-gradient-to-br from-${contact.color}-500/20 to-${contact.color}-600/20 border border-${contact.color}-500/30` : 'bg-slate-100 border border-slate-200')}>
                    <contact.icon className={cx('text-'+contact.color+'-400','text-slate-700')} size={24} />
                  </div>

                  <div className={"text-sm mb-2 font-mono " + cx('text-gray-400','text-slate-600')}>{contact.title}</div>
                  <div className={"font-medium text-lg transition-colors " + cx('group-hover:text-white','group-hover:text-slate-900')}>{contact.value}</div>

                  <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <ArrowRight className={cx('text-gray-400','text-slate-600')} size={20} />
                  </div>
                </GlassCard>
              </motion.a>
            ))}
          </div>

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.4 }}>
            <GlowButton icon={Mail} variant="primary" className="w-full max-w-md mx-auto">Send Message</GlowButton>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className={"py-12 px-6 border-t " + cx('border-white/10','border-slate-200')}>
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className={"w-10 h-10 rounded-xl flex items-center justify-center " + (darkMode ? 'bg-gradient-to-br from-blue-600 to-purple-600' : 'bg-gradient-to-br from-sky-500 to-indigo-500')}>
                <Rocket className="text-white" size={20} />
              </div>
              <div>
                <div className={cx('text-lg font-bold','text-lg font-bold')}>Oleksandr Tataryn</div>
                <div className={"text-sm " + cx('text-gray-500','text-slate-500')}>Premium Front-End Engineer</div>
              </div>
            </div>

            <div className={"text-center text-sm " + cx('text-gray-500','text-slate-500')}>
              © {new Date().getFullYear()} All rights reserved.
              <br />Desde Ucrania, con pasión y dedicación.
            </div>

            <div className="flex items-center gap-4">
              <div className={"text-sm " + cx('text-gray-500','text-slate-500')}>Connect:</div>
              <div className="flex gap-3">
                {socialLinks.map(({ icon: Icon, url }, i) => (
                  <a key={i} href={url} target="_blank" rel="noopener noreferrer" className={cx('text-gray-400 hover:text-white','text-slate-700 hover:text-slate-900')}> <Icon size={20} /> </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
