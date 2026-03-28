// Mock data for admissions
let admissions = [
  {
    id: 1,
    studentName: "Alice Johnson",
    studentEmail: "alice.johnson@example.com",
    phone: "1234567890",
    program: "Bachelor of Science in Computer Science",
    programCode: "BSCS",
    department: "Computer Science",
    admissionDate: "2024-08-15",
    session: "2024-2025",
    semester: 1,
    status: "Admitted",
    remarks: "Scholarship awarded",
    createdBy: "student.assistant@college.edu",
    createdAt: "2024-08-15T10:30:00Z"
  },
  {
    id: 2,
    studentName: "Bob Williams",
    studentEmail: "bob.williams@example.com",
    phone: "1234567891",
    program: "Master of Science in Data Science",
    programCode: "MSDS",
    department: "Computer Science",
    admissionDate: "2024-08-20",
    session: "2024-2025",
    semester: 1,
    status: "Pending",
    remarks: "Documents pending",
    createdBy: "student.assistant@college.edu",
    createdAt: "2024-08-20T11:45:00Z"
  },
  {
    id: 3,
    studentName: "Charlie Brown",
    studentEmail: "charlie.brown@example.com",
    phone: "1234567892",
    program: "Bachelor of Business Administration",
    programCode: "BBA",
    department: "Business Administration",
    admissionDate: "2024-08-10",
    session: "2024-2025",
    semester: 1,
    status: "Admitted",
    remarks: "",
    createdBy: "student.assistant@college.edu",
    createdAt: "2024-08-10T09:15:00Z"
  }
];

// Helper for async delay
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const admissionService = {
  // Get all admissions (optionally filter by session, status, etc.)
  getAll: async (filters = {}) => {
    await delay(500);
    let result = [...admissions];
    if (filters.session) {
      result = result.filter(a => a.session === filters.session);
    }
    if (filters.status) {
      result = result.filter(a => a.status === filters.status);
    }
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      result = result.filter(a => 
        a.studentName.toLowerCase().includes(searchLower) ||
        a.studentEmail.toLowerCase().includes(searchLower) ||
        a.program.toLowerCase().includes(searchLower)
      );
    }
    return result;
  },

  // Get admission by ID
  getById: async (id) => {
    await delay(300);
    const admission = admissions.find(a => a.id === parseInt(id));
    if (!admission) throw new Error("Admission not found");
    return { ...admission };
  },

  // Create new admission
  create: async (data) => {
    await delay(500);
    const newAdmission = {
      id: admissions.length + 1,
      ...data,
      createdAt: new Date().toISOString(),
      createdBy: "student.assistant@college.edu" // In real app, get from auth
    };
    admissions.push(newAdmission);
    return newAdmission;
  },

  // Update admission
  update: async (id, data) => {
    await delay(500);
    const index = admissions.findIndex(a => a.id === parseInt(id));
    if (index === -1) throw new Error("Admission not found");
    admissions[index] = {
      ...admissions[index],
      ...data,
      updatedAt: new Date().toISOString()
    };
    return admissions[index];
  },

  // Delete admission
  delete: async (id) => {
    await delay(500);
    const index = admissions.findIndex(a => a.id === parseInt(id));
    if (index === -1) throw new Error("Admission not found");
    admissions.splice(index, 1);
    return { success: true };
  },

  // Get statistics for dashboard
  getStats: async () => {
    await delay(300);
    const total = admissions.length;
    const currentSession = admissions.filter(a => a.session === "2024-2025").length;
    const admitted = admissions.filter(a => a.status === "Admitted").length;
    const pending = admissions.filter(a => a.status === "Pending").length;
    
    // Monthly trends (simplified)
    const monthlyData = admissions.reduce((acc, curr) => {
      const month = new Date(curr.createdAt).toLocaleString('default', { month: 'short' });
      acc[month] = (acc[month] || 0) + 1;
      return acc;
    }, {});
    
    return {
      total,
      currentSession,
      admitted,
      pending,
      monthlyTrends: monthlyData
    };
  }
};

// Helper to get available sessions (mock)
export const getSessions = async () => {
  return ["2024-2025", "2023-2024", "2022-2023"];
};

// Helper to get programs (mock)
export const getPrograms = async () => {
  return [
    "Bachelor of Science in Computer Science",
    "Master of Science in Data Science",
    "Bachelor of Business Administration",
    "Master of Business Administration"
  ];
};

// Helper to get departments (mock)
export const getDepartments = async () => {
  return ["Computer Science", "Business Administration", "Engineering", "Arts"];
};