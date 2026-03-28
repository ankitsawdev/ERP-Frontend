// import React, { useState, useEffect } from 'react';

// import Layout from '../../components/common/Layout';
// import ProgramAssistantStats from '../../components/program-assistant/dashboard/ProgramAssistantStats';
// import StudentList from '../../components/program-assistant/students/StudentList';
// import StudentForm from '../../components/program-assistant/students/StudentForm';
// import StudentDetails from '../../components/program-assistant/students/StudentDetails';
// import BulkCreateModal from '../../components/program-assistant/admissions/BulkCreateModal';
// import Modal from '../../components/it-admin/common/Modal';
// import ConfirmDialog from '../../components/it-admin/common/ConfirmDialog';
// import LoadingSpinner from '../../components/it-admin/common/LoadingSpinner';
// import { programAssistantService } from '../../services/programAssistantService';
// import { admissionService } from '../../services/studentAssistantService';

// const ProgramAssistantDashboard = () => {
//   const [students, setStudents] = useState([]);
//   const [stats, setStats] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [selectedStudent, setSelectedStudent] = useState(null);
//   const [showForm, setShowForm] = useState(false);
//   const [showDetails, setShowDetails] = useState(false);
//   const [showBulkModal, setShowBulkModal] = useState(false);
//   const [showConfirm, setShowConfirm] = useState(false);
//   const [studentToDelete, setStudentToDelete] = useState(null);
//   const [formMode, setFormMode] = useState('create');
//   const [filters, setFilters] = useState({ department: '', search: '' });

//   useEffect(() => {
//     fetchData();
//   }, [filters]);

//   const fetchData = async () => {
//     setLoading(true);
//     try {
//       const [studentsData, statsData] = await Promise.all([
//         programAssistantService.getAllStudents(filters),
//         programAssistantService.getStats()
//       ]);
//       setStudents(studentsData);
//       setStats(statsData);
//     } catch (error) {
//       console.error('Error fetching data:', error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleCreate = () => {
//     setFormMode('create');
//     setSelectedStudent(null);
//     setShowForm(true);
//   };

//   const handleEdit = (student) => {
//     setFormMode('edit');
//     setSelectedStudent(student);
//     setShowForm(true);
//   };

//   const handleView = (student) => {
//     setSelectedStudent(student);
//     setShowDetails(true);
//   };

//   const handleDelete = (student) => {
//     setStudentToDelete(student);
//     setShowConfirm(true);
//   };

//   const confirmDelete = async () => {
//     if (studentToDelete) {
//       try {
//         await programAssistantService.deleteStudent(studentToDelete.id);
//         await fetchData();
//         setShowConfirm(false);
//         setStudentToDelete(null);
//       } catch (error) {
//         console.error('Error deleting student:', error);
//       }
//     }
//   };

//   const handleFormSubmit = async (formData) => {
//     try {
//       if (formMode === 'create') {
//         // For individual creation, we need an admission. But we can also create without admission? 
//         // The spec says create from admission records. So we'll assume individual creation will be from a modal that selects an admission.
//         // For now, we'll just use the form to update existing students.
//         if (selectedStudent) {
//           await programAssistantService.updateStudent(selectedStudent.id, formData);
//         }
//       } else {
//         await programAssistantService.updateStudent(selectedStudent.id, formData);
//       }
//       await fetchData();
//       setShowForm(false);
//     } catch (error) {
//       console.error('Error saving student:', error);
//     }
//   };

//   const handleFilterChange = (newFilters) => {
//     setFilters(newFilters);
//   };

//   const handleClearFilters = () => {
//     setFilters({ department: '', search: '' });
//   };

//   const handleBulkSuccess = () => {
//     fetchData();
//     setShowBulkModal(false);
//   };

//   if (loading) return <LoadingSpinner />;

//   return (
//     <Layout>
//       <div className="p-6 space-y-8">
//         <div className="flex justify-between items-center">
//           <div>
//             <h1 className="text-3xl font-bold text-gray-800 mb-2">Program Assistant Dashboard</h1>
//             <p className="text-gray-600">Create and manage student profiles from admissions</p>
//           </div>
//           <div className="space-x-3">
//             <button
//               onClick={() => setShowBulkModal(true)}
//               className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700"
//             >
//               Bulk Create
//             </button>
//             <button
//               onClick={handleCreate}
//               className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
//             >
//               + Create Student
//             </button>
//           </div>
//         </div>

//         {stats && <ProgramAssistantStats stats={stats} />}

//         <div>
//           <h2 className="text-2xl font-bold text-gray-800 mb-4">Student List</h2>
//           <StudentList
//             students={students}
//             onView={handleView}
//             onEdit={handleEdit}
//             onDelete={handleDelete}
//             filters={filters}
//             onFilterChange={handleFilterChange}
//             onClearFilters={handleClearFilters}
//           />
//         </div>

//         <Modal
//           isOpen={showForm}
//           onClose={() => setShowForm(false)}
//           title={formMode === 'create' ? 'Create Student' : 'Edit Student'}
//           size="lg"
//         >
//           <StudentForm
//             initialData={selectedStudent}
//             onSubmit={handleFormSubmit}
//             onCancel={() => setShowForm(false)}
//           />
//         </Modal>

//         <Modal
//           isOpen={showDetails}
//           onClose={() => setShowDetails(false)}
//           title="Student Details"
//           size="lg"
//         >
//           <StudentDetails
//             student={selectedStudent}
//             onClose={() => setShowDetails(false)}
//             onEdit={() => {
//               setShowDetails(false);
//               handleEdit(selectedStudent);
//             }}
//           />
//         </Modal>

//         <BulkCreateModal
//           isOpen={showBulkModal}
//           onClose={() => setShowBulkModal(false)}
//           onSuccess={handleBulkSuccess}
//         />

//         <ConfirmDialog
//           isOpen={showConfirm}
//           onClose={() => setShowConfirm(false)}
//           onConfirm={confirmDelete}
//           title="Delete Student"
//           message={`Are you sure you want to delete ${studentToDelete?.name}? This action cannot be undone.`}
//         />
//       </div>
//     </Layout>
//   );
// };

// export default ProgramAssistantDashboard;





import React, { useState, useEffect } from 'react';
import Layout from '../../components/common/Layout';
import ProgramAssistantStats from '../../components/program-assistant/dashboard/ProgramAssistantStats';
import StudentList from '../../components/program-assistant/students/StudentList';
import StudentForm from '../../components/program-assistant/students/StudentForm';
import StudentDetails from '../../components/program-assistant/students/StudentDetails';
import BulkCreateModal from '../../components/program-assistant/admissions/BulkCreateModal';
import Modal from '../../components/it-admin/common/Modal';
import ConfirmDialog from '../../components/it-admin/common/ConfirmDialog';
import LoadingSpinner from '../../components/it-admin/common/LoadingSpinner';
import { programAssistantService } from '../../services/programAssistantService';
import { PlusIcon, UsersIcon, SparklesIcon } from '@heroicons/react/24/outline';

const ProgramAssistantDashboard = () => {
  const [students, setStudents] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [showBulkModal, setShowBulkModal] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [studentToDelete, setStudentToDelete] = useState(null);
  const [formMode, setFormMode] = useState('create');
  const [filters, setFilters] = useState({ department: '', search: '' });
  const [error, setError] = useState('');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    fetchData();
  }, [filters]);

  const fetchData = async () => {
    setLoading(true);
    setError('');
    try {
      const [studentsData, statsData] = await Promise.all([
        programAssistantService.getAllStudents(filters),
        programAssistantService.getStats()
      ]);
      setStudents(studentsData);
      setStats(statsData);
    } catch (error) {
      console.error('Error fetching data:', error);
      setError('Failed to load data. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = () => {
    setFormMode('create');
    setSelectedStudent(null);
    setShowForm(true);
  };

  const handleEdit = (student) => {
    setFormMode('edit');
    setSelectedStudent(student);
    setShowForm(true);
  };

  const handleView = (student) => {
    setSelectedStudent(student);
    setShowDetails(true);
  };

  const handleDelete = (student) => {
    setStudentToDelete(student);
    setShowConfirm(true);
  };

  const confirmDelete = async () => {
    if (studentToDelete) {
      try {
        await programAssistantService.deleteStudent(studentToDelete.id);
        await fetchData();
        setShowConfirm(false);
        setStudentToDelete(null);
      } catch (error) {
        console.error('Error deleting student:', error);
        setError('Failed to delete student. Please try again.');
      }
    }
  };

  const handleFormSubmit = async (formData) => {
    try {
      if (formMode === 'create') {
        if (selectedStudent) {
          await programAssistantService.updateStudent(selectedStudent.id, formData);
        }
      } else {
        await programAssistantService.updateStudent(selectedStudent.id, formData);
      }
      await fetchData();
      setShowForm(false);
      setError('');
    } catch (error) {
      console.error('Error saving student:', error);
      setError('Failed to save student. Please try again.');
    }
  };

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  const handleClearFilters = () => {
    setFilters({ department: '', search: '' });
  };

  const handleBulkSuccess = () => {
    fetchData();
    setShowBulkModal(false);
  };

  if (loading) {
    return (
      <Layout>
        <div className="flex justify-center items-center min-h-[60vh]">
          <LoadingSpinner />
        </div>
      </Layout>
    );
  }

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500;600&display=swap');
        
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fadeInUp {
          animation: fadeInUp 0.6s ease-out;
        }
        
        .dashboard-container {
          font-family: 'DM Sans', sans-serif;
        }
        
        .dashboard-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 32px;
          flex-wrap: wrap;
          gap: 16px;
        }
        
        .dashboard-title h1 {
          font-family: 'Syne', sans-serif;
          font-size: 32px;
          font-weight: 800;
          background: linear-gradient(135deg, #fff 0%, rgba(255,255,255,0.7) 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin-bottom: 8px;
          display: flex;
          align-items: center;
          gap: 12px;
        }
        
        .dashboard-title p {
          font-size: 14px;
          color: rgba(255,255,255,0.4);
        }
        
        .action-buttons {
          display: flex;
          gap: 12px;
        }
        
        .btn-primary {
          padding: 10px 20px;
          background: linear-gradient(135deg, #7C3AED 0%, #2563EB 100%);
          border: none;
          border-radius: 12px;
          color: white;
          font-weight: 600;
          display: flex;
          align-items: center;
          gap: 8px;
          transition: all 0.2s ease;
          cursor: pointer;
        }
        
        .btn-primary:hover {
          transform: translateY(-1px);
          box-shadow: 0 4px 12px rgba(124, 58, 237, 0.3);
        }
        
        .btn-secondary {
          padding: 10px 20px;
          background: linear-gradient(135deg, #10B981 0%, #059669 100%);
          border: none;
          border-radius: 12px;
          color: white;
          font-weight: 600;
          display: flex;
          align-items: center;
          gap: 8px;
          transition: all 0.2s ease;
          cursor: pointer;
        }
        
        .btn-secondary:hover {
          transform: translateY(-1px);
          box-shadow: 0 4px 12px rgba(16, 185, 129, 0.3);
        }
        
        .section-title {
          font-family: 'Syne', sans-serif;
          font-size: 24px;
          font-weight: 700;
          background: linear-gradient(135deg, #fff 0%, rgba(255,255,255,0.7) 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin-bottom: 20px;
        }
        
        .error-message {
          background: rgba(239, 68, 68, 0.1);
          border: 1px solid rgba(239, 68, 68, 0.3);
          border-radius: 12px;
          padding: 12px 16px;
          margin-bottom: 24px;
          color: #FCA5A5;
          font-size: 13px;
        }
      `}</style>

      <Layout>
        <div className={`dashboard-container ${mounted ? 'animate-fadeInUp' : ''}`}>
          {error && (
            <div className="error-message">
              {error}
            </div>
          )}

          <div className="dashboard-header">
            <div className="dashboard-title">
              <h1>
                <SparklesIcon className="w-8 h-8 text-purple-400" />
                Program Assistant Dashboard
              </h1>
              <p>Create and manage student profiles from admissions</p>
            </div>
            <div className="action-buttons">
              <button onClick={() => setShowBulkModal(true)} className="btn-secondary">
                <UsersIcon className="w-4 h-4" />
                Bulk Create
              </button>
              <button onClick={handleCreate} className="btn-primary">
                <PlusIcon className="w-4 h-4" />
                Create Student
              </button>
            </div>
          </div>

          {stats && <ProgramAssistantStats stats={stats} />}

          <div>
            <h2 className="section-title">Student List</h2>
            <StudentList
              students={students}
              onView={handleView}
              onEdit={handleEdit}
              onDelete={handleDelete}
              filters={filters}
              onFilterChange={handleFilterChange}
              onClearFilters={handleClearFilters}
            />
          </div>

          <Modal
            isOpen={showForm}
            onClose={() => setShowForm(false)}
            title={formMode === 'create' ? 'Create Student' : 'Edit Student'}
            size="lg"
          >
            <StudentForm
              initialData={selectedStudent}
              onSubmit={handleFormSubmit}
              onCancel={() => setShowForm(false)}
            />
          </Modal>

          <Modal
            isOpen={showDetails}
            onClose={() => setShowDetails(false)}
            title="Student Details"
            size="lg"
          >
            <StudentDetails
              student={selectedStudent}
              onClose={() => setShowDetails(false)}
              onEdit={() => {
                setShowDetails(false);
                handleEdit(selectedStudent);
              }}
            />
          </Modal>

          <BulkCreateModal
            isOpen={showBulkModal}
            onClose={() => setShowBulkModal(false)}
            onSuccess={handleBulkSuccess}
          />

          <ConfirmDialog
            isOpen={showConfirm}
            onClose={() => setShowConfirm(false)}
            onConfirm={confirmDelete}
            title="Delete Student"
            message={`Are you sure you want to delete ${studentToDelete?.name}? This action cannot be undone.`}
          />
        </div>
      </Layout>
    </>
  );
};

export default ProgramAssistantDashboard;