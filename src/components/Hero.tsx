import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      id="home"
      className="w-full min-h-screen flex flex-col items-center justify-center text-center px-6 pt-20"
    >
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="mb-4 text-neon-green font-bold text-md tracking-[0.3em] uppercase glow-text"
      >
        TapEt Platform
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.2 }}
        className="text-5xl md:text-7xl font-extrabold mb-6 text-black dark:text-white leading-tight tracking-tight"
      >
        Smart NFC Card &<br /> Modern Experiences
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.4 }}
        className="text-gray-600 dark:text-gray-400 mb-10 text-xl max-w-2xl font-medium"
      >
        Tap, connect, and share instantly. Elevating physical networking to digital seamlessness.
      </motion.p>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.6 }}
        className="flex flex-col sm:flex-row gap-4"
      >
        <a
          href="#nfc-showcase"
          className="neon-btn font-semibold text-lg flex items-center justify-center"
        >
          View Demo
        </a>
        <a
          href="#projects"
          className="px-8 py-3.5 border border-gray-300 dark:border-gray-700 bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm text-black dark:text-white font-semibold rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition duration-300 flex items-center justify-center shadow-sm"
        >
          View Projects
        </a>
      </motion.div>
    </section>
  );
}