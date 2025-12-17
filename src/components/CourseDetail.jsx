import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Book, Users, TrendingUp, AlertCircle, Search, FileText } from 'lucide-react';
import PastQuestions from './PastQuestions';

const StatCard = ({ icon: Icon, label, value, color }) => (
  <div className="bg-white/5 border border-white/10 p-4 rounded-2xl">
    <div className="flex items-center gap-3 mb-2">
      <div className="p-2 rounded-lg bg-white/5 text-emerald-400">
        <Icon size={16} />
      </div>
      <p className="text-white/40 text-[10px] uppercase tracking-wider">{label}</p>
    </div>
    <p className="text-xl font-bold">{value}</p>
  </div>
);

export default function CourseDetail({ onBack }) {
  const [tab, setTab] = useState('info');

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-2xl mx-auto p-6"
    >
      <button onClick={onBack} className="flex items-center gap-2 text-white/40 hover:text-white mb-8 transition-colors">
        <ArrowLeft size={18} /> Back
      </button>

      <div className="mb-8">
        <h1 className="text-3xl font-black mb-1">CHEM113</h1>
        <p className="text-white/40 text-sm uppercase tracking-widest">Foundation Chemistry I</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-6 border-b border-white/10 mb-8">
        {['info', 'questions'].map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={"pb-4 text-sm font-bold capitalize transition-all " + (tab === t ? "text-emerald-400 border-b-2 border-emerald-400" : "text-white/30")}
          >
            {t === 'info' ? 'Course Info' : 'Past Questions'}
          </button>
        ))}
      </div>

      {tab === 'info' ? (
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <StatCard icon={TrendingUp} label="Pass Rate" value="39%" />
            <StatCard icon={AlertCircle} label="Fail Rate" value="61%" />
            <StatCard icon={Book} label="Grade" value="D+" />
            <StatCard icon={Users} label="Students" value="418" />
          </div>
          <div className="bg-white/5 border border-white/10 p-6 rounded-[2rem]">
            <p className="text-white/60 text-sm leading-relaxed">
              An in-depth exploration of core concepts, assessment formats, and real-world applications.
            </p>
          </div>
        </div>
      ) : (
        <PastQuestions />
      )}
    </motion.div>
  );
}
