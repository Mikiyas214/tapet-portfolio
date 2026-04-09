import { motion } from "framer-motion";

const projects = [
  {
    title: "NFC System",
    description: "Interactive NFC system demo presenting custom physical-digital bridge solutions.",
    demo: "https://tapitet.netlify.app/?id=miki",
    tech: "React, Tailwind, Node.js",
  },
  {
    title: "Chatbot",
    description: "Smart classroom chatbot demo to assist students and track homework.",
    demo: "https://your-chatbot-demo.com",
    tech: "React, Tailwind, Node.js",
  },
];

export default function PortfolioProjects() {
  return (
    <section
      id="projects"
      className="w-full max-w-6xl mx-auto px-6 py-24 flex flex-col items-center gap-12"
    >
      <h2 className="text-4xl font-bold mb-4 text-black dark:text-white tracking-tight">
        Featured <span className="text-neon-green glow-text">Projects</span>
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
        {projects.map((project, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: idx * 0.2 }}
            className="group bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-xl border border-gray-100 dark:border-gray-700 hover:-translate-y-2 transition-transform duration-300 relative overflow-hidden"
          >
            {/* Glow Accent */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-neon-green/10 rounded-bl-full pointer-events-none transition-colors group-hover:bg-neon-green/20"></div>

            <h3 className="text-2xl font-bold mb-3 text-black dark:text-white transition-colors group-hover:text-neon-green">{project.title}</h3>
            <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">{project.description}</p>
            <div className="mb-8">
              <span className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-widest">Tech Stack</span>
              <p className="text-sm text-gray-800 dark:text-gray-200 mt-1 font-medium">{project.tech}</p>
            </div>
            <a
              href={project.demo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-neon-green text-black font-semibold rounded-xl shadow-neon hover:scale-105 transition-transform duration-300"
            >
              <span>Live Demo</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg>
            </a>
          </motion.div>
        ))}
      </div>
    </section>
  );
}