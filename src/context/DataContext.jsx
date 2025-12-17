import React, { createContext, useContext, useState, useEffect } from 'react';
import { calculateSemesterStats, calculateCGPA } from '../utils/gradeLogic';

const DataContext = createContext();

const INITIAL_DATA = [
  {
    id: 100, label: 'Level 100',
    semesters: [
      { id: '1-1', name: 'Semester 1', courses: [] },
      { id: '1-2', name: 'Semester 2', courses: [] }
    ]
  },
  {
    id: 200, label: 'Level 200',
    semesters: [
      { id: '2-1', name: 'Semester 1', courses: [] },
      { id: '2-2', name: 'Semester 2', courses: [] }
    ]
  },
  {
    id: 300, label: 'Level 300',
    semesters: [
      { id: '3-1', name: 'Semester 1', courses: [] },
      { id: '3-2', name: 'Semester 2', courses: [] }
    ]
  },
  {
    id: 400, label: 'Level 400',
    semesters: [
      { id: '4-1', name: 'Semester 1', courses: [] },
      { id: '4-2', name: 'Semester 2', courses: [] }
    ]
  }
];

export function DataProvider({ children }) {
  const [levels, setLevels] = useState(() => {
    // Load from local storage on boot
    const saved = localStorage.getItem('grade-r-data');
    return saved ? JSON.parse(saved) : INITIAL_DATA;
  });

  // Save whenever levels change
  useEffect(() => {
    localStorage.setItem('grade-r-data', JSON.stringify(levels));
  }, [levels]);

  const addCourse = (levelId, semesterId, course) => {
    setLevels(prev => prev.map(lvl => {
      if (lvl.id !== levelId) return lvl;
      return {
        ...lvl,
        semesters: lvl.semesters.map(sem => {
          if (sem.id !== semesterId) return sem;
          return { ...sem, courses: [...sem.courses, { ...course, id: Date.now() }] };
        })
      };
    }));
  };

  const deleteCourse = (levelId, semesterId, courseId) => {
    setLevels(prev => prev.map(lvl => {
      if (lvl.id !== levelId) return lvl;
      return {
        ...lvl,
        semesters: lvl.semesters.map(sem => {
          if (sem.id !== semesterId) return sem;
          return { ...sem, courses: sem.courses.filter(c => c.id !== courseId) };
        })
      };
    }));
  };

  const resetData = () => {
    if(confirm("Are you sure? This will wipe all data.")) {
        setLevels(INITIAL_DATA);
        window.location.reload();
    }
  }

  const getCGPA = () => calculateCGPA(levels);

  return (
    <DataContext.Provider value={{ levels, addCourse, deleteCourse, resetData, getCGPA }}>
      {children}
    </DataContext.Provider>
  );
}

export const useData = () => useContext(DataContext);
