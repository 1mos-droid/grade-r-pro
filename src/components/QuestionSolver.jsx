import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, CheckCircle, XCircle, Eye, EyeOff, PlayCircle, BookOpen } from 'lucide-react';

export default function QuestionSolver({ examData, onBack }) {
  const [mode, setMode] = useState(null); // 'read' or 'solve'

  if (!mode) {
    return (
      <div className="fixed inset-0 z-50 bg-slate-50 dark:bg-[#0a0a0a] flex flex-col items-center justify-center p-6">
        <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-2 text-center">{examData.title}</h2>
        <p className="text-slate-500 dark:text-white/40 mb-10 text-center">How would you like to proceed?</p>
        
        <div className="grid gap-4 w-full max-w-sm">
            <button 
                onClick={() => setMode('solve')}
                className="p-6 bg-emerald-500 text-white rounded-3xl font-bold flex items-center justify-between hover:scale-105 transition-transform"
            >
                <div className="flex items-center gap-4">
                    <PlayCircle size={32} />
                    <div className="text-left">
                        <p className="text-lg">Solve In-App</p>
                        <p className="text-xs opacity-80 font-normal">Interactive Quiz Mode</p>
                    </div>
                </div>
            </button>
            <button 
                onClick={() => setMode('read')}
                className="p-6 bg-white dark:bg-[#121212] border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white rounded-3xl font-bold flex items-center justify-between hover:scale-105 transition-transform"
            >
                <div className="flex items-center gap-4">
                    <BookOpen size={32} className="text-emerald-500" />
                    <div className="text-left">
                        <p className="text-lg">Read Questions</p>
                        <p className="text-xs opacity-50 font-normal">View Questions & Answers</p>
                    </div>
                </div>
            </button>
        </div>
        <button onClick={onBack} className="mt-12 text-slate-400 font-bold text-sm">Cancel</button>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 bg-slate-50 dark:bg-[#0a0a0a] overflow-y-auto">
      <div className="max-w-3xl mx-auto p-6 min-h-screen pb-20">
        <div className="flex items-center justify-between mb-8 sticky top-0 bg-slate-50/90 dark:bg-[#0a0a0a]/90 backdrop-blur-md py-4 z-10">
            <button onClick={() => setMode(null)} className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-white/10">
                <ArrowLeft size={20} className="text-slate-900 dark:text-white" />
            </button>
            <h3 className="font-bold text-slate-900 dark:text-white truncate max-w-[200px]">{examData.title}</h3>
            <div className="w-8" />
        </div>

        <div className="space-y-6">
            {examData.questions.map((q, index) => (
                <QuestionCard key={q.id} question={q} index={index} mode={mode} />
            ))}
        </div>
      </div>
    </div>
  );
}

function QuestionCard({ question, index, mode }) {
  const [selected, setSelected] = useState(null);
  const [showAnswer, setShowAnswer] = useState(mode === 'read');

  const isCorrect = selected === question.answer;

  return (
    <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: index * 0.1 }}
        className="bg-white dark:bg-[#121212] border border-slate-200 dark:border-white/10 p-6 rounded-3xl"
    >
        <div className="flex gap-4 mb-4">
            <span className="flex-shrink-0 w-8 h-8 rounded-full bg-emerald-100 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-500 font-bold flex items-center justify-center text-sm">
                {index + 1}
            </span>
            <p className="font-bold text-slate-800 dark:text-white leading-relaxed pt-1">{question.text}</p>
        </div>

        <div className="space-y-2 ml-12">
            {question.options.map((opt) => {
                let styles = "border-slate-200 dark:border-white/10 hover:bg-slate-50 dark:hover:bg-white/5";
                
                // Solve Mode Logic
                if (mode === 'solve' && selected) {
                    if (opt === question.answer) styles = "bg-emerald-100 dark:bg-emerald-500/20 border-emerald-500 text-emerald-700 dark:text-emerald-400";
                    else if (opt === selected) styles = "bg-rose-100 dark:bg-rose-500/20 border-rose-500 text-rose-700 dark:text-rose-400";
                    else styles = "opacity-50 border-transparent";
                }
                
                // Read Mode Logic
                if (mode === 'read' && opt === question.answer) {
                     styles = "bg-emerald-100 dark:bg-emerald-500/20 border-emerald-500 text-emerald-700 dark:text-emerald-400 font-bold";
                }

                return (
                    <button
                        key={opt}
                        disabled={mode === 'read' || selected !== null}
                        onClick={() => setSelected(opt)}
                        className={`w-full text-left p-3 rounded-xl border text-sm transition-all ${styles} text-slate-600 dark:text-white/80`}
                    >
                        {opt}
                    </button>
                );
            })}
        </div>

        {/* Feedback Section */}
        <AnimatePresence>
            {(selected || mode === 'read') && (
                <motion.div 
                    initial={{ height: 0, opacity: 0 }} 
                    animate={{ height: 'auto', opacity: 1 }}
                    className="ml-12 mt-4 pt-4 border-t border-slate-100 dark:border-white/5"
                >
                    {mode === 'solve' && (
                        <div className={`flex items-center gap-2 mb-2 font-bold ${isCorrect ? 'text-emerald-500' : 'text-rose-500'}`}>
                            {isCorrect ? <CheckCircle size={16} /> : <XCircle size={16} />}
                            <span>{isCorrect ? 'Correct!' : `Incorrect. Answer: ${question.answer}`}</span>
                        </div>
                    )}
                    <p className="text-xs text-slate-500 dark:text-white/40 italic">
                        <span className="font-bold not-italic">Explanation:</span> {question.explanation}
                    </p>
                </motion.div>
            )}
        </AnimatePresence>
    </motion.div>
  );
}
