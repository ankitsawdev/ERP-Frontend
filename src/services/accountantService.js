// Mock data for fee structures
let feeStructures = [
  {
    id: 1,
    department: "Computer Science",
    program: "Bachelor of Science in Computer Science",
    session: "2024-2025",
    totalFee: 150000,
    semesterFee: 37500,
    createdAt: "2024-01-01"
  },
  {
    id: 2,
    department: "Computer Science",
    program: "Master of Science in Data Science",
    session: "2024-2025",
    totalFee: 200000,
    semesterFee: 50000,
    createdAt: "2024-01-02"
  },
  {
    id: 3,
    department: "Business Administration",
    program: "Bachelor of Business Administration",
    session: "2024-2025",
    totalFee: 120000,
    semesterFee: 30000,
    createdAt: "2024-01-03"
  }
];

// Mock student fee records (initial from previous admissions)
let studentFees = [
  {
    id: 1,
    studentId: "STU001",
    studentName: "Alice Johnson",
    department: "Computer Science",
    program: "Bachelor of Science in Computer Science",
    session: "2024-2025",
    totalFee: 150000,
    paidAmount: 75000,
    dueAmount: 75000,
    status: "Partially Paid",
    payments: [
      {
        id: 101,
        amount: 37500,
        date: "2024-08-20",
        receiptNo: "REC-2024-001",
        remark: "Semester 1"
      },
      {
        id: 102,
        amount: 37500,
        date: "2024-09-15",
        receiptNo: "REC-2024-002",
        remark: "Semester 2"
      }
    ]
  },
  {
    id: 2,
    studentId: "STU002",
    studentName: "Charlie Brown",
    department: "Business Administration",
    program: "Bachelor of Business Administration",
    session: "2024-2025",
    totalFee: 120000,
    paidAmount: 0,
    dueAmount: 120000,
    status: "Pending",
    payments: []
  }
];

let nextFeeStructureId = feeStructures.length + 1;
let nextPaymentId = 100; // for new payments
let nextStudentFeeId = studentFees.length + 1;

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const accountantService = {
  // Fee structure management
  getAllFeeStructures: async (filters = {}) => {
    await delay(500);
    let result = [...feeStructures];
    if (filters.department) {
      result = result.filter(f => f.department === filters.department);
    }
    if (filters.program) {
      result = result.filter(f => f.program === filters.program);
    }
    if (filters.session) {
      result = result.filter(f => f.session === filters.session);
    }
    return result;
  },

  getFeeStructureById: async (id) => {
    await delay(300);
    const fs = feeStructures.find(f => f.id === parseInt(id));
    if (!fs) throw new Error("Fee structure not found");
    return { ...fs };
  },

  createFeeStructure: async (data) => {
    await delay(500);
    const newFS = {
      id: nextFeeStructureId++,
      ...data,
      createdAt: new Date().toISOString().split('T')[0]
    };
    feeStructures.push(newFS);
    return newFS;
  },

  updateFeeStructure: async (id, data) => {
    await delay(500);
    const index = feeStructures.findIndex(f => f.id === parseInt(id));
    if (index === -1) throw new Error("Fee structure not found");
    feeStructures[index] = {
      ...feeStructures[index],
      ...data,
      updatedAt: new Date().toISOString().split('T')[0]
    };
    return feeStructures[index];
  },

  deleteFeeStructure: async (id) => {
    await delay(500);
    const index = feeStructures.findIndex(f => f.id === parseInt(id));
    if (index === -1) throw new Error("Fee structure not found");
    feeStructures.splice(index, 1);
    return { success: true };
  },

  // Student fee records
  getAllStudentFees: async (filters = {}) => {
    await delay(500);
    let result = [...studentFees];
    if (filters.department) {
      result = result.filter(s => s.department === filters.department);
    }
    if (filters.program) {
      result = result.filter(s => s.program === filters.program);
    }
    if (filters.status) {
      result = result.filter(s => s.status === filters.status);
    }
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      result = result.filter(s => 
        s.studentName.toLowerCase().includes(searchLower) ||
        s.studentId.toLowerCase().includes(searchLower)
      );
    }
    return result;
  },

  getStudentFeeById: async (studentFeeId) => {
    await delay(300);
    const sf = studentFees.find(s => s.id === parseInt(studentFeeId));
    if (!sf) throw new Error("Student fee record not found");
    return { ...sf };
  },

  recordPayment: async (studentFeeId, amount, remark) => {
    await delay(500);
    const index = studentFees.findIndex(s => s.id === parseInt(studentFeeId));
    if (index === -1) throw new Error("Student fee record not found");
    const student = studentFees[index];
    const newPaidAmount = student.paidAmount + amount;
    const newDueAmount = student.totalFee - newPaidAmount;
    let newStatus = "Pending";
    if (newPaidAmount === 0) newStatus = "Pending";
    else if (newPaidAmount === student.totalFee) newStatus = "Paid";
    else newStatus = "Partially Paid";

    const newPayment = {
      id: nextPaymentId++,
      amount,
      date: new Date().toISOString().split('T')[0],
      receiptNo: `REC-${new Date().getFullYear()}-${String(nextPaymentId).padStart(3,'0')}`,
      remark
    };

    studentFees[index] = {
      ...student,
      paidAmount: newPaidAmount,
      dueAmount: newDueAmount,
      status: newStatus,
      payments: [...student.payments, newPayment],
      updatedAt: new Date().toISOString()
    };
    return studentFees[index];
  },

  // Get students with pending dues
  getStudentsWithPending: async () => {
    await delay(300);
    return studentFees.filter(s => s.status !== "Paid");
  },

  // Dashboard stats
  getStats: async () => {
    await delay(300);
    const totalCollected = studentFees.reduce((sum, s) => sum + s.paidAmount, 0);
    const totalDue = studentFees.reduce((sum, s) => sum + s.dueAmount, 0);
    const pendingCount = studentFees.filter(s => s.status !== "Paid").length;
    const recentPayments = studentFees.flatMap(s => s.payments).sort((a,b) => new Date(b.date) - new Date(a.date)).slice(0, 5);
    return {
      totalCollected,
      totalDue,
      pendingCount,
      recentPayments
    };
  }
};