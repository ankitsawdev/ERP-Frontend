// Dummy user data for authentication
export const mockUsers = [
  {
    id: 1,
    email: "admin@college.edu",
    password: "admin123",
    role: "Main Admin",
    name: "John Doe",
  },
  {
    id: 2,
    email: "itadmin@college.edu",
    password: "itadmin123",
    role: "IT Admin",
    name: "Jane Smith",
  },
  {
    id: 3,
    email: "studentassistant@college.edu",
    password: "sa123",
    role: "Student Assistant",
    name: "Mike Johnson",
  },
  {
    id: 4,
    email: "programassistant@college.edu",
    password: "pa123",
    role: "Program Assistant",
    name: "Sarah Williams",
  },
  {
    id: 5,
    email: "accountant@college.edu",
    password: "acc123",
    role: "Accountant",
    name: "Robert Brown",
  },
  {
    id: 6,
    email: "librarian@college.edu",
    password: "lib123",
    role: "Librarian",
    name: "Emily Davis",
  },
  {
    id: 7,
    email: "student@college.edu",
    password: "student123",
    role: "Student",
    name: "Alex Turner",
  },
  {
    id: 8,
    email: "faculty@college.edu",
    password: "faculty123",
    role: "Faculty",
    name: "Dr. James Wilson",
  },
  {
    id: 9,
    email: "studentassistant@college.edu",
    password: "sa123",
    role: "Student Assistant",
    name: "Mike Johnson",
  },
  {
    id: 10,
    email: "programassistant@college.edu",
    password: "pa123",
    role: "Program Assistant",
    name: "Sarah Williams",
  },
  {
  id: 11,
  email: "librarian@college.edu",
  password: "lib123",
  role: "Librarian",
  name: "Emily Davis",
},
{
  id: 12,
  email: "accountant@college.edu",
  password: "acc123",
  role: "Accountant",
  name: "Robert Brown",
},
{
  id: 13,
  email: "student@college.edu",
  password: "student123",
  role: "Student",
  name: "Alex Turner",
}
];

// Role-specific dashboard paths
export const roleRoutes = {
  "Main Admin": "/dashboard/admin/main",
  "IT Admin": "/dashboard/admin/it",
  "Student Assistant": "/dashboard/staff/student-assistant",
  "Program Assistant": "/dashboard/staff/program-assistant",
  Accountant: "/dashboard/staff/accountant",
  Librarian: "/dashboard/staff/librarian",
  Student: "/dashboard/student",
  Faculty: "/dashboard/faculty",
};
