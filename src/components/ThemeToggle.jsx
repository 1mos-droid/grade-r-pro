import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ThemeToggle({ isDark, toggle }) {
  return (
    <button 
      onClick={toggle}
      className="p-2 rounded-full bg-slate-200 dark:bg-white/10 text-slate-600 dark:text-white hover:scale-110 transition-transform active:scale-95"
    >
      <motion.div
        initial={false}
        animate={{ rotate: isDark ? 0 : 180 }}
        transition={{ duration: 0.3 }}
      >
        {isDark ? <Moon size={20} /> : <Sun size={20} />}
      </motion.div>
    </button>
  );
}
