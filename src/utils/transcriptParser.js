// --- PDF LOADER ---
export const extractTextFromPDF = async (file) => {
  if (!window.pdfjsLib) {
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js';
    document.head.appendChild(script);
    await new Promise(resolve => script.onload = resolve);
    window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
  }

  const arrayBuffer = await file.arrayBuffer();
  const pdf = await window.pdfjsLib.getDocument(arrayBuffer).promise;
  
  let fullText = '';
  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i);
    const textContent = await page.getTextContent();
    const pageText = textContent.items.map(item => item.str).join(' '); // Join with single space
    fullText += pageText + '\n\n'; 
  }

  return fullText;
};

// --- SMART UG PARSER ---
export const parseTranscriptText = (text, gradingSystem = 'CGPA') => {
  const extractedCourses = [];
  const seenCodes = new Set();

  // 1. Map Semester Headers to their positions in text
  // We look for "FIRST SEMESTER" or "SECOND SEMESTER"
  const semesterHeaders = [];
  const headerRegex = /(FIRST|SECOND)\s+SEMESTER/gi;
  let headerMatch;
  while ((headerMatch = headerRegex.exec(text)) !== null) {
    semesterHeaders.push({
        index: headerMatch.index,
        type: headerMatch[1].toUpperCase() === 'FIRST' ? 1 : 2
    });
  }

  // 2. Find Courses
  // UG Format often has code like "CHEM113" or "UGRC 150"
  const courseCodeRegex = /\b([A-Z]{3,4})\s?(\d{3})\b/gi;
  const gradeRegex = /\b([A-D][+]?|F|E)\b/; // Added 'E' for UG Fail/Pass
  const markRegex = /\b(\d{2,3})\b/; 
  const creditRegex = /\b([1-6])\b/;

  let match;
  while ((match = courseCodeRegex.exec(text)) !== null) {
    const fullCode = `${match[1].toUpperCase()}${match[2]}`;
    
    if (seenCodes.has(fullCode)) continue;

    // --- SMART BUCKETING ---
    // A. Level Detection: Look at the first digit of the number part (e.g. 113 -> Level 100)
    const levelDigit = parseInt(match[2][0]); 
    const estimatedLevel = levelDigit * 100; // 1 -> 100, 2 -> 200, 4 -> 400

    // B. Semester Detection: Find the closest header BEFORE this course
    let estimatedSemester = 1; // Default
    // Filter headers that appeared BEFORE this course match
    const previousHeaders = semesterHeaders.filter(h => h.index < match.index);
    if (previousHeaders.length > 0) {
        // The last header seen is the one this course belongs to
        estimatedSemester = previousHeaders[previousHeaders.length - 1].type;
    }

    // --- DATA EXTRACTION ---
    const startIndex = match.index + match[0].length;
    // Look ahead 80 chars for Grade/Credits
    const contextWindow = text.substring(startIndex, startIndex + 80);

    let grade = '';
    let mark = '';
    let credits = '3';

    // UG Specific: Check for "N/A" first (Registered courses)
    if (contextWindow.includes('N/A')) {
        grade = ''; // Pending
    } else {
        if (gradingSystem === 'CWA') {
            const mMatch = contextWindow.match(markRegex);
            if (mMatch) mark = mMatch[1];
        } else {
            const gMatch = contextWindow.match(gradeRegex);
            if (gMatch) grade = gMatch[1];
        }
    }

    const credMatch = contextWindow.match(creditRegex);
    if (credMatch) credits = credMatch[1];

    extractedCourses.push({
        id: Date.now() + Math.random(),
        code: fullCode,
        name: "Imported Course",
        credits: credits,
        grade: grade,
        mark: mark,
        isPending: !grade && !mark,
        // New metadata for auto-sorting
        targetLevel: estimatedLevel,
        targetSemId: estimatedSemester 
    });
    
    seenCodes.add(fullCode);
  }

  return extractedCourses;
};
