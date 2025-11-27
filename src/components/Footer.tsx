import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="py-8 px-6 border-t border-gray-200 dark:border-gray-800">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between">

        <div className="text-sm text-gray-600 dark:text-gray-400">
          Designed & Built by Oleksandr Tataryn
        </div>

        <div className="flex gap-4">
          <a href="https://github.com/OleksandrTat" target="_blank" className="hover:text-blue-600">
            <Github size={20} />
          </a>
          <a href="https://www.linkedin.com/in/oleksandr-t-998ba5360" target="_blank" className="hover:text-blue-600">
            <Linkedin size={20} />
          </a>
          <a href="mailto:oleksandr.tataryn.dev@gmail.com" className="hover:text-blue-600">
            <Mail size={20} />
          </a>
        </div>

      </div>
    </footer>
  );
}
