import React, { useState } from 'react';
import { ArrowLeft, Search, PlusCircle, Trash2, X, Save } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useData } from '../context/DataContext';
import { calculateSemesterStats } from '../utils/gradeLogic';

export default function SemesterView({ semester, onBack }) {
  const { levels, addCourse, deleteCourse } = useData();
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // Find the live data for this semester
  const levelData = levels.find(l => l.label === semester.level);
  const liveSemester = levelData?.semesters.find(s => s.id === semester.id);
  const courses = liveSemester?.courses || [];
  
  const stats = calculateSemesterStats(courses);

  // Form State
  const [newCourse, setNewCourse] = useState({ code: '', name: '', credits: '3', grade: 'A' });

  const handleSave = () => {
    if (!newCourse.code || !newCourse.name) return alert("Please fill in course code and name");
    addCourse(levelData.id, semester.id, newCourse);
    setIsModalOpen(false);
    setNewCourse({ code: '', name: '', credits: '3', grade: 'A' });
  };

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="p-6 max-w-5xl mx-auto min-h-screen pb-24"
    >
      <button onClick={onBack} className="flex items-center gap-2 text-slate-400 dark:text-white/40 hover:text-slate-900 dark:hover:text-white mb-8">
        <ArrowLeft size={18} /> <span className="text-sm font-bold">Back to Journey</span>
      </button>

      <div className="flex justify-between items-end mb-8">
        <div>
          <span className="text-emerald-500 text-xs font-bold uppercase tracking-wider">{semester.level}</span>
          <h1 className="text-3xl font-black text-slate-900 dark:text-white">{semester.name}</h1>
        </div>
        <div className="text-right">
             <p className="text-[10px] uppercase text-slate-400 font-bold">GPA</p>
             <p className="text-3xl font-black text-emerald-500">{stats.gpa}</p>
        </div>
      </div>

      {/* Course List */}
      <div className="space-y-3">
        {courses.length === 0 && (
            <div className="text-center py-10 text-slate-400 dark:text-white/30 italic">
                No courses yet. Tap below to add one.
            </div>
        )}

        {courses.map((course) => (
          <motion.div 
            key={course.id}
            layout
            className="group flex items-center justify-between p-4 bg-white dark:bg-[#121212] border border-slate-200 dark:border-white/5 rounded-2xl"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl flex flex-col items-center justify-center bg-emerald-100 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-500">
                <span className="text-lg font-black">{course.grade}</span>
                <span className="text-[8px] font-bold uppercase opacity-60">{course.credits} cr</span>
              </div>
              <div>
                <p className="font-bold text-sm text-slate-900 dark:text-white/90">{course.code}</p>
                <p className="text-xs text-slate-500 dark:text-white/40 line-clamp-1 w-40">{course.name}</p>
              </div>
            </div>
            <button 
                onClick={() => deleteCourse(levelData.id, semester.id, course.id)}
                className="p-2 text-rose-300 hover:text-rose-500 transition-colors"
            >
                <Trash2 size={18} />
            </button>
          </motion.div>
        ))}

        <button 
            onClick={() => setIsModalOpen(true)}
            className="w-full py-4 rounded-2xl border-2 border-dashed border-slate-300 dark:border-white/10 text-slate-400 dark:text-white/30 flex items-center justify-center gap-2 hover:bg-slate-100 dark:hover:bg-white/5 hover:text-slate-600 dark:hover:text-white hover:border-slate-400 dark:hover:border-white/30 transition-all active:scale-95"
        >
          <PlusCircle size={18} /> <span className="text-sm font-bold">Add Course</span>
        </button>
      </div>

      {/* ADD COURSE MODAL */}
      <AnimatePresence>
        {isModalOpen && (
            <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
                <motion.div 
                    initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }}
                    className="w-full max-w-md bg-white dark:bg-[#1A1A1A] rounded-3xl p-6 shadow-2xl"
                >
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-xl font-bold text-slate-900 dark:text-white">Add Course</h2>
                        <button onClick={() => setIsModalOpen(false)}><X className="text-slate-400" /></button>
                    </div>

                    <div className="space-y-4">
                        <div>
                            <label className="text-xs font-bold text-slate-400 uppercase ml-1">Course Code</label>
                            <input 
                                value={newCourse.code} onChange={e => setNewCourse({...newCourse, code: e.target.value.toUpperCase()})}
                                className="w-full bg-slate-100 dark:bg-black/30 border border-slate-200 dark:border-white/10 p-3 rounded-xl text-slate-900 dark:text-white font-bold placeholder:text-slate-400 dark:placeholder:text-white/20"
                                placeholder="e.g. CHEM113"
                            />
                        </div>
                        <div>
                            <label className="text-xs font-bold text-slate-400 uppercase ml-1">Course Name</label>
                            <input 
                                value={newCourse.name} onChange={e => setNewCourse({...newCourse, name: e.target.value})}
                                className="w-full bg-slate-100 dark:bg-black/30 border border-slate-200 dark:border-white/10 p-3 rounded-xl text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-white/20"
                                placeholder="e.g. Foundation Chemistry"
                            />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="text-xs font-bold text-slate-400 uppercase ml-1">Credits</label>
                                <select 
                                    value={newCourse.credits} onChange={e => setNewCourse({...newCourse, credits: e.target.value})}
                                    className="w-full bg-slate-100 dark:bg-black/30 border border-slate-200 dark:border-white/10 p-3 rounded-xl text-slate-900 dark:text-white font-bold"
                                >
                                    {[1,2,3,4,6].map(c => <option key={c} value={c}>{c}</option>)}
                                </select>
                            </div>
                            <div>
                                <label className="text-xs font-bold text-slate-400 uppercase ml-1">Grade</label>
                                <select 
                                    value={newCourse.grade} onChange={e => setNewCourse({...newCourse, grade: e.target.value})}
                                    className="w-full bg-slate-100 dark:bg-black/30 border border-slate-200 dark:border-white/10 p-3 rounded-xl text-slate-900 dark:text-white font-bold"
                                >
                                    {['A','B+','B','C+','C','D+','D','F'].map(g => <option key={g} value={g}>{g}</option>)}
                                </select>
                            </div>
                        </div>

                        <button 
                            onClick={handleSave}
                            className="w-full bg-emerald-500 text-white font-bold py-4 rounded-xl mt-4 active:scale-95 transition-transform"
                        >
                            Save Course
                        </button>
                    </div>
                </motion.div>
            </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
