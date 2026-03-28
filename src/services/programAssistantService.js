// Reuse admission data from student assistant service
import { admissionService } from './studentAssistantService';

// Mock students data (initially some from existing admissions)
let students = [
  {
    id: 1,
    studentId: "STU001",
    name: "Alice Johnson",
    email: "alice.johnson@college.edu",
    phone: "1234567890",
    program: "Bachelor of Science in Computer Science",
    department: "Computer Science",
    admissionId: 1,
    createdAt: "2024-08-15T10:30:00Z",
    status: "active"
  },
  {
    id: 2,
    studentId: "STU002",
    name: "Charlie Brown",
    email: "charlie.brown@college.edu",
    phone: "1234567892",
    program: "Bachelor of Business Administration",
    department: "Business Administration",
    admissionId: 3,
    createdAt: "2024-08-10T09:15:00Z",
    status: "active"
  }
];

// Helper to generate student ID (sequential)
let nextStudentId = students.length + 1;

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const programAssistantService = {
  // Get all students (optionally filter by department)
  getAllStudents: async (filters = {}) => {
    await delay(500);
    let result = [...students];
    if (filters.department) {
      result = result.filter(s => s.department === filters.department);
    }
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      result = result.filter(s => 
        s.name.toLowerCase().includes(searchLower) ||
        s.email.toLowerCase().includes(searchLower) ||
        s.studentId.toLowerCase().includes(searchLower)
      );
    }
    return result;
  },

  // Get student by ID
  getStudentById: async (id) => {
    await delay(300);
    const student = students.find(s => s.id === parseInt(id));
    if (!student) throw new Error("Student not found");
    return { ...student };
  },

  // Create student profile from admission data
  createStudentFromAdmission: async (admission) => {
    await delay(500);
    // Check if already created
    const existing = students.find(s => s.admissionId === admission.id);
    if (existing) throw new Error("Student profile already exists for this admission");

    const studentId = `STU${String(nextStudentId).padStart(3, '0')}`;
    const newStudent = {
      id: nextStudentId++,
      studentId: studentId,
      name: admission.studentName,
      email: admission.studentEmail, // use admission email as student email
      phone: admission.phone,
      program: admission.program,
      department: admission.department,
      admissionId: admission.id,
      createdAt: new Date().toISOString(),
      status: "active"
    };
    students.push(newStudent);
    return newStudent;
  },

  // Bulk create students from multiple admissions
  bulkCreateStudents: async (admissions) => {
    await delay(1000);
    const created = [];
    const errors = [];
    for (const admission of admissions) {
      try {
        const student = await programAssistantService.createStudentFromAdmission(admission);
        created.push(student);
      } catch (error) {
        errors.push({ admissionId: admission.id, error: error.message });
      }
    }
    return { created, errors };
  },

  // Update student details
  updateStudent: async (id, data) => {
    await delay(500);
    const index = students.findIndex(s => s.id === parseInt(id));
    if (index === -1) throw new Error("Student not found");
    students[index] = {
      ...students[index],
      ...data,
      updatedAt: new Date().toISOString()
    };
    return students[index];
  },

  // Delete student (optional)
  deleteStudent: async (id) => {
    await delay(500);
    const index = students.findIndex(s => s.id === parseInt(id));
    if (index === -1) throw new Error("Student not found");
    students.splice(index, 1);
    return { success: true };
  },

  // Get admissions that have NOT been converted to students yet
  getPendingAdmissions: async (sessionFilter = '') => {
    await delay(500);
    const allAdmissions = await admissionService.getAll();
    const studentAdmissionIds = students.map(s => s.admissionId);
    let pending = allAdmissions.filter(a => !studentAdmissionIds.includes(a.id));
    if (sessionFilter) {
      pending = pending.filter(a => a.session === sessionFilter);
    }
    return pending;
  },

  // Get dashboard statistics
  getStats: async () => {
    await delay(300);
    const totalStudents = students.length;
    const pendingAdmissions = await programAssistantService.getPendingAdmissions();
    const totalPending = pendingAdmissions.length;
    // Department breakdown
    const deptCounts = students.reduce((acc, s) => {
      acc[s.department] = (acc[s.department] || 0) + 1;
      return acc;
    }, {});
    return {
      totalStudents,
      totalPending,
      departmentBreakdown: deptCounts
    };
  }
};

// Helper functions for admissions (expose needed ones)
export const getAdmissionsBySession = async (session) => {
  const all = await admissionService.getAll();
  return all.filter(a => a.session === session);
};

export const getAvailableSessions = async () => {
  const all = await admissionService.getAll();
  const sessions = [...new Set(all.map(a => a.session))];
  return sessions;
};