// Mock student data (from admission records)
let studentData = {
  id: "STU001",
  studentId: "STU001",
  name: "Alice Johnson",
  email: "alice.johnson@college.edu",
  phone: "1234567890",
  department: "Computer Science",
  program: "Bachelor of Science in Computer Science",
  session: "2024-2025",
  currentSemester: 3,
  admissionDate: "2024-08-15",
  status: "active"
};

// Mock marks data
let marks = {
  sem1: {
    semester: 1,
    cgpa: 3.8,
    totalCredits: 18,
    earnedCredits: 18,
    subjects: [
      { code: "CS101", name: "Programming Fundamentals", credits: 3, marks: 85, grade: "A" },
      { code: "CS102", name: "Discrete Mathematics", credits: 3, marks: 82, grade: "A-" },
      { code: "ENG101", name: "English Composition", credits: 3, marks: 88, grade: "A" },
      { code: "MATH101", name: "Calculus I", credits: 3, marks: 90, grade: "A+" },
      { code: "PHY101", name: "Physics I", credits: 3, marks: 78, grade: "B+" }
    ]
  },
  sem2: {
    semester: 2,
    cgpa: 3.7,
    totalCredits: 18,
    earnedCredits: 18,
    subjects: [
      { code: "CS201", name: "Object Oriented Programming", credits: 3, marks: 86, grade: "A" },
      { code: "CS202", name: "Data Structures", credits: 3, marks: 84, grade: "A-" },
      { code: "MATH202", name: "Linear Algebra", credits: 3, marks: 79, grade: "B+" },
      { code: "STAT101", name: "Probability & Statistics", credits: 3, marks: 81, grade: "A-" },
      { code: "CS203", name: "Digital Logic Design", credits: 3, marks: 76, grade: "B+" }
    ]
  },
  sem3: {
    semester: 3,
    cgpa: 3.9,
    totalCredits: 18,
    earnedCredits: 18,
    subjects: [
      { code: "CS301", name: "Database Systems", credits: 3, marks: 92, grade: "A+" },
      { code: "CS302", name: "Operating Systems", credits: 3, marks: 88, grade: "A" },
      { code: "CS303", name: "Computer Networks", credits: 3, marks: 85, grade: "A" },
      { code: "CS304", name: "Software Engineering", credits: 3, marks: 90, grade: "A+" },
      { code: "MATH301", name: "Numerical Methods", credits: 3, marks: 82, grade: "A-" }
    ]
  }
};

// Mock attendance data (current semester)
let attendanceData = {
  currentSemester: 3,
  overall: 87.5,
  subjects: [
    { code: "CS301", name: "Database Systems", totalClasses: 30, attended: 27, percentage: 90.0 },
    { code: "CS302", name: "Operating Systems", totalClasses: 28, attended: 24, percentage: 85.7 },
    { code: "CS303", name: "Computer Networks", totalClasses: 28, attended: 25, percentage: 89.3 },
    { code: "CS304", name: "Software Engineering", totalClasses: 26, attended: 22, percentage: 84.6 },
    { code: "MATH301", name: "Numerical Methods", totalClasses: 24, attended: 20, percentage: 83.3 }
  ]
};

// Mock fee data
let feeData = {
  totalFee: 150000,
  paidAmount: 112500,
  dueAmount: 37500,
  status: "Partially Paid",
  paymentHistory: [
    { id: 1, date: "2024-08-20", amount: 37500, receiptNo: "REC-2024-001", remark: "Semester 1 Fee" },
    { id: 2, date: "2025-01-15", amount: 37500, receiptNo: "REC-2025-002", remark: "Semester 2 Fee" },
    { id: 3, date: "2025-03-10", amount: 37500, receiptNo: "REC-2025-003", remark: "Semester 3 Fee" }
  ]
};

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const studentService = {
  // Get student profile
  getStudentProfile: async () => {
    await delay(500);
    return { ...studentData };
  },

  // Get marks by semester
  getMarksBySemester: async (semester) => {
    await delay(300);
    const semKey = `sem${semester}`;
    if (marks[semKey]) {
      return { ...marks[semKey] };
    }
    return null;
  },

  // Get all marks (for summary)
  getAllMarks: async () => {
    await delay(500);
    const allSemesters = Object.values(marks);
    const latestSemester = allSemesters[allSemesters.length - 1];
    const overallCGPA = allSemesters.reduce((sum, s) => sum + s.cgpa, 0) / allSemesters.length;
    return {
      semesters: allSemesters,
      overallCGPA: overallCGPA.toFixed(2),
      totalCreditsEarned: allSemesters.reduce((sum, s) => sum + s.earnedCredits, 0),
      latestResult: latestSemester
    };
  },

  // Get attendance
  getAttendance: async () => {
    await delay(400);
    return { ...attendanceData };
  },

  // Get fee details
  getFeeDetails: async () => {
    await delay(400);
    return { ...feeData };
  },

  // Get dashboard summary
  getDashboardSummary: async () => {
    await delay(300);
    const marksSummary = await studentService.getAllMarks();
    const attendance = await studentService.getAttendance();
    const fee = await studentService.getFeeDetails();
    
    return {
      student: studentData,
      currentSemester: studentData.currentSemester,
      overallAttendance: attendance.overall,
      latestCGPA: marksSummary.latestResult?.cgpa || 0,
      feeStatus: fee.status
    };
  }
};