import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GraduationCap, ArrowRight, User, Mail, Lock, Book, Calendar, Building2, Calculator } from 'lucide-react';
import { useData } from '../context/DataContext';

// Reusable Input Component
const Input = ({ icon: Icon, ...props }) => (
  <div className="relative mb-4">
    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
      <Icon size={18} />
    </div>
    <input 
      {...props}
      className="w-full bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl py-4 pl-12 pr-4 text-sm font-bold text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-white/30 focus:outline-none focus:border-emerald-500 transition-colors"
    />
  </div>
);

// Reusable Select Component
const Select = ({ icon: Icon, options, ...props }) => (
  <div className="relative mb-4">
    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
      <Icon size={18} />
    </div>
    <select 
      {...props}
      className="w-full bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl py-4 pl-12 pr-4 text-sm font-bold text-slate-900 dark:text-white appearance-none focus:outline-none focus:border-emerald-500 transition-colors"
    >
      {options.map(opt => (
        <option key={opt.value} value={opt.value}>{opt.label}</option>
      ))}
    </select>
  </div>
);

export default function Auth() {
  const { login, signup } = useData();
  const [isLogin, setIsLogin] = useState(true);
  
  // Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    university: 'University of Ghana',
    gradingSystem: 'CGPA', // Default
    program: '',
    year: '1',
    duration: '4'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isLogin) {
      login(formData.email, formData.password);
    } else {
      if (!formData.name || !formData.program) return alert("Please fill all fields");
      signup(formData);
    }
  };

  const UNIVERSITIES = [
    { value: 'University of Ghana', label: 'University of Ghana (UG)' },
    { value: 'KNUST', label: 'KNUST' },
    { value: 'UCC', label: 'University of Cape Coast' },
    { value: 'UEW', label: 'UEW' },
    { value: 'UPSA', label: 'UPSA' },
    { value: 'Ashesi', label: 'Ashesi University' },
    { value: 'Other', label: 'Other' }
  ];

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-slate-50 dark:bg-[#0a0a0a]">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="w-full max-w-md"
      >
        {/* Logo */}
        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-emerald-500 rounded-2xl flex items-center justify-center shadow-2xl shadow-emerald-500/30 mx-auto mb-6 text-white dark:text-black">
            <GraduationCap size={32} />
          </div>
          <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tighter italic">GRADE-R <span className="text-emerald-500">PRO</span></h1>
          <p className="text-slate-400 dark:text-white/40 font-medium mt-2">
            {isLogin ? "Welcome back, Scholar." : "Start your academic journey."}
          </p>
        </div>

        {/* Form Card */}
        <div className="bg-white dark:bg-[#121212] p-8 rounded-[2rem] shadow-xl shadow-slate-200/50 dark:shadow-none border border-slate-100 dark:border-white/10">
          <form onSubmit={handleSubmit}>
            <AnimatePresence mode='wait'>
              {!isLogin && (
                <motion.div 
                  initial={{ height: 0, opacity: 0 }} 
                  animate={{ height: 'auto', opacity: 1 }} 
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <Input icon={User} placeholder="Full Name" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
                  
                  {/* University Selector */}
                  <Select 
                    icon={Building2}
                    options={UNIVERSITIES}
                    value={formData.university} 
                    onChange={e => setFormData({...formData, university: e.target.value})} 
                  />

                  {/* Grading System Selector */}
                  <div className="grid grid-cols-1 gap-4">
                    <Select 
                        icon={Calculator}
                        options={[
                            { value: 'CGPA', label: 'CGPA (4.0 Scale)' },
                            { value: 'CWA', label: 'CWA (Weighted Average)' }
                        ]}
                        value={formData.gradingSystem}
                        onChange={e => setFormData({...formData, gradingSystem: e.target.value})}
                    />
                  </div>

                  <Input icon={Book} placeholder="Program (e.g. BSc Physics)" value={formData.program} onChange={e => setFormData({...formData, program: e.target.value})} />
                  
                  <div className="grid grid-cols-2 gap-4 mb-4">
                     <Select 
                        icon={Calendar}
                        options={[1,2,3,4,5,6].map(y => ({ value: y, label: `Level ${y}00` }))}
                        value={formData.year} 
                        onChange={e => setFormData({...formData, year: e.target.value})} 
                     />
                     <Select 
                        icon={Calendar}
                        options={[1,2,3,4,5,6].map(y => ({ value: y, label: `${y} Years` }))}
                        value={formData.duration} 
                        onChange={e => setFormData({...formData, duration: e.target.value})} 
                     />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <Input icon={Mail} type="email" placeholder="Email Address" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
            <Input icon={Lock} type="password" placeholder="Password" value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})} />

            <button 
              type="submit"
              className="w-full bg-emerald-500 text-white font-bold py-4 rounded-xl mt-4 hover:bg-emerald-400 transition-colors active:scale-95 flex items-center justify-center gap-2"
            >
              {isLogin ? "Log In" : "Create Account"} <ArrowRight size={18} />
            </button>
          </form>
        </div>

        {/* Toggle */}
        <div className="text-center mt-8">
          <p className="text-slate-400 dark:text-white/40 text-sm">
            {isLogin ? "Don't have an account?" : "Already have an account?"}
            <button 
              onClick={() => setIsLogin(!isLogin)}
              className="ml-2 text-emerald-500 font-bold hover:underline"
            >
              {isLogin ? "Sign Up" : "Log In"}
            </button>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
