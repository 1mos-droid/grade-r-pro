import React, { useState, useEffect } from 'react';
import Dashboard from './components/Dashboard';
import SemesterView from './components/SemesterView';
import CourseDetail from './components/CourseDetail';
import Settings from './components/Settings';
import Auth from './components/Auth'; // New Auth Component
import { useData } from './context/DataContext';

export default function App() {
  const { user } = useData(); // Check if user is logged in
  
  const [view, setView] = useState('dashboard');
  const [currentSemester, setCurrentSemester] = useState(null);
  const [currentCourse, setCurrentCourse] = useState(null);
  const [isDark, setIsDark] = useState(true);

  // Theme Logic
  useEffect(() => {
    const stored = localStorage.getItem('theme');
    if (stored === 'light') {
      setIsDark(false);
      document.documentElement.classList.remove('dark');
    } else {
      setIsDark(true);
      document.documentElement.classList.add('dark');
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = !isDark;
    setIsDark(newTheme);
    localStorage.setItem('theme', newTheme ? 'dark' : 'light');
    if (newTheme) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  };

  const handleSelectSemester = (semData) => { setCurrentSemester(semData); setView('semester'); };
  const handleSelectCourse = (courseData) => { setCurrentCourse(courseData); setView('course'); };

  // --- AUTH GUARD ---
  if (!user) {
    return (
        <div className="transition-colors duration-300 bg-slate-50 dark:bg-[#0a0a0a]">
            <Auth />
        </div>
    );
  }

  return (
    <div className="min-h-screen transition-colors duration-300 bg-slate-50 dark:bg-[#0a0a0a] text-slate-900 dark:text-white">
      
      {view === 'dashboard' && (
        <Dashboard 
            onSelectSemester={handleSelectSemester} 
            onOpenSettings={() => setView('settings')}
        />
      )}
      
      {view === 'semester' && (
        <SemesterView 
          semester={currentSemester} 
          onSelectCourse={handleSelectCourse}
          onBack={() => setView('dashboard')}
        />
      )}

      {view === 'course' && (
        <CourseDetail 
          course={currentCourse}
          onBack={() => setView('semester')} 
        />
      )}

      {view === 'settings' && (
        <Settings 
            onBack={() => setView('dashboard')} 
            isDark={isDark}
            toggleTheme={toggleTheme}
        />
      )}
    </div>
  );
}
