import { useState } from "react";
import ThemeToggle from "./ThemeToggle";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="w-full fixed top-0 left-0 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md shadow-md z-50 transition-colors duration-300">
      <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">
        <div className="text-2xl font-bold text-black dark:text-white tracking-wide">
          Tap<span className="text-neon-green">Et</span>
        </div>
        
        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-8 text-black dark:text-white font-medium">
          <a href="#home" className="hover:text-neon-green transition">Home</a>
          <a href="#about" className="hover:text-neon-green transition">About</a>
          <a href="#projects" className="hover:text-neon-green transition">Projects</a>
          <a href="#contact" className="hover:text-neon-green transition">Contact</a>
          <ThemeToggle />
        </nav>

        {/* Mobile Menu Toggle & Theme Toggle */}
        <div className="md:hidden flex items-center space-x-4">
          <ThemeToggle />
          <button onClick={() => setIsOpen(!isOpen)} className="text-black dark:text-white focus:outline-none">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <div className={`md:hidden absolute top-full left-0 w-full bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 transition-all origin-top ${isOpen ? "h-auto py-4 opacity-100" : "h-0 py-0 opacity-0 overflow-hidden"}`}>
        <nav className="flex flex-col items-center space-y-4 text-black dark:text-white font-medium">
          <a href="#home" onClick={() => setIsOpen(false)} className="hover:text-neon-green transition">Home</a>
          <a href="#about" onClick={() => setIsOpen(false)} className="hover:text-neon-green transition">About</a>
          <a href="#projects" onClick={() => setIsOpen(false)} className="hover:text-neon-green transition">Projects</a>
          <a href="#contact" onClick={() => setIsOpen(false)} className="hover:text-neon-green transition">Contact</a>
        </nav>
      </div>
    </header>
  );
}