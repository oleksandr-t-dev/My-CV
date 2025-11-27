import React from 'react';

export default function Skills() {
  const tech = [
    'HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Node.js', 'MySQL',
    'PHP', 'Python', 'Git & GitHub', 'Tailwind CSS', 'Bootstrap', 'Responsive Design'
  ];

  const softSkills = [
    { skill: 'Communication', desc: 'Clear and effective team collaboration' },
    { skill: 'Problem Solving', desc: 'Analytical thinking and creative solutions' },
    { skill: 'Adaptability', desc: 'Quick learner, flexible to change' },
    { skill: 'Creativity', desc: 'Innovative approach to challenges' },
  ];

  return (
    <section id="skills" className="py-32 px-6 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center gap-4 mb-12">
          <span className="text-blue-600 font-mono text-sm">02.</span>
          <h2 className="text-4xl md:text-5xl font-bold">Skills & Expertise</h2>
          <div className="h-px flex-1 bg-gray-300 ml-4"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-2xl font-semibold mb-6">Technical Skills</h3>
            <div className="grid grid-cols-2 gap-3">
              {tech.map((item) => (
                <div key={item} className="flex items-center gap-2 p-3 bg-white dark:bg-gray-950 border rounded-lg">
                  <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                  <span className="text-sm">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-semibold mb-6">Soft Skills</h3>
            <div className="space-y-4">
              {softSkills.map((s) => (
                <div key={s.skill} className="p-4 border rounded-lg">
                  <div className="font-medium">{s.skill}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">{s.desc}</div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
