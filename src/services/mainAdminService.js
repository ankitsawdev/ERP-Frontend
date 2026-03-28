// Mock data for IT Admins
let itAdmins = [
  {
    id: 2,
    name: "Jane Smith",
    email: "itadmin@college.edu",
    phone: "1234567891",
    department: "IT Services",
    role: "IT Admin",
    status: "active",
    createdAt: "2024-01-15T09:00:00Z",
    lastLogin: "2025-03-28T10:30:00Z"
  },
  {
    id: 9,
    name: "Michael Brown",
    email: "michael.brown@college.edu",
    phone: "1234567899",
    department: "IT Services",
    role: "IT Admin",
    status: "active",
    createdAt: "2024-03-20T11:00:00Z",
    lastLogin: "2025-03-27T14:20:00Z"
  },
  {
    id: 10,
    name: "Sarah Wilson",
    email: "sarah.wilson@college.edu",
    phone: "1234567898",
    department: "IT Services",
    role: "IT Admin",
    status: "inactive",
    createdAt: "2024-06-10T08:30:00Z",
    lastLogin: "2025-02-15T09:45:00Z"
  }
];

let nextITAdminId = itAdmins.length + 1;

// Mock activity logs
let activityLogs = [
  {
    id: 1,
    action: "IT Admin Created",
    user: "Jane Smith",
    details: "New IT Admin account created",
    timestamp: "2025-03-28T10:30:00Z"
  },
  {
    id: 2,
    action: "IT Admin Updated",
    user: "Jane Smith",
    details: "IT Admin profile updated",
    timestamp: "2025-03-27T15:20:00Z"
  },
  {
    id: 3,
    action: "IT Admin Deleted",
    user: "John Doe",
    details: "IT Admin account removed",
    timestamp: "2025-03-26T09:15:00Z"
  }
];

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const mainAdminService = {
  // Get all IT Admins
  getAllITAdmins: async (filters = {}) => {
    await delay(500);
    let result = [...itAdmins];
    
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      result = result.filter(admin => 
        admin.name.toLowerCase().includes(searchLower) ||
        admin.email.toLowerCase().includes(searchLower) ||
        admin.phone.includes(searchLower)
      );
    }
    
    if (filters.status) {
      result = result.filter(admin => admin.status === filters.status);
    }
    
    return result;
  },

  // Get IT Admin by ID
  getITAdminById: async (id) => {
    await delay(300);
    const admin = itAdmins.find(a => a.id === parseInt(id));
    if (!admin) throw new Error("IT Admin not found");
    return { ...admin };
  },

  // Create new IT Admin
  createITAdmin: async (data) => {
    await delay(500);
    
    // Check if email already exists
    if (itAdmins.some(a => a.email === data.email)) {
      throw new Error("Email already exists");
    }
    
    const newAdmin = {
      id: nextITAdminId++,
      ...data,
      role: "IT Admin",
      status: data.status || "active",
      createdAt: new Date().toISOString(),
      lastLogin: null
    };
    
    itAdmins.push(newAdmin);
    
    // Add to activity log
    activityLogs.unshift({
      id: activityLogs.length + 1,
      action: "IT Admin Created",
      user: data.name,
      details: `New IT Admin account created for ${data.name}`,
      timestamp: new Date().toISOString()
    });
    
    return newAdmin;
  },

  // Update IT Admin
  updateITAdmin: async (id, data) => {
    await delay(500);
    const index = itAdmins.findIndex(a => a.id === parseInt(id));
    if (index === -1) throw new Error("IT Admin not found");
    
    // Check email uniqueness if email is being changed
    if (data.email && data.email !== itAdmins[index].email) {
      if (itAdmins.some(a => a.email === data.email)) {
        throw new Error("Email already exists");
      }
    }
    
    itAdmins[index] = {
      ...itAdmins[index],
      ...data,
      updatedAt: new Date().toISOString()
    };
    
    // Add to activity log
    activityLogs.unshift({
      id: activityLogs.length + 1,
      action: "IT Admin Updated",
      user: itAdmins[index].name,
      details: `IT Admin profile updated for ${itAdmins[index].name}`,
      timestamp: new Date().toISOString()
    });
    
    return itAdmins[index];
  },

  // Delete IT Admin
  deleteITAdmin: async (id) => {
    await delay(500);
    const index = itAdmins.findIndex(a => a.id === parseInt(id));
    if (index === -1) throw new Error("IT Admin not found");
    
    const deletedAdmin = itAdmins[index];
    itAdmins.splice(index, 1);
    
    // Add to activity log
    activityLogs.unshift({
      id: activityLogs.length + 1,
      action: "IT Admin Deleted",
      user: deletedAdmin.name,
      details: `IT Admin account removed for ${deletedAdmin.name}`,
      timestamp: new Date().toISOString()
    });
    
    return { success: true };
  },

  // Get dashboard statistics
  getStats: async () => {
    await delay(300);
    const total = itAdmins.length;
    const active = itAdmins.filter(a => a.status === "active").length;
    const inactive = itAdmins.filter(a => a.status === "inactive").length;
    const recentActivities = activityLogs.slice(0, 5);
    
    return {
      total,
      active,
      inactive,
      recentActivities
    };
  },

  // Get recent activities
  getRecentActivities: async () => {
    await delay(300);
    return activityLogs.slice(0, 10);
  }
};