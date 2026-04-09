export default function About() {
  return (
    <section
      id="about"
      className="max-w-6xl w-full mx-auto px-6 py-24 flex flex-col md:flex-row items-center gap-16"
    >
      <div className="flex-1 order-2 md:order-1">
        <h2 className="text-4xl font-bold mb-6 text-black dark:text-white tracking-tight">About <span className="text-neon-green glow-text">Me</span></h2>
        <p className="text-lg text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
          Hi! I’m Mikitas Gebrehiwot, a frontend developer passionate about creating interactive web experiences. 
          I love working with React, Tailwind, and building projects that are both functional and visually stunning.
        </p>
        <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
          Currently, I’m exploring web development and NFC technologies to bridge the physical and digital space. 
          I also enjoy making portfolios and projects that are ready for classroom presentations and professional networking.
        </p>
      </div>
      <div className="flex-1 flex justify-center order-1 md:order-2">
        <div className="relative group">
          <div className="absolute inset-0 bg-neon-green rounded-[40px] transform rotate-[6deg] group-hover:rotate-[8deg] transition-transform duration-500 opacity-20 dark:opacity-30"></div>
          <img
            src="https://images.unsplash.com/photo-1549692520-acc6669e2f0c?auto=format&fit=crop&w=400&q=80"
            alt="About me"
            className="relative rounded-[40px] shadow-2xl border-2 border-white dark:border-gray-800 object-cover w-72 h-96 md:w-80 md:h-[450px]"
          />
        </div>
      </div>
    </section>
  );
}