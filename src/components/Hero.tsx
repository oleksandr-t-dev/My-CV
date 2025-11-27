import React from 'react';
import { ArrowRight, Download, Github, Linkedin, Mail } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center px-6 pt-20">
      <div className="max-w-5xl w-full">
        <div className="space-y-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-12 bg-blue-600"></div>
            <span className="text-blue-600 dark:text-blue-400 font-mono text-sm">Hello, I'm</span>
          </div>

          <h1 className="text-6xl md:text-8xl font-bold leading-tight">
            Oleksandr<br />
            <span className="text-gray-400">Tataryn</span>
          </h1>

          <p className="text-2xl md:text-3xl text-gray-600 dark:text-gray-400 max-w-2xl">
            Junior Web Developer crafting modern and intuitive digital experiences
          </p>

          <div className="flex flex-wrap gap-4 pt-8">
            <a href="#contact" className="group inline-flex items-center gap-2 px-8 py-4 bg-blue-600 text-white rounded-lg">
              Get In Touch
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <button className="inline-flex items-center gap-2 px-8 py-4 border-2 border-gray-900 dark:border-white rounded-lg">
              <Download size={18} />
              Download CV
            </button>
          </div>

          <div className="flex gap-4 pt-8">
            <a href="https://github.com/OleksandrTat" target="_blank" className="p-3 border rounded-lg">
              <Github size={20} />
            </a>
            <a href="https://www.linkedin.com/in/oleksandr-t-998ba5360" target="_blank" className="p-3 border rounded-lg">
              <Linkedin size={20} />
            </a>
            <a href="mailto:oleksandr.tataryn.dev@gmail.com" className="p-3 border rounded-lg">
              <Mail size={20} />
            </a>
          </div>
        </div>

        <div className="absolute top-1/2 right-10 hidden xl:block opacity-5 dark:opacity-10">
          <svg width="300" height="300" viewBox="0 0 100 100" className="text-blue-600">
            <path d="M50 10 L55 30 L75 30 L60 42 L65 60 L50 48 L35 60 L40 42 L25 30 L45 30 Z" fill="currentColor" />
            <circle cx="50" cy="80" r="8" fill="#FFD700" />
          </svg>
        </div>
      </div>
    </section>
  );
}
