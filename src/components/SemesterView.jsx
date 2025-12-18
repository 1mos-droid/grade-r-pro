import React, { useState } from 'react';
import { ArrowLeft, Search, PlusCircle, Trash2, X, Save, Clock, Calculator, Edit3 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useData } from '../context/DataContext';
import { calculateSemesterStats, getGradeFromMark, GRADE_SCALE } from '../utils/gradeLogic';

export default function SemesterView({ semester, onBack, onSelectCourse }) {
  const { user, levels, addCourse, updateCourse, deleteCourse } = useData();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [editingId, setEditingId] = useState(null);
  
  const levelData = levels.find(l => l.label === semester.level);
  const liveSemester = levelData?.semesters.find(s => s.id === semester.id);
  const courses = liveSemester?.courses || [];
  
  const gradingSystem = user?.gradingSystem || 'CGPA';
  const stats = calculateSemesterStats(courses, gradingSystem);

  const getCourseGPT = (course) => {
    if (!course.grade && !course.mark) return '---';
    const credits = parseFloat(course.credits || 0);
    if (gradingSystem === 'CWA') {
        return (parseFloat(course.mark || 0) * credits).toFixed(1);
    } else {
        const point = GRADE_SCALE[course.grade] !== undefined ? GRADE_SCALE[course.grade] : 0;
        return (point * credits).toFixed(1);
    }
  };

  const [courseForm, setCourseForm] = useState({ 
    code: '', name: '', credits: '3', grade: 'A', mark: '', isPending: false 
  });

  const openAddModal = () => {
      setCourseForm({ code: '', name: '', credits: '3', grade: 'A', mark: '', isPending: false });
      setIsEditMode(false);
      setIsModalOpen(true);
  };

  const openEditModal = (course) => {
      setCourseForm({
          code: course.code,
          name: course.name,
          credits: course.credits,
          grade: course.grade || 'A',
          mark: course.mark || '',
          isPending: course.isPending || false
      });
      setEditingId(course.id);
      setIsEditMode(true);
      setIsModalOpen(true);
  };

  const handleSave = () => {
    if (!courseForm.code || !courseForm.name) return alert("Please fill in course code and name");
    
    let finalCourse = { ...courseForm };

    if (courseForm.isPending) {
        finalCourse.grade = '';
        finalCourse.mark = '';
    } else {
        if (gradingSystem === 'CWA' && !courseForm.mark) return alert("Please enter a mark");
        if (gradingSystem === 'CWA') finalCourse.grade = getGradeFromMark(courseForm.mark);
    }

    if (isEditMode) {
        updateCourse(levelData.id, semester.id, editingId, finalCourse);
    } else {
        addCourse(levelData.id, semester.id, finalCourse);
    }
    
    setIsModalOpen(false);
  };

  return (
    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="p-6 max-w-5xl mx-auto min-h-screen pb-24">
      <button onClick={onBack} className="flex items-center gap-2 text-slate-400 dark:text-white/40 hover:text-slate-900 dark:hover:text-white mb-8">
        <ArrowLeft size={18} /> <span className="text-sm font-bold">Back to Journey</span>
      </button>

      {/* HEADER STATS */}
      <div className="flex justify-between items-end mb-8 bg-white dark:bg-white/5 p-6 rounded-3xl border border-slate-200 dark:border-white/10 shadow-sm">
        <div>
          <span className="text-emerald-500 text-xs font-bold uppercase tracking-wider">{semester.level}</span>
          <h1 className="text-2xl font-black text-slate-900 dark:text-white mt-1">{semester.name}</h1>
          <div className="flex gap-4 mt-4">
             <div>
                <p className="text-[10px] text-slate-400 uppercase font-bold">Credits</p>
                <p className="text-lg font-bold text-slate-700 dark:text-white">{stats.totalCredits}</p>
             </div>
             <div className="w-[1px] bg-slate-200 dark:bg-white/10" />
             <div>
                <p className="text-[10px] text-slate-400 uppercase font-bold">Total GPT</p>
                <p className="text-lg font-bold text-slate-700 dark:text-white">{(parseFloat(stats.value) * stats.totalCredits).toFixed(1)}</p>
             </div>
          </div>
        </div>
        <div className="text-right">
             <p className="text-[10px] uppercase text-slate-400 font-bold">{gradingSystem}</p>
             <p className="text-4xl font-black text-emerald-500">{stats.value}</p>
        </div>
      </div>

      <div className="space-y-3">
        {courses.map((course) => {
          const isPending = !course.grade && !course.mark;
          const gpt = getCourseGPT(course);
          
          return (
            <motion.div 
                key={course.id} 
                layout 
                onClick={() => openEditModal(course)} // <--- CLICK TO EDIT
                className="group flex items-center justify-between p-4 bg-white dark:bg-[#121212] border border-slate-200 dark:border-white/5 rounded-2xl cursor-pointer hover:border-emerald-500/50 transition-all active:scale-[0.98]"
            >
                <div className="flex items-center gap-4">
                    <div className={`w-14 h-14 rounded-xl flex flex-col items-center justify-center ${isPending ? 'bg-slate-100 dark:bg-white/5 text-slate-400' : 'bg-emerald-100 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-500'}`}>
                        {isPending ? <Clock size={20} /> : <span className="text-xl font-black">{gradingSystem === 'CWA' ? course.mark : course.grade}</span>}
                        {isPending && <span className="text-[8px] font-bold uppercase mt-1">REG</span>}
                    </div>
                    
                    <div>
                        <div className="flex items-center gap-2 mb-1">
                            <p className="font-bold text-sm text-slate-900 dark:text-white/90">{course.code}</p>
                            {!isPending && (
                                <span className="text-[10px] font-bold bg-slate-100 dark:bg-white/10 px-2 py-0.5 rounded text-slate-500 dark:text-white/50">
                                    GPT: {gpt}
                                </span>
                            )}
                        </div>
                        <p className="text-xs text-slate-500 dark:text-white/40 line-clamp-1 w-40">{course.name}</p>
                    </div>
                </div>

                <div className="flex items-center gap-3">
                     {/* Pasco Button (Visible only if clicked specifically) */}
                     <button 
                        onClick={(e) => { e.stopPropagation(); onSelectCourse(course); }} 
                        className="p-2 bg-indigo-50 dark:bg-indigo-500/10 text-indigo-500 rounded-lg hover:bg-indigo-100 dark:hover:bg-indigo-500/20 text-[10px] font-bold uppercase tracking-wider px-3"
                    >
                        Pasco
                    </button>

                    <button 
                        onClick={(e) => { e.stopPropagation(); deleteCourse(levelData.id, semester.id, course.id); }} 
                        className="p-2 text-rose-300 hover:text-rose-500 transition-colors"
                    >
                        <Trash2 size={18} />
                    </button>
                </div>
            </motion.div>
          );
        })}

        <button onClick={openAddModal} className="w-full py-4 rounded-2xl border-2 border-dashed border-slate-300 dark:border-white/10 text-slate-400 dark:text-white/30 flex items-center justify-center gap-2 hover:bg-slate-100 dark:hover:bg-white/5 hover:text-slate-600 dark:hover:text-white transition-all active:scale-95">
          <PlusCircle size={18} /> <span className="text-sm font-bold">Add Course</span>
        </button>
      </div>

      <AnimatePresence>
        {isModalOpen && (
            <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
                <motion.div initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }} className="w-full max-w-md bg-white dark:bg-[#1A1A1A] rounded-3xl p-6 shadow-2xl">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-xl font-bold text-slate-900 dark:text-white">{isEditMode ? 'Edit Course' : 'Add Course'}</h2>
                        <button onClick={() => setIsModalOpen(false)}><X className="text-slate-400" /></button>
                    </div>

                    <div className="space-y-4">
                        <div>
                            <label className="text-xs font-bold text-slate-400 uppercase ml-1">Course Code</label>
                            <input value={courseForm.code} onChange={e => setCourseForm({...courseForm, code: e.target.value.toUpperCase()})} className="w-full bg-slate-100 dark:bg-black/30 border border-slate-200 dark:border-white/10 p-3 rounded-xl text-slate-900 dark:text-white font-bold" placeholder="e.g. CHEM113" />
                        </div>
                        <div>
                            <label className="text-xs font-bold text-slate-400 uppercase ml-1">Course Name</label>
                            <input value={courseForm.name} onChange={e => setCourseForm({...courseForm, name: e.target.value})} className="w-full bg-slate-100 dark:bg-black/30 border border-slate-200 dark:border-white/10 p-3 rounded-xl text-slate-900 dark:text-white" placeholder="e.g. Foundation Chemistry" />
                        </div>
                        
                        <div>
                             <label className="flex items-center gap-3 p-3 bg-slate-50 dark:bg-white/5 rounded-xl cursor-pointer">
                                <input 
                                    type="checkbox" 
                                    checked={courseForm.isPending} 
                                    onChange={e => setCourseForm({...courseForm, isPending: e.target.checked})}
                                    className="w-5 h-5 rounded accent-emerald-500"
                                />
                                <span className="text-sm font-bold text-slate-700 dark:text-white/80">Not yet graded (Registered)</span>
                             </label>
                        </div>

                        {!courseForm.isPending && (
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="text-xs font-bold text-slate-400 uppercase ml-1">Credits</label>
                                    <select value={courseForm.credits} onChange={e => setCourseForm({...courseForm, credits: e.target.value})} className="w-full bg-slate-100 dark:bg-black/30 border border-slate-200 dark:border-white/10 p-3 rounded-xl text-slate-900 dark:text-white font-bold">
                                        {[1,2,3,4,6].map(c => <option key={c} value={c}>{c}</option>)}
                                    </select>
                                </div>
                                <div>
                                    <label className="text-xs font-bold text-slate-400 uppercase ml-1">{gradingSystem === 'CWA' ? 'Mark' : 'Grade'}</label>
                                    {gradingSystem === 'CWA' ? (
                                        <input type="number" min="0" max="100" value={courseForm.mark} onChange={e => setCourseForm({...courseForm, mark: e.target.value})} className="w-full bg-slate-100 dark:bg-black/30 border border-slate-200 dark:border-white/10 p-3 rounded-xl text-slate-900 dark:text-white font-bold" placeholder="e.g. 85" />
                                    ) : (
                                        <select value={courseForm.grade} onChange={e => setCourseForm({...courseForm, grade: e.target.value})} className="w-full bg-slate-100 dark:bg-black/30 border border-slate-200 dark:border-white/10 p-3 rounded-xl text-slate-900 dark:text-white font-bold">
                                            {['A','B+','B','C+','C','D+','D','E','F'].map(g => <option key={g} value={g}>{g}</option>)}
                                        </select>
                                    )}
                                </div>
                            </div>
                        )}

                        <button onClick={handleSave} className="w-full bg-emerald-500 text-white font-bold py-4 rounded-xl mt-4 active:scale-95 transition-transform flex items-center justify-center gap-2">
                             {isEditMode ? <Edit3 size={18}/> : <PlusCircle size={18}/>} 
                             {isEditMode ? 'Update Course' : 'Add Course'}
                        </button>
                    </div>
                </motion.div>
            </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
