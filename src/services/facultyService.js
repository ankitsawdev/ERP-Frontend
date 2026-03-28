// Mock data
let faculty = {
  id: 1,
  name: "Dr. John Smith",
  department: "Computer Science",
  email: "john.smith@college.edu"
};

let courses = [
  {
    id: 1,
    code: "CS201",
    name: "Data Structures",
    department: "Computer Science",
    program: "BSCS",
    semester: 3,
    enrolledStudents: [
      { id: "STU001", name: "Alice Johnson", email: "alice@college.edu" },
      { id: "STU003", name: "Eve Davis", email: "eve@college.edu" }
    ]
  },
  {
    id: 2,
    code: "CS202",
    name: "Database Systems",
    department: "Computer Science",
    program: "BSCS",
    semester: 4,
    enrolledStudents: [
      { id: "STU001", name: "Alice Johnson", email: "alice@college.edu" },
      { id: "STU004", name: "Frank Miller", email: "frank@college.edu" }
    ]
  }
];

// Attendance records: key = `${courseId}_${date}`
let attendanceRecords = {
  "1_2025-03-26": {
    date: "2025-03-26",
    courseId: 1,
    records: [
      { studentId: "STU001", status: "present" },
      { studentId: "STU003", status: "absent" }
    ]
  },
  "1_2025-03-25": {
    date: "2025-03-25",
    courseId: 1,
    records: [
      { studentId: "STU001", status: "present" },
      { studentId: "STU003", status: "present" }
    ]
  }
};

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const facultyService = {
  // Get faculty profile (optional)
  getFacultyProfile: async () => {
    await delay(300);
    return { ...faculty };
  },

  // Get courses assigned to faculty
  getCourses: async () => {
    await delay(500);
    return courses.map(c => ({ ...c, studentCount: c.enrolledStudents.length }));
  },

  // Get students enrolled in a specific course
  getCourseStudents: async (courseId) => {
    await delay(300);
    const course = courses.find(c => c.id === courseId);
    if (!course) throw new Error("Course not found");
    return course.enrolledStudents;
  },

  // Get attendance for a specific course and date
  getAttendance: async (courseId, date) => {
    await delay(300);
    const key = `${courseId}_${date}`;
    if (attendanceRecords[key]) {
      return attendanceRecords[key].records;
    } else {
      // Return default absent for all students
      const students = await facultyService.getCourseStudents(courseId);
      return students.map(s => ({ studentId: s.id, status: "absent" }));
    }
  },

  // Save attendance for a course on a specific date
  saveAttendance: async (courseId, date, attendance) => {
    await delay(500);
    const key = `${courseId}_${date}`;
    attendanceRecords[key] = {
      date,
      courseId,
      records: attendance
    };
    return attendanceRecords[key];
  },

  // Get all attendance dates for a course (for history)
  getAttendanceDates: async (courseId) => {
    await delay(300);
    const dates = Object.keys(attendanceRecords)
      .filter(key => key.startsWith(`${courseId}_`))
      .map(key => attendanceRecords[key].date)
      .sort((a,b) => new Date(b) - new Date(a));
    return dates;
  }
};