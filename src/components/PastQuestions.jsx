import React, { useState } from 'react';
import { Search, FileText, Download } from 'lucide-react';

const QUESTIONS = [
  { id: 1, year: '2023', title: 'Mid-Semester Exam', type: 'PDF' },
  { id: 2, year: '2022', title: 'End of Semester Finals', type: 'PDF' },
  { id: 3, year: '2022', title: 'Chemistry Lab Quiz 1', type: 'DOCX' },
];

export default function PastQuestions() {
  const [query, setQuery] = useState('');

  const filtered = QUESTIONS.filter(q => 
    q.title.toLowerCase().includes(query.toLowerCase()) || q.year.includes(query)
  );

  return (
    <div className="mt-8">
      <div className="relative mb-6">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" size={18} />
        <input 
          type="text"
          placeholder="Search years or exams..."
          className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:border-emerald-500/50 transition-colors"
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <div className="space-y-3">
        {filtered.map(q => (
          <div key={q.id} className="flex items-center justify-between p-4 bg-[#121212] border border-white/5 rounded-2xl hover:border-white/20 transition-all group">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center text-emerald-400">
                <FileText size={20} />
              </div>
              <div>
                <p className="font-bold text-sm">{q.title}</p>
                <p className="text-[10px] text-white/40 uppercase tracking-widest">{q.year} • {q.type}</p>
              </div>
            </div>
            <button className="p-2 bg-white/5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity">
              <Download size={16} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
