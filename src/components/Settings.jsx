import React from 'react';
import { motion } from 'framer-motion';
import { 
  ArrowLeft, User, Bell, Lock, Shield, 
  Upload, Download, RefreshCw, 
  HelpCircle, FileText, LogOut, ChevronRight, Moon, Sun 
} from 'lucide-react';

export default function Settings({ onBack, onLogout, isDark, toggleTheme }) {
  
  const Section = ({ title, children }) => (
    <div className="mb-8">
      <h3 className="text-emerald-600 dark:text-emerald-500 text-xs font-bold uppercase tracking-widest px-2 mb-3">
        {title}
      </h3>
      <div className="bg-white dark:bg-[#121212] border border-slate-200 dark:border-white/10 rounded-2xl overflow-hidden">
        {children}
      </div>
    </div>
  );

  const Row = ({ icon: Icon, label, onClick, isDestructive = false, isLast = false, rightElement }) => (
    <div 
      onClick={onClick}
      className={`p-4 flex items-center justify-between cursor-pointer hover:bg-slate-50 dark:hover:bg-white/5 transition-colors ${!isLast && 'border-b border-slate-100 dark:border-white/5'}`}
    >
      <div className="flex items-center gap-4">
        <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${isDestructive ? 'bg-rose-100 dark:bg-rose-500/10 text-rose-500' : 'bg-slate-100 dark:bg-white/5 text-slate-500 dark:text-white/60'}`}>
          <Icon size={16} />
        </div>
        <span className={`font-medium text-sm ${isDestructive ? 'text-rose-500' : 'text-slate-700 dark:text-white/90'}`}>
          {label}
        </span>
      </div>
      {rightElement ? rightElement : !isDestructive && <ChevronRight size={16} className="text-slate-300 dark:text-white/20" />}
    </div>
  );

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="p-6 max-w-xl mx-auto min-h-screen bg-slate-50 dark:bg-[#0a0a0a]"
    >
      <div className="flex items-center gap-4 mb-8">
        <button onClick={onBack} className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-white/10 transition-colors">
          <ArrowLeft size={20} className="text-slate-900 dark:text-white" />
        </button>
        <h1 className="text-xl font-black text-slate-900 dark:text-white">Settings</h1>
      </div>

      {/* Appearance Section */}
      <Section title="Appearance">
        <Row 
          icon={isDark ? Moon : Sun} 
          label="Dark Mode" 
          isLast 
          rightElement={
            <button 
              onClick={(e) => { e.stopPropagation(); toggleTheme(); }}
              className={`w-12 h-6 rounded-full p-1 transition-colors flex items-center ${isDark ? 'bg-emerald-500' : 'bg-slate-300'}`}
            >
              <motion.div 
                layout 
                className="w-4 h-4 bg-white rounded-full shadow-md"
                animate={{ x: isDark ? 24 : 0 }}
              />
            </button>
          }
        />
      </Section>

      <Section title="Account">
        <Row icon={User} label="Account Profile" />
        <Row icon={Bell} label="Notifications" />
        <Row icon={Lock} label="Privacy" />
        <Row icon={Shield} label="Security" isLast />
      </Section>

      <Section title="Data Management">
        <Row icon={Upload} label="Import Transcript" />
        <Row icon={Download} label="Download Transcript" />
        <Row icon={RefreshCw} label="Reset Courses" isLast />
      </Section>

      <Section title="Support & About">
        <Row icon={HelpCircle} label="Help & Support" />
        <Row icon={FileText} label="Terms & Policy" isLast />
      </Section>

      <div className="mt-8 mb-12">
        <button 
          onClick={onLogout}
          className="w-full bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/20 p-4 rounded-2xl flex items-center justify-center gap-3 text-rose-600 dark:text-rose-400 font-bold hover:bg-rose-100 dark:hover:bg-rose-500/20 transition-all active:scale-95"
        >
          <LogOut size={18} /> Log Out
        </button>
        <p className="text-center text-xs text-slate-400 dark:text-white/20 mt-4">Grade-R Pro v1.0.5</p>
      </div>
    </motion.div>
  );
}
