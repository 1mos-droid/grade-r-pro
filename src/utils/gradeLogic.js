export const GRADE_SCALE = {
  'A': 4.0, 'B+': 3.5, 'B': 3.0, 'C+': 2.5, 
  'C': 2.0, 'D+': 1.5, 'D': 1.0, 'F': 0.0
};

export const calculateSemesterStats = (courses) => {
  let totalPoints = 0;
  let totalCredits = 0;

  courses.forEach(course => {
    // Only count if grade is valid
    if (GRADE_SCALE[course.grade] !== undefined) {
      const points = GRADE_SCALE[course.grade];
      totalPoints += points * parseInt(course.credits);
      totalCredits += parseInt(course.credits);
    }
  });

  const gpa = totalCredits === 0 ? 0 : (totalPoints / totalCredits);
  return {
    gpa: gpa.toFixed(2),
    totalCredits,
    courseCount: courses.length
  };
};

export const calculateCGPA = (levels) => {
  let totalPoints = 0;
  let totalCredits = 0;

  // Iterate through all levels and semesters
  Object.values(levels).forEach(level => {
    level.semesters.forEach(sem => {
      sem.courses.forEach(course => {
        if (GRADE_SCALE[course.grade] !== undefined) {
          totalPoints += GRADE_SCALE[course.grade] * parseInt(course.credits);
          totalCredits += parseInt(course.credits);
        }
      });
    });
  });

  return totalCredits === 0 ? "0.00" : (totalPoints / totalCredits).toFixed(2);
};
