// University of Ghana Scale (Based on User Reference)
export const GRADE_SCALE = {
  'A': 4.0, 
  'B+': 3.5, 
  'B': 3.0, 
  'C+': 2.5, 
  'C': 2.0, 
  'D+': 1.5, 
  'D': 1.0, 
  'E': 1.0,  // <--- FIXED: Updated from 0.5 to 1.0 based on your image
  'F': 0.0
};

export const getGradeFromMark = (mark) => {
  const m = parseFloat(mark);
  if (isNaN(m)) return '-'; 
  if (m >= 80) return 'A';
  if (m >= 75) return 'B+';
  if (m >= 70) return 'B';
  if (m >= 65) return 'C+';
  if (m >= 60) return 'C';
  if (m >= 55) return 'D+';
  if (m >= 50) return 'D';
  if (m >= 45) return 'E'; 
  return 'F';
};

export const calculateSemesterStats = (courses, system = 'CGPA') => {
  let totalWeighted = 0;
  let totalCredits = 0;
  let gradedCoursesCount = 0;

  courses.forEach(course => {
    // SKIP Pending (No grade AND no mark)
    if (!course.grade && (course.mark === undefined || course.mark === '')) return;

    const credits = parseInt(course.credits || 0);
    
    if (system === 'CWA') {
      if (course.mark !== undefined && course.mark !== '') {
        totalWeighted += parseFloat(course.mark) * credits;
        totalCredits += credits;
        gradedCoursesCount++;
      }
    } else {
      let gradeLetter = course.grade;
      if (!gradeLetter && course.mark) gradeLetter = getGradeFromMark(course.mark);

      if (GRADE_SCALE[gradeLetter] !== undefined) {
        // GPT calculation: Credits * Grade Point
        totalWeighted += GRADE_SCALE[gradeLetter] * credits;
        totalCredits += credits;
        gradedCoursesCount++;
      }
    }
  });

  const average = totalCredits === 0 ? 0 : (totalWeighted / totalCredits);
  
  return {
    value: average.toFixed(2),
    totalCredits,
    courseCount: courses.length,
    gradedCount: gradedCoursesCount
  };
};

export const calculateCumulative = (levels, system = 'CGPA') => {
  let totalWeighted = 0;
  let totalCredits = 0;

  Object.values(levels).forEach(level => {
    level.semesters.forEach(sem => {
      sem.courses.forEach(course => {
        if (!course.grade && (course.mark === undefined || course.mark === '')) return;

        const credits = parseInt(course.credits || 0);

        if (system === 'CWA') {
           if (course.mark !== undefined && course.mark !== '') {
             totalWeighted += parseFloat(course.mark) * credits;
             totalCredits += credits;
           }
        } else {
           let gradeLetter = course.grade;
           if (!gradeLetter && course.mark) gradeLetter = getGradeFromMark(course.mark);

           if (GRADE_SCALE[gradeLetter] !== undefined) {
             totalWeighted += GRADE_SCALE[gradeLetter] * credits;
             totalCredits += credits;
           }
        }
      });
    });
  });

  return totalCredits === 0 ? "0.00" : (totalWeighted / totalCredits).toFixed(2);
};
