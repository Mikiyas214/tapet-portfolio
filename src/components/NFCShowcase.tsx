import { motion } from "framer-motion";
import { useState } from "react";
import NFCProfile from "./NFCProfile";

export default function NFCShowcase() {
  const [openDemo, setOpenDemo] = useState(false);

  return (
    <section
      id="nfc-showcase"
      className="w-full max-w-6xl mx-auto px-6 py-24 flex flex-col md:flex-row items-center gap-16"
    >
      {/* Left: Phone Mockup */}
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
        className="flex-1 flex justify-center perspective-[1000px]"
      >
        <div className="relative w-[300px] h-[600px] bg-black rounded-[50px] shadow-2xl border-[8px] border-gray-800 dark:border-gray-700 overflow-hidden ring-4 ring-gray-900/10 dark:ring-white/10 group transform-gpu rotate-y-[-10deg] hover:rotate-y-0 transition-transform duration-700 ease-out">
          {/* Top Notch */}
          <div className="absolute top-0 inset-x-0 h-7 bg-black rounded-b-3xl w-40 mx-auto z-50"></div>
          {/* Inner Screen */}
          <div className="w-full h-full bg-white dark:bg-gray-900 overflow-y-auto hide-scrollbar">
            <NFCProfile />
          </div>
        </div>
      </motion.div>

      {/* Right: Text Explanation */}
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
        className="flex-1"
      >
        <h2 className="text-4xl font-bold mb-6 text-black dark:text-white leading-tight">
          NFC <span className="text-neon-green glow-text">Digital Profile</span>
        </h2>
        <p className="text-gray-700 dark:text-gray-300 mb-8 text-lg font-medium">
          Tap your card and instantly share your profile, contacts, and links dynamically across all devices.
        </p>
        <button
          onClick={() => setOpenDemo(true)}
          className="neon-btn text-lg py-4 px-8"
        >
          Try Live Demo
        </button>
      </motion.div>

      {/* Modal */}
      {openDemo && (
        <div
          className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-[100] p-4 transition-opacity"
          onClick={() => setOpenDemo(false)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="bg-white dark:bg-gray-900 rounded-[40px] shadow-2xl relative w-full max-w-[360px] overflow-hidden border border-gray-200 dark:border-gray-800"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              className="absolute top-4 right-4 z-50 w-8 h-8 flex items-center justify-center bg-black/20 hover:bg-black/40 text-white rounded-full backdrop-blur-md transition-colors"
              onClick={() => setOpenDemo(false)}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
            </button>

            {/* Modal Content - NFC Profile */}
            <div className="h-[70vh] max-h-[700px] overflow-y-auto hide-scrollbar">
              <NFCProfile />
            </div>
          </motion.div>
        </div>
      )}
    </section>
  );
}