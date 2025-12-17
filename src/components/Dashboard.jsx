import React, { useState } from 'react';
import { GraduationCap, Lock, ChevronRight, Settings, Bell, ExternalLink, Newspaper, BookOpen, Monitor, UserCheck, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import InAppBrowser from './InAppBrowser';
import { useData } from '../context/DataContext';
import { calculateSemesterStats } from '../utils/gradeLogic';

export default function Dashboard({ onSelectSemester, onOpenSettings }) {
  const { levels, getCGPA } = useData();
  const [activeTab, setActiveTab] = useState('about');
  const [browserUrl, setBrowserUrl] = useState(null);

  const cgpa = getCGPA();

  const TABS = [
    { id: 'about', label: 'About' },
    { id: 'links', label: 'Links' },
    { id: 'news', label: 'News' },
  ];

  // --- UPDATED LINKS SECTION WITH YOUR SPECIFIC SAKAI URL ---
  const LINKS_ITEMS = [
    { 
      id: 1, 
      title: 'Sakai LMS', 
      url: 'https://sakai.ug.edu.gh/portal/site/!gateway/tool/55840c0d-ea44-4827-84cb-5270d764ecf7', 
      icon: BookOpen 
    },
    { id: 2, title: 'MIS Web (iEnabler)', url: 'https://ienabler.ug.edu.gh', icon: Monitor },
    { id: 3, title: 'Student Services (STS)', url: 'https://sts.ug.edu.gh', icon: UserCheck },
    { id: 4, title: 'University Main Site', url: 'https://ug.edu.gh', icon: Globe },
  ];

  const NEWS_ITEMS = [
    { id: 1, title: 'Exam Schedule Released', date: '2 hrs ago', category: 'Academic' },
    { id: 2, title: 'SRC Week Celebration', date: '1 day ago', category: 'Social' },
  ];

  return (
    <>
      <div className="p-6 max-w-5xl mx-auto pb-24">
        {/* Navbar */}
        <nav className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-500/20 text-white dark:text-black">
              <GraduationCap size={20} />
            </div>
            <h1 className="text-2xl font-black tracking-tighter italic text-slate-900 dark:text-white">GRADE-R</h1>
          </div>
          <div className="flex items-center gap-3">
              <button className="p-2 rounded-full bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-600 dark:text-white/60 hover:text-emerald-500 transition-colors">
                  <Bell size={20} />
              </button>
              <button 
                  onClick={onOpenSettings}
                  className="p-2 rounded-full bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-600 dark:text-white/60 hover:text-emerald-500 transition-colors"
              >
                  <Settings size={20} />
              </button>
          </div>
        </nav>

        {/* Sliding Tabs */}
        <div className="flex p-1 mb-8 bg-slate-100 dark:bg-white/5 rounded-xl border border-slate-200 dark:border-white/5">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className="flex-1 relative py-2 text-sm font-bold text-center z-10"
            >
              {activeTab === tab.id && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute inset-0 bg-white dark:bg-[#121212] rounded-lg shadow-sm border border-black/5 dark:border-white/10"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
              <span className={`relative z-20 transition-colors ${activeTab === tab.id ? 'text-slate-900 dark:text-white' : 'text-slate-400 dark:text-white/40'}`}>
                {tab.label}
              </span>
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="mb-8">
          <AnimatePresence mode='wait'>
            {activeTab === 'about' && (
              <motion.div 
                key="about" 
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
              >
                <div className="p-8 rounded-[2rem] bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 shadow-xl shadow-slate-200/50 dark:shadow-none flex items-center justify-between relative overflow-hidden">
                  <div className="relative z-10">
                    <p className="text-emerald-500 text-xs font-bold uppercase tracking-widest mb-1">Current CGPA</p>
                    <h2 className="text-5xl font-black text-slate-900 dark:text-white">{cgpa}</h2>
                    <p className="text-xs text-slate-500 dark:text-white/40 mt-1">Based on input data</p>
                  </div>
                  <GraduationCap className="absolute -right-6 -bottom-6 text-slate-100 dark:text-white/5" size={180} />
                </div>
              </motion.div>
            )}

            {activeTab === 'links' && (
              <motion.div 
                key="links" 
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                className="grid gap-3"
              >
                 {LINKS_ITEMS.map((link) => {
                   const Icon = link.icon || ExternalLink;
                   return (
                     <button 
                        key={link.id} 
                        onClick={() => setBrowserUrl(link.url)}
                        className="w-full flex items-center justify-between p-4 bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl hover:border-emerald-500/50 transition-colors"
                     >
                        <div className="flex items-center gap-3">
                           <div className="p-2 bg-slate-100 dark:bg-white/10 rounded-lg text-emerald-600 dark:text-emerald-400">
                             <Icon size={18} />
                           </div>
                           <span className="font-bold text-sm text-slate-700 dark:text-white/90">{link.title}</span>
                        </div>
                        <ChevronRight size={16} className="text-slate-300 dark:text-white/20" />
                     </button>
                   );
                 })}
              </motion.div>
            )}

            {activeTab === 'news' && (
              <motion.div 
                key="news" 
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                className="space-y-3"
              >
                 {NEWS_ITEMS.map(news => (
                   <div key={news.id} className="p-4 bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl flex gap-4">
                      <div className="w-12 h-12 bg-emerald-500/10 rounded-xl flex items-center justify-center text-emerald-500 flex-shrink-0">
                         <Newspaper size={20} />
                      </div>
                      <div>
                         <span className="text-[10px] uppercase font-bold text-emerald-500 tracking-wider">{news.category}</span>
                         <h3 className="font-bold text-sm text-slate-800 dark:text-white mb-1 leading-tight">{news.title}</h3>
                         <p className="text-xs text-slate-400 dark:text-white/40">{news.date}</p>
                      </div>
                   </div>
                 ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Academic Journey */}
        <div className="space-y-10">
          <h3 className="text-slate-900 dark:text-white font-black text-xl mb-4 px-2">Academic Journey</h3>
          {levels.map((lvl) => (
            <div key={lvl.id}>
              <div className="flex items-center gap-4 mb-4">
                 <h3 className="text-emerald-600 dark:text-emerald-400 font-bold text-sm px-2 bg-emerald-100 dark:bg-emerald-500/10 py-1 rounded-lg">
                   {lvl.label}
                 </h3>
                 <div className="h-[1px] flex-1 bg-slate-200 dark:bg-white/10" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                {lvl.semesters.map((sem) => {
                  const stats = calculateSemesterStats(sem.courses);
                  const isStarted = sem.courses.length > 0;
                  
                  return (
                    <motion.div 
                      key={sem.id}
                      onClick={() => onSelectSemester({ ...sem, level: lvl.label })}
                      whileHover={{ y: -5 }}
                      whileTap={{ scale: 0.97 }}
                      className={`p-5 rounded-2xl border transition-all relative overflow-hidden group cursor-pointer 
                        ${isStarted 
                            ? 'bg-white dark:bg-[#121212] border-slate-200 dark:border-white/10 hover:border-emerald-500/50' 
                            : 'bg-slate-50 dark:bg-white/5 border-transparent opacity-70'}`}
                    >
                      <div className="flex justify-between items-start mb-6">
                        <span className="text-xs font-bold text-slate-500 dark:text-white/60">{sem.name}</span>
                        {isStarted ? <div className="w-2 h-2 bg-emerald-500 rounded-full" /> : <div className="w-2 h-2 bg-slate-300 dark:bg-white/10 rounded-full" />}
                      </div>
                      
                      <div>
                        <p className="text-[10px] uppercase text-slate-400 dark:text-white/30 font-bold">GPA</p>
                        <p className={`text-2xl font-black ${isStarted ? 'text-slate-900 dark:text-white' : 'text-slate-300 dark:text-white/10'}`}>
                          {isStarted ? stats.gpa : '---'}
                        </p>
                      </div>
                      <ChevronRight className="absolute bottom-4 right-4 text-slate-300 dark:text-white/10 group-hover:text-emerald-500 transition-colors" size={18} />
                    </motion.div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* In-App Browser Integration */}
      <AnimatePresence>
        {browserUrl && (
          <InAppBrowser url={browserUrl} onClose={() => setBrowserUrl(null)} />
        )}
      </AnimatePresence>
    </>
  );
}
