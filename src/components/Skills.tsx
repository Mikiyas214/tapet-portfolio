import { motion } from "framer-motion";

const skills = [
  { name: "HTML & CSS", level: 90 },
  { name: "JavaScript", level: 85 },
  { name: "React", level: 80 },
  { name: "Tailwind CSS", level: 85 },
  { name: "Node.js", level: 70 },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="w-full max-w-4xl mx-auto px-6 py-24 flex flex-col gap-12 text-center"
    >
      <h2 className="text-4xl font-bold text-black dark:text-white tracking-tight">
        My <span className="text-neon-green glow-text">Skills</span>
      </h2>
      <div className="flex flex-col gap-8 text-left bg-white dark:bg-gray-800 p-8 md:p-12 rounded-[40px] shadow-xl border border-gray-100 dark:border-gray-700">
        {skills.map((skill, idx) => (
          <div key={idx} className="flex flex-col">
            <div className="flex justify-between mb-2">
              <span className="text-gray-800 dark:text-gray-200 font-semibold">{skill.name}</span>
              <span className="text-neon-green font-bold">{skill.level}%</span>
            </div>
            <div className="w-full bg-gray-100 dark:bg-gray-900 rounded-full h-3 overflow-hidden shadow-inner flex items-center">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${skill.level}%` }}
                transition={{ duration: 1.5, delay: idx * 0.1, ease: "easeOut" }}
                className="h-full bg-gradient-to-r from-soft-green to-neon-green rounded-full shadow-[0_0_10px_rgba(0,255,106,0.5)]"
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}