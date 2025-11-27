'use client';
import React from 'react';
import { Moon, Sun } from 'lucide-react';

export default function Navbar({ scrolled, darkMode, setDarkMode, activeSection }) {
  const NavLink = ({ href, label }) => (
    <a
      href={href}
      className={`text-sm font-medium transition-colors hover:text-blue-600 dark:hover:text-blue-400 ${
        activeSection === href.slice(1) ? 'text-blue-600 dark:text-blue-400' : ''
      }`}
    >
      {label}
    </a>
  );

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all ${
      scrolled ? 'bg-white/80 dark:bg-gray-950/80 backdrop-blur-md shadow-lg' : ''
    }`}>
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="text-xl font-bold">OT</div>

        <div className="hidden md:flex items-center gap-8">
          <NavLink href="#home" label="Home" />
          <NavLink href="#about" label="About" />
          <NavLink href="#skills" label="Skills" />
          <NavLink href="#projects" label="Projects" />
          <NavLink href="#contact" label="Contact" />
        </div>

        <button
          onClick={() => setDarkMode(!darkMode)}
          className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-900 transition-colors"
        >
          {darkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>
      </div>
    </nav>
  );
}
