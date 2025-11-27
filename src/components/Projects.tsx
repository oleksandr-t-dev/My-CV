import React from 'react';
import { ExternalLink } from 'lucide-react';

export default function Projects() {
  return (
    <section id="projects" className="py-32 px-6">
      <div className="max-w-5xl mx-auto">

        <div className="flex items-center gap-4 mb-12">
          <span className="text-blue-600 font-mono text-sm">03.</span>
          <h2 className="text-4xl md:text-5xl font-bold">Featured Work</h2>
          <div className="h-px flex-1 bg-gray-300 ml-4"></div>
        </div>

        <div className="p-8 border rounded-xl hover:shadow-xl transition-all">
          <div className="flex items-start justify-between mb-6">
            <div>
              <div className="text-blue-600 font-mono text-sm mb-2">Featured Project</div>
              <h3 className="text-3xl font-bold mb-2">Svitlytsia Maystra</h3>
            </div>

            <a 
              href="https://github.com/OleksandrTat" 
              target="_blank"
              className="p-3 border rounded-lg"
            >
              <ExternalLink size={20} />
            </a>
          </div>

          <p className="text-lg text-gray-600 dark:text-gray-400 mb-6">
            Modern website with intuitive navigation, responsive design, 
            and attention to brand aesthetics.
          </p>

          <div className="flex flex-wrap gap-2">
            {['HTML', 'CSS', 'JavaScript', 'Bootstrap', 'Figma'].map((tech) => (
              <span key={tech} className="px-3 py-1 text-sm font-mono bg-gray-100 dark:bg-gray-900 rounded">
                {tech}
              </span>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
