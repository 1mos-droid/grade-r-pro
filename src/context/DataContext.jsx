import React, { createContext, useContext, useState, useEffect } from 'react';
import { calculateCumulative } from '../utils/gradeLogic';

const DataContext = createContext();

const INITIAL_LEVELS = [
  { id: 100, label: 'Level 100', semesters: [{ id: '1-1', name: 'Semester 1', courses: [] }, { id: '1-2', name: 'Semester 2', courses: [] }] },
  { id: 200, label: 'Level 200', semesters: [{ id: '2-1', name: 'Semester 1', courses: [] }, { id: '2-2', name: 'Semester 2', courses: [] }] },
  { id: 300, label: 'Level 300', semesters: [{ id: '3-1', name: 'Semester 1', courses: [] }, { id: '3-2', name: 'Semester 2', courses: [] }] },
  { id: 400, label: 'Level 400', semesters: [{ id: '4-1', name: 'Semester 1', courses: [] }, { id: '4-2', name: 'Semester 2', courses: [] }] }
];

const API_URL = 'http://localhost:5000/api';

export function DataProvider({ children }) {
  const [user, setUser] = useState(null);
  const [levels, setLevels] = useState(INITIAL_LEVELS);
  const [token, setToken] = useState(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('grade-r-user');
    const savedToken = localStorage.getItem('grade-r-token');
    
    if (savedUser && savedToken) {
        const parsedUser = JSON.parse(savedUser);
        setUser(parsedUser);
        setToken(savedToken);
        if (parsedUser.levels && parsedUser.levels.length > 0) {
            setLevels(parsedUser.levels);
        }
    }
  }, []);

  const syncData = async (newLevels) => {
    setLevels(newLevels); 
    if (token) {
        try {
            await fetch(`${API_URL}/data/sync`, {
                method: 'PUT',
                headers: { 
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ levels: newLevels })
            });
            const updatedUser = { ...user, levels: newLevels };
            localStorage.setItem('grade-r-user', JSON.stringify(updatedUser));
        } catch (err) {
            console.error("Sync failed", err);
        }
    }
  };

  const signup = async (userData) => {
    try {
        const res = await fetch(`${API_URL}/auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ ...userData, levels: INITIAL_LEVELS })
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.message);

        setUser(data);
        setToken(data.token);
        setLevels(data.levels || INITIAL_LEVELS);
        localStorage.setItem('grade-r-user', JSON.stringify(data));
        localStorage.setItem('grade-r-token', data.token);
        return true;
    } catch (err) {
        alert(err.message);
        return false;
    }
  };

  const login = async (email, password) => {
    try {
        const res = await fetch(`${API_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.message);

        setUser(data);
        setToken(data.token);
        if(data.levels && data.levels.length > 0) setLevels(data.levels);
        else setLevels(INITIAL_LEVELS);
        
        localStorage.setItem('grade-r-user', JSON.stringify(data));
        localStorage.setItem('grade-r-token', data.token);
        return true;
    } catch (err) {
        alert(err.message);
        return false;
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    setLevels(INITIAL_LEVELS);
    localStorage.removeItem('grade-r-user');
    localStorage.removeItem('grade-r-token');
  };

  const updateUserProfile = async (updates) => {
    const updatedUser = { ...user, ...updates };
    setUser(updatedUser);
    localStorage.setItem('grade-r-user', JSON.stringify(updatedUser));
    if (token) {
        await fetch(`${API_URL}/users/profile`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
            body: JSON.stringify(updates)
        });
    }
  };

  // --- COURSE MANAGEMENT ---

  // Add (or Overwrite if same code exists)
  const addCourse = (levelId, semesterId, course) => {
    const newLevels = levels.map(lvl => {
      if (lvl.id !== levelId) return lvl;
      return {
        ...lvl,
        semesters: lvl.semesters.map(sem => {
          if (sem.id !== semesterId) return sem;
          
          // Check if course with same CODE exists
          const existingIndex = sem.courses.findIndex(c => c.code === course.code);
          let newCourses = [...sem.courses];

          if (existingIndex >= 0) {
             // OVERWRITE existing
             newCourses[existingIndex] = { ...course, id: sem.courses[existingIndex].id }; // Keep old ID
          } else {
             // ADD new
             newCourses.push({ ...course, id: Date.now().toString() });
          }
          return { ...sem, courses: newCourses };
        })
      };
    });
    syncData(newLevels);
  };

  // Edit specific course by ID
  const updateCourse = (levelId, semesterId, courseId, updatedData) => {
    const newLevels = levels.map(lvl => {
        if (lvl.id !== levelId) return lvl;
        return {
            ...lvl,
            semesters: lvl.semesters.map(sem => {
                if (sem.id !== semesterId) return sem;
                return {
                    ...sem,
                    courses: sem.courses.map(c => c.id === courseId ? { ...c, ...updatedData } : c)
                };
            })
        };
    });
    syncData(newLevels);
  };

  // Smart Bulk Import (Prevents Duplicates)
  const bulkAddCourses = (coursesToAdd) => {
      let newLevels = JSON.parse(JSON.stringify(levels));

      coursesToAdd.forEach(course => {
          const levelId = course.targetLevel || 100;
          const levelPrefix = levelId / 100; 
          const semesterId = `${levelPrefix}-${course.targetSemId}`;

          const lvlIndex = newLevels.findIndex(l => l.id === levelId);
          if (lvlIndex === -1) return;

          const semIndex = newLevels[lvlIndex].semesters.findIndex(s => s.id === semesterId);
          if (semIndex === -1) return;

          // Check duplicate by Code
          const existingCourses = newLevels[lvlIndex].semesters[semIndex].courses;
          const matchIndex = existingCourses.findIndex(c => c.code === course.code);

          if (matchIndex >= 0) {
              // REPLACE old with new (Transcript is the source of truth)
              // We preserve the ID so React doesn't lose track, but update everything else
              newLevels[lvlIndex].semesters[semIndex].courses[matchIndex] = {
                  ...course,
                  id: existingCourses[matchIndex].id 
              };
          } else {
              // ADD new
              newLevels[lvlIndex].semesters[semIndex].courses.push({
                  ...course,
                  id: Date.now() + Math.random().toString()
              });
          }
      });

      syncData(newLevels);
  };

  const deleteCourse = (levelId, semesterId, courseId) => {
    const newLevels = levels.map(lvl => {
      if (lvl.id !== levelId) return lvl;
      return {
        ...lvl,
        semesters: lvl.semesters.map(sem => {
          if (sem.id !== semesterId) return sem;
          return { ...sem, courses: sem.courses.filter(c => c.id !== courseId) };
        })
      };
    });
    syncData(newLevels);
  };

  const resetData = () => {
    if(confirm("Wipe all data?")) syncData(INITIAL_LEVELS);
  }

  const getCumulative = () => calculateCumulative(levels, user?.gradingSystem || 'CGPA');

  return (
    <DataContext.Provider value={{ 
      user, signup, login, logout, updateUserProfile,
      levels, addCourse, updateCourse, bulkAddCourses, deleteCourse, resetData, getCumulative 
    }}>
      {children}
    </DataContext.Provider>
  );
}

export const useData = () => useContext(DataContext);
