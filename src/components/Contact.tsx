import React from 'react';
import { Mail, Phone } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-32 px-6 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-3xl mx-auto text-center">

        <span className="text-blue-600 font-mono text-sm">04. What's Next?</span>

        <h2 className="text-4xl md:text-6xl font-bold mb-6">Get In Touch</h2>

        <p className="text-xl text-gray-600 dark:text-gray-400 mb-12">
          I'm currently looking for new opportunities. Whether you have a question
          or just want to say hi — I'll get back to you!
        </p>

        <div className="grid md:grid-cols-2 gap-4 mb-12">
          <a href="mailto:oleksandr.tataryn.dev@gmail.com" className="p-6 border rounded-xl text-left group">
            <Mail className="mb-3 text-blue-600" size={24} />
            <div className="text-sm mb-1">Email</div>
            <div className="font-medium">oleksandr.tataryn.dev@gmail.com</div>
          </a>

          <a href="tel:+34691160551" className="p-6 border rounded-xl text-left group">
            <Phone className="mb-3 text-blue-600" size={24} />
            <div className="text-sm mb-1">Phone</div>
            <div className="font-medium">+34 691 160 551</div>
          </a>
        </div>

        <a href="mailto:oleksandr.tataryn.dev@gmail.com" className="inline-flex items-center px-10 py-5 bg-blue-600 text-white rounded-lg text-lg">
          Say Hello
        </a>

      </div>
    </section>
  );
}
