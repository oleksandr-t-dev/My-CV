import React from 'react';

export default function About() {
  return (
    <section id="about" className="py-32 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center gap-4 mb-12">
          <span className="text-blue-600 dark:text-blue-400 font-mono text-sm">01.</span>
          <h2 className="text-4xl md:text-5xl font-bold">About Me</h2>
          <div className="h-px flex-1 bg-gray-300 dark:bg-gray-800 ml-4"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div className="space-y-4 text-lg text-gray-600 dark:text-gray-400">
            <p>
              I'm a proactive web developer focused on building modern, intuitive,
              and responsive interfaces.
            </p>
            <p>
              Currently studying at iFP Hospitalet, constantly improving my skills.
            </p>
            <p>Here are some technologies I work with:</p>
          </div>

          <div className="space-y-6">
            <div className="p-6 border rounded-xl">
              <h3 className="text-xl font-semibold mb-4">Education</h3>
              <div className="space-y-4">
                <div>
                  <div className="text-blue-600 font-mono text-sm">2024 - 2026</div>
                  <div className="font-medium">iFP Hospitalet</div>
                  <div className="text-sm">Desarrollo de Aplicaciones Web</div>
                </div>

                <div>
                  <div className="text-blue-600 font-mono text-sm">2020 - 2023</div>
                  <div className="font-medium">IT STEP Ternopil</div>
                  <div className="text-sm">Fundamental IT Technologies</div>
                </div>
              </div>
            </div>

            <div className="p-6 border rounded-xl">
              <h3 className="text-xl font-semibold mb-4">Languages</h3>

              <div className="flex justify-between">
                <span>Ukrainian</span>
                <span className="text-blue-600 font-mono text-sm">C2</span>
              </div>

              <div className="flex justify-between">
                <span>Spanish</span>
                <span className="text-blue-600 font-mono text-sm">B2</span>
              </div>

              <div className="flex justify-between">
                <span>English</span>
                <span className="text-blue-600 font-mono text-sm">B1</span>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
