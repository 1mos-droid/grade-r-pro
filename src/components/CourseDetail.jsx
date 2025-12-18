import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, TrendingUp, AlertCircle, BookOpen, Search, FileText, Download, PlayCircle } from 'lucide-react';
import { getQuestionsForCourse } from '../utils/questionBank'; // Import Data Logic
import QuestionSolver from './QuestionSolver'; // Import Solver

export default function CourseDetail({ course, onBack }) {
  const [activeTab, setActiveTab] = useState('insights'); 
  const [selectedExam, setSelectedExam] = useState(null); // Tracks which exam to open

  // Get REAL questions based on the course code (e.g., CHEM113)
  const questions = getQuestionsForCourse(course.code);

  const passRate = 72;
  const failRate = 28;

  const StatCard = ({ icon: Icon, label, value, color }) => (
    <div className="bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 p-5 rounded-2xl flex-1">
      <div className={`w-10 h-10 rounded-xl mb-4 flex items-center justify-center bg-${color}-100 dark:bg-${color}-500/20 text-${color}-600 dark:text-${color}-400`}>
        <Icon size={20} />
      </div>
      <p className="text-slate-400 dark:text-white/40 text-[10px] uppercase tracking-wider">{label}</p>
      <p className="text-2xl font-black text-slate-900 dark:text-white mt-1">{value}</p>
    </div>
  );

  return (
    <>
    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="p-6 max-w-5xl mx-auto min-h-screen">
      <button onClick={onBack} className="flex items-center gap-2 text-slate-400 dark:text-white/40 hover:text-slate-900 dark:hover:text-white mb-8 transition-colors">
        <ArrowLeft size={18} /> Back
      </button>

      <div className="mb-8">
        <span className="text-emerald-500 text-xs font-bold uppercase tracking-widest">{course.code}</span>
        <h1 className="text-3xl font-black text-slate-900 dark:text-white mb-2">{course.name}</h1>
        <div className="flex gap-3">
            {course.grade ? (
                <span className="bg-emerald-100 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 px-3 py-1 rounded-full text-xs font-bold">
                    Grade: {course.grade}
                </span>
            ) : (
                <span className="bg-slate-100 dark:bg-white/10 text-slate-500 dark:text-white/60 px-3 py-1 rounded-full text-xs font-bold">
                    Registered / Pending
                </span>
            )}
            <span className="bg-slate-100 dark:bg-white/10 text-slate-500 dark:text-white/60 px-3 py-1 rounded-full text-xs font-bold">
                {course.credits} Credits
            </span>
        </div>
      </div>

      <div className="flex gap-8 border-b border-slate-200 dark:border-white/10 mb-8">
        {['insights', 'questions'].map((t) => (
          <button
            key={t}
            onClick={() => setActiveTab(t)}
            className={`pb-4 text-sm font-bold capitalize transition-all border-b-2 ${activeTab === t ? "text-emerald-500 border-emerald-500" : "text-slate-400 dark:text-white/30 border-transparent hover:text-slate-600 dark:hover:text-white"}`}
          >
            {t === 'insights' ? 'Performance Insights' : 'Past Questions'}
          </button>
        ))}
      </div>

      <AnimatePresence mode='wait'>
        {activeTab === 'insights' ? (
            <motion.div key="stats" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-6">
                <div className="flex gap-4">
                    <StatCard icon={TrendingUp} label="Pass Rate" value={`${passRate}%`} color="emerald" />
                    <StatCard icon={AlertCircle} label="Fail Rate" value={`${failRate}%`} color="rose" />
                </div>
                <div className="bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 p-6 rounded-[2rem]">
                    <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400 dark:text-white/40 mb-3 flex items-center gap-2">
                    <BookOpen size={14} /> Course Description
                    </h3>
                    <p className="text-slate-600 dark:text-white/70 leading-relaxed text-sm">
                    Detailed statistics and historical performance data for {course.code} are currently being aggregated.
                    </p>
                </div>
            </motion.div>
        ) : (
            <motion.div key="questions" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
                <div className="relative mb-6">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input 
                        type="text"
                        placeholder="Search exams..."
                        className="w-full bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl py-4 pl-12 pr-4 text-sm font-bold text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500"
                    />
                </div>
                
                {questions.length === 0 ? (
                    <div className="text-center py-10">
                        <p className="text-slate-400 dark:text-white/30 font-bold mb-2">No Past Questions Found</p>
                        <p className="text-xs text-slate-400 dark:text-white/20">We don't have questions for {course.code} yet.</p>
                    </div>
                ) : (
                    <div className="space-y-3">
                        {questions.map(q => (
                        <div 
                            key={q.id} 
                            onClick={() => setSelectedExam(q)} // Open Solver
                            className="flex items-center justify-between p-4 bg-white dark:bg-[#121212] border border-slate-200 dark:border-white/5 rounded-2xl hover:border-emerald-500/30 transition-all group cursor-pointer"
                        >
                            <div className="flex items-center gap-4">
                            <div className="w-10 h-10 bg-slate-100 dark:bg-white/5 rounded-xl flex items-center justify-center text-emerald-500">
                                <FileText size={20} />
                            </div>
                            <div>
                                <p className="font-bold text-sm text-slate-900 dark:text-white">{q.title}</p>
                                <p className="text-[10px] text-slate-400 dark:text-white/40 uppercase tracking-widest">{q.type} • {q.questions.length} Questions</p>
                            </div>
                            </div>
                            <button className="p-2 bg-slate-100 dark:bg-white/5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity text-emerald-600 dark:text-emerald-400">
                                <PlayCircle size={16} />
                            </button>
                        </div>
                        ))}
                    </div>
                )}
            </motion.div>
        )}
      </AnimatePresence>
    </motion.div>

    {/* The Solver Modal */}
    <AnimatePresence>
        {selectedExam && (
            <QuestionSolver examData={selectedExam} onBack={() => setSelectedExam(null)} />
        )}
    </AnimatePresence>
    </>
  );
}
