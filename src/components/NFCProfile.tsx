export default function NFCProfile() {
  return (
    <div className="w-full h-full bg-white dark:bg-gray-900 flex flex-col items-center p-6 transition-colors duration-300 relative overflow-hidden">
      {/* Background Decorative Box */}
      <div className="absolute top-0 left-0 w-full h-40 bg-gradient-to-b from-neon-green/30 to-transparent"></div>

      <div className="relative z-10 flex flex-col items-center w-full mt-4">
        <img
          src="https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=200&q=80"
          alt="Profile"
          className="w-28 h-28 rounded-full mb-4 border-4 border-neon-green object-cover shadow-neon"
        />
        <h2 className="text-2xl font-bold mb-1 text-black dark:text-white text-center tracking-tight">Mikiyas Gebrehiwot</h2>
        <p className="text-gray-600 dark:text-gray-400 mb-8 text-center text-sm font-medium">Frontend Developer & Portfolio Creator</p>

        {/* Social Links / Actions */}
        <div className="flex flex-col gap-4 w-full">
          <button className="w-full py-3 bg-neon-green text-black font-semibold rounded-xl shadow-neon hover:scale-105 transition-transform duration-300 flex items-center justify-center gap-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path></svg>
            Save Contact
          </button>

          <div className="grid grid-cols-2 gap-3 mt-2">
            <a href="#" className="py-3 bg-gray-100 dark:bg-gray-800 text-black dark:text-white font-medium rounded-xl text-center hover:bg-gray-200 dark:hover:bg-gray-700 transition duration-300 flex items-center justify-center gap-2 shadow-sm border border-gray-200 dark:border-gray-700">
              LinkedIn
            </a>
            <a href="https://github.com/Mikiyas214" className="py-3 bg-gray-100 dark:bg-gray-800 text-black dark:text-white font-medium rounded-xl text-center hover:bg-gray-200 dark:hover:bg-gray-700 transition duration-300 flex items-center justify-center gap-2 shadow-sm border border-gray-200 dark:border-gray-700">
              GitHub
            </a>
            <a href="#" className="py-3 bg-gray-100 dark:bg-gray-800 text-black dark:text-white font-medium rounded-xl text-center hover:bg-gray-200 dark:hover:bg-gray-700 transition duration-300 flex items-center justify-center gap-2 shadow-sm border border-gray-200 dark:border-gray-700 col-span-2">
              Portfolio
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}