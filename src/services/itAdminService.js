// Mock data storage
let departments = [
  {
    id: 1,
    name: "Computer Science",
    code: "CS",
    description: "Department of Computer Science",
    hodId: 1,
    hodName: "Dr. John Smith",
    createdAt: "2024-01-01",
    updatedAt: "2024-01-01"
  },
  {
    id: 2,
    name: "Business Administration",
    code: "BA",
    description: "Department of Business Administration",
    hodId: 2,
    hodName: "Dr. Sarah Johnson",
    createdAt: "2024-01-01",
    updatedAt: "2024-01-01"
  }
];

let programs = [
  {
    id: 1,
    name: "Bachelor of Science in Computer Science",
    code: "BSCS",
    departmentId: 1,
    departmentName: "Computer Science",
    duration: 4,
    description: "Undergraduate program in Computer Science",
    createdAt: "2024-01-01"
  },
  {
    id: 2,
    name: "Master of Science in Computer Science",
    code: "MSCS",
    departmentId: 1,
    departmentName: "Computer Science",
    duration: 2,
    description: "Graduate program in Computer Science",
    createdAt: "2024-01-01"
  }
];

let courses = [
  {
    id: 1,
    name: "Data Structures",
    code: "CS201",
    credits: 3,
    departmentId: 1,
    departmentName: "Computer Science",
    programId: 1,
    programName: "BSCS",
    semester: 3,
    description: "Advanced data structures and algorithms",
    facultyId: 1,
    facultyName: "Dr. John Smith",
    createdAt: "2024-01-01"
  },
  {
    id: 2,
    name: "Database Systems",
    code: "CS202",
    credits: 3,
    departmentId: 1,
    departmentName: "Computer Science",
    programId: 1,
    programName: "BSCS",
    semester: 4,
    description: "Database design and implementation",
    facultyId: null,
    facultyName: null,
    createdAt: "2024-01-01"
  }
];

let faculty = [
  {
    id: 1,
    name: "Dr. John Smith",
    email: "john.smith@college.edu",
    phone: "1234567890",
    departmentId: 1,
    departmentName: "Computer Science",
    designation: "Professor",
    qualification: "Ph.D. in Computer Science",
    specialization: "Data Structures, Algorithms",
    joiningDate: "2020-01-15",
    courses: [1],
    status: "active",
    createdAt: "2024-01-01"
  },
  {
    id: 2,
    name: "Dr. Sarah Johnson",
    email: "sarah.johnson@college.edu",
    phone: "1234567891",
    departmentId: 2,
    departmentName: "Business Administration",
    designation: "Associate Professor",
    qualification: "Ph.D. in Business",
    specialization: "Marketing",
    joiningDate: "2020-03-20",
    courses: [],
    status: "active",
    createdAt: "2024-01-01"
  }
];

let staff = {
  accountants: [
    {
      id: 1,
      name: "Robert Brown",
      email: "robert.brown@college.edu",
      phone: "1234567892",
      department: "Accounts",
      joiningDate: "2021-01-10",
      status: "active"
    }
  ],
  librarians: [
    {
      id: 1,
      name: "Emily Davis",
      email: "emily.davis@college.edu",
      phone: "1234567893",
      department: "Library",
      joiningDate: "2021-02-15",
      status: "active"
    }
  ],
  programAssistants: [
    {
      id: 1,
      name: "Mike Johnson",
      email: "mike.johnson@college.edu",
      phone: "1234567894",
      department: "CS Department",
      assignedPrograms: [1],
      joiningDate: "2022-01-10",
      status: "active"
    }
  ],
  studentAssistants: [
    {
      id: 1,
      name: "Alex Turner",
      email: "alex.turner@college.edu",
      phone: "1234567895",
      department: "CS Department",
      role: "Teaching Assistant",
      joiningDate: "2023-01-15",
      status: "active"
    }
  ]
};

let students = [
  { id: 1, name: "Alice Johnson", email: "alice@college.edu", status: "active" },
  { id: 2, name: "Bob Williams", email: "bob@college.edu", status: "active" }
];

// Helper functions for API simulation
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Department Services
export const departmentService = {
  getAll: async () => {
    await delay(500);
    return [...departments];
  },
  
  getById: async (id) => {
    await delay(300);
    const department = departments.find(d => d.id === parseInt(id));
    if (!department) throw new Error("Department not found");
    return { ...department };
  },
  
  create: async (data) => {
    await delay(500);
    const newDepartment = {
      id: departments.length + 1,
      ...data,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    departments.push(newDepartment);
    return newDepartment;
  },
  
  update: async (id, data) => {
    await delay(500);
    const index = departments.findIndex(d => d.id === parseInt(id));
    if (index === -1) throw new Error("Department not found");
    departments[index] = {
      ...departments[index],
      ...data,
      updatedAt: new Date().toISOString()
    };
    return departments[index];
  },
  
  delete: async (id) => {
    await delay(500);
    const index = departments.findIndex(d => d.id === parseInt(id));
    if (index === -1) throw new Error("Department not found");
    departments.splice(index, 1);
    return { success: true };
  },
  
  assignHOD: async (id, hodId) => {
    await delay(500);
    const hod = faculty.find(f => f.id === parseInt(hodId));
    if (!hod) throw new Error("Faculty not found");
    
    const index = departments.findIndex(d => d.id === parseInt(id));
    if (index === -1) throw new Error("Department not found");
    
    departments[index].hodId = hod.id;
    departments[index].hodName = hod.name;
    departments[index].updatedAt = new Date().toISOString();
    
    return departments[index];
  },
  
  removeHOD: async (id) => {
    await delay(500);
    const index = departments.findIndex(d => d.id === parseInt(id));
    if (index === -1) throw new Error("Department not found");
    
    departments[index].hodId = null;
    departments[index].hodName = null;
    departments[index].updatedAt = new Date().toISOString();
    
    return departments[index];
  }
};

// Program Services
export const programService = {
  getAll: async () => {
    await delay(500);
    return [...programs];
  },
  
  getByDepartment: async (departmentId) => {
    await delay(300);
    return programs.filter(p => p.departmentId === parseInt(departmentId));
  },
  
  getById: async (id) => {
    await delay(300);
    const program = programs.find(p => p.id === parseInt(id));
    if (!program) throw new Error("Program not found");
    return { ...program };
  },
  
  create: async (data) => {
    await delay(500);
    const department = departments.find(d => d.id === data.departmentId);
    const newProgram = {
      id: programs.length + 1,
      ...data,
      departmentName: department?.name,
      createdAt: new Date().toISOString()
    };
    programs.push(newProgram);
    return newProgram;
  },
  
  update: async (id, data) => {
    await delay(500);
    const index = programs.findIndex(p => p.id === parseInt(id));
    if (index === -1) throw new Error("Program not found");
    programs[index] = {
      ...programs[index],
      ...data,
      updatedAt: new Date().toISOString()
    };
    return programs[index];
  },
  
  delete: async (id) => {
    await delay(500);
    const index = programs.findIndex(p => p.id === parseInt(id));
    if (index === -1) throw new Error("Program not found");
    programs.splice(index, 1);
    return { success: true };
  }
};

// Course Services
export const courseService = {
  getAll: async () => {
    await delay(500);
    return [...courses];
  },
  
  getById: async (id) => {
    await delay(300);
    const course = courses.find(c => c.id === parseInt(id));
    if (!course) throw new Error("Course not found");
    return { ...course };
  },
  
  create: async (data) => {
    await delay(500);
    const department = departments.find(d => d.id === data.departmentId);
    const program = programs.find(p => p.id === data.programId);
    const newCourse = {
      id: courses.length + 1,
      ...data,
      departmentName: department?.name,
      programName: program?.name,
      facultyId: null,
      facultyName: null,
      createdAt: new Date().toISOString()
    };
    courses.push(newCourse);
    return newCourse;
  },
  
  update: async (id, data) => {
    await delay(500);
    const index = courses.findIndex(c => c.id === parseInt(id));
    if (index === -1) throw new Error("Course not found");
    courses[index] = {
      ...courses[index],
      ...data,
      updatedAt: new Date().toISOString()
    };
    return courses[index];
  },
  
  delete: async (id) => {
    await delay(500);
    const index = courses.findIndex(c => c.id === parseInt(id));
    if (index === -1) throw new Error("Course not found");
    courses.splice(index, 1);
    return { success: true };
  },
  
  assignFaculty: async (courseId, facultyId) => {
    await delay(500);
    const facultyMember = faculty.find(f => f.id === parseInt(facultyId));
    if (!facultyMember) throw new Error("Faculty not found");
    
    const index = courses.findIndex(c => c.id === parseInt(courseId));
    if (index === -1) throw new Error("Course not found");
    
    courses[index].facultyId = facultyMember.id;
    courses[index].facultyName = facultyMember.name;
    courses[index].updatedAt = new Date().toISOString();
    
    // Also update faculty's courses
    const facultyIndex = faculty.findIndex(f => f.id === parseInt(facultyId));
    if (facultyIndex !== -1) {
      if (!faculty[facultyIndex].courses.includes(parseInt(courseId))) {
        faculty[facultyIndex].courses.push(parseInt(courseId));
      }
    }
    
    return courses[index];
  }
};

// Faculty Services
export const facultyService = {
  getAll: async () => {
    await delay(500);
    return [...faculty];
  },
  
  getById: async (id) => {
    await delay(300);
    const facultyMember = faculty.find(f => f.id === parseInt(id));
    if (!facultyMember) throw new Error("Faculty not found");
    return { ...facultyMember };
  },
  
  create: async (data) => {
    await delay(500);
    const department = departments.find(d => d.id === data.departmentId);
    const newFaculty = {
      id: faculty.length + 1,
      ...data,
      departmentName: department?.name,
      courses: [],
      status: "active",
      createdAt: new Date().toISOString()
    };
    faculty.push(newFaculty);
    return newFaculty;
  },
  
  update: async (id, data) => {
    await delay(500);
    const index = faculty.findIndex(f => f.id === parseInt(id));
    if (index === -1) throw new Error("Faculty not found");
    faculty[index] = {
      ...faculty[index],
      ...data,
      updatedAt: new Date().toISOString()
    };
    return faculty[index];
  },
  
  delete: async (id) => {
    await delay(500);
    const index = faculty.findIndex(f => f.id === parseInt(id));
    if (index === -1) throw new Error("Faculty not found");
    faculty.splice(index, 1);
    return { success: true };
  },
  
  getCourses: async (facultyId) => {
    await delay(300);
    const facultyMember = faculty.find(f => f.id === parseInt(facultyId));
    if (!facultyMember) throw new Error("Faculty not found");
    const facultyCourses = courses.filter(c => c.facultyId === parseInt(facultyId));
    return facultyCourses;
  }
};

// Staff Services
export const staffService = {
  // Accountants
  getAccountants: async () => {
    await delay(300);
    return [...staff.accountants];
  },
  
  createAccountant: async (data) => {
    await delay(500);
    const newAccountant = {
      id: staff.accountants.length + 1,
      ...data,
      createdAt: new Date().toISOString()
    };
    staff.accountants.push(newAccountant);
    return newAccountant;
  },
  
  updateAccountant: async (id, data) => {
    await delay(500);
    const index = staff.accountants.findIndex(a => a.id === parseInt(id));
    if (index === -1) throw new Error("Accountant not found");
    staff.accountants[index] = {
      ...staff.accountants[index],
      ...data,
      updatedAt: new Date().toISOString()
    };
    return staff.accountants[index];
  },
  
  deleteAccountant: async (id) => {
    await delay(500);
    const index = staff.accountants.findIndex(a => a.id === parseInt(id));
    if (index === -1) throw new Error("Accountant not found");
    staff.accountants.splice(index, 1);
    return { success: true };
  },
  
  // Librarians
  getLibrarians: async () => {
    await delay(300);
    return [...staff.librarians];
  },
  
  createLibrarian: async (data) => {
    await delay(500);
    const newLibrarian = {
      id: staff.librarians.length + 1,
      ...data,
      createdAt: new Date().toISOString()
    };
    staff.librarians.push(newLibrarian);
    return newLibrarian;
  },
  
  updateLibrarian: async (id, data) => {
    await delay(500);
    const index = staff.librarians.findIndex(l => l.id === parseInt(id));
    if (index === -1) throw new Error("Librarian not found");
    staff.librarians[index] = {
      ...staff.librarians[index],
      ...data,
      updatedAt: new Date().toISOString()
    };
    return staff.librarians[index];
  },
  
  deleteLibrarian: async (id) => {
    await delay(500);
    const index = staff.librarians.findIndex(l => l.id === parseInt(id));
    if (index === -1) throw new Error("Librarian not found");
    staff.librarians.splice(index, 1);
    return { success: true };
  },
  
  // Program Assistants
  getProgramAssistants: async () => {
    await delay(300);
    return [...staff.programAssistants];
  },
  
  createProgramAssistant: async (data) => {
    await delay(500);
    const newPA = {
      id: staff.programAssistants.length + 1,
      ...data,
      createdAt: new Date().toISOString()
    };
    staff.programAssistants.push(newPA);
    return newPA;
  },
  
  updateProgramAssistant: async (id, data) => {
    await delay(500);
    const index = staff.programAssistants.findIndex(pa => pa.id === parseInt(id));
    if (index === -1) throw new Error("Program Assistant not found");
    staff.programAssistants[index] = {
      ...staff.programAssistants[index],
      ...data,
      updatedAt: new Date().toISOString()
    };
    return staff.programAssistants[index];
  },
  
  deleteProgramAssistant: async (id) => {
    await delay(500);
    const index = staff.programAssistants.findIndex(pa => pa.id === parseInt(id));
    if (index === -1) throw new Error("Program Assistant not found");
    staff.programAssistants.splice(index, 1);
    return { success: true };
  },
  
  // Student Assistants
  getStudentAssistants: async () => {
    await delay(300);
    return [...staff.studentAssistants];
  },
  
  createStudentAssistant: async (data) => {
    await delay(500);
    const newSA = {
      id: staff.studentAssistants.length + 1,
      ...data,
      createdAt: new Date().toISOString()
    };
    staff.studentAssistants.push(newSA);
    return newSA;
  },
  
  updateStudentAssistant: async (id, data) => {
    await delay(500);
    const index = staff.studentAssistants.findIndex(sa => sa.id === parseInt(id));
    if (index === -1) throw new Error("Student Assistant not found");
    staff.studentAssistants[index] = {
      ...staff.studentAssistants[index],
      ...data,
      updatedAt: new Date().toISOString()
    };
    return staff.studentAssistants[index];
  },
  
  deleteStudentAssistant: async (id) => {
    await delay(500);
    const index = staff.studentAssistants.findIndex(sa => sa.id === parseInt(id));
    if (index === -1) throw new Error("Student Assistant not found");
    staff.studentAssistants.splice(index, 1);
    return { success: true };
  }
};

// Statistics Service
export const statsService = {
  getStats: async () => {
    await delay(300);
    return {
      totalDepartments: departments.length,
      totalPrograms: programs.length,
      totalCourses: courses.length,
      totalStudents: students.length,
      totalFaculty: faculty.length
    };
  }
};