// import React, { useState, useEffect } from 'react';

// import { programService, departmentService } from '../../../services/itAdminService';
// import ProgramList from './ProgramList';
// import ProgramForm from './ProgramForm';
// import ProgramDetails from './ProgramDetails';
// import Modal from '../common/Modal';
// import ConfirmDialog from '../common/ConfirmDialog';
// import LoadingSpinner from '../common/LoadingSpinner';

// const ProgramManagement = () => {
//   const [programs, setPrograms] = useState([]);
//   const [departments, setDepartments] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [selectedProgram, setSelectedProgram] = useState(null);
//   const [showForm, setShowForm] = useState(false);
//   const [showDetails, setShowDetails] = useState(false);
//   const [showConfirm, setShowConfirm] = useState(false);
//   const [programToDelete, setProgramToDelete] = useState(null);
//   const [formMode, setFormMode] = useState('create');

//   useEffect(() => {
//     fetchData();
//   }, []);

//   const fetchData = async () => {
//     setLoading(true);
//     try {
//       const [programsData, departmentsData] = await Promise.all([
//         programService.getAll(),
//         departmentService.getAll()
//       ]);
//       setPrograms(programsData);
//       setDepartments(departmentsData);
//     } catch (error) {
//       console.error('Error fetching data:', error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleCreate = () => {
//     setFormMode('create');
//     setSelectedProgram(null);
//     setShowForm(true);
//   };

//   const handleEdit = (program) => {
//     setFormMode('edit');
//     setSelectedProgram(program);
//     setShowForm(true);
//   };

//   const handleView = (program) => {
//     setSelectedProgram(program);
//     setShowDetails(true);
//   };

//   const handleDelete = (program) => {
//     setProgramToDelete(program);
//     setShowConfirm(true);
//   };

//   const confirmDelete = async () => {
//     if (programToDelete) {
//       try {
//         await programService.delete(programToDelete.id);
//         await fetchData();
//         setShowConfirm(false);
//         setProgramToDelete(null);
//       } catch (error) {
//         console.error('Error deleting program:', error);
//       }
//     }
//   };

//   const handleFormSubmit = async (formData) => {
//     try {
//       if (formMode === 'create') {
//         await programService.create(formData);
//       } else {
//         await programService.update(selectedProgram.id, formData);
//       }
//       await fetchData();
//       setShowForm(false);
//     } catch (error) {
//       console.error('Error saving program:', error);
//     }
//   };

//   if (loading) return <LoadingSpinner />;

//   return (
//     <div className="space-y-6">
//       <div className="flex justify-between items-center">
//         <h2 className="text-2xl font-bold text-gray-800">Program Management</h2>
//         <button
//           onClick={handleCreate}
//           className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
//         >
//           + Add Program
//         </button>
//       </div>

//       <ProgramList
//         programs={programs}
//         onEdit={handleEdit}
//         onView={handleView}
//         onDelete={handleDelete}
//       />

//       <Modal
//         isOpen={showForm}
//         onClose={() => setShowForm(false)}
//         title={formMode === 'create' ? 'Add New Program' : 'Edit Program'}
//         size="lg"
//       >
//         <ProgramForm
//           departments={departments}
//           initialData={selectedProgram}
//           onSubmit={handleFormSubmit}
//           onCancel={() => setShowForm(false)}
//         />
//       </Modal>

//       <Modal
//         isOpen={showDetails}
//         onClose={() => setShowDetails(false)}
//         title="Program Details"
//         size="lg"
//       >
//         <ProgramDetails
//           program={selectedProgram}
//           onClose={() => setShowDetails(false)}
//           onEdit={() => {
//             setShowDetails(false);
//             handleEdit(selectedProgram);
//           }}
//         />
//       </Modal>

//       <ConfirmDialog
//         isOpen={showConfirm}
//         onClose={() => setShowConfirm(false)}
//         onConfirm={confirmDelete}
//         title="Delete Program"
//         message={`Are you sure you want to delete ${programToDelete?.name}? This action cannot be undone.`}
//       />
//     </div>
//   );
// };

// export default ProgramManagement;




import React, { useState, useEffect } from 'react';
import { programService, departmentService } from '../../../services/itAdminService';
import ProgramList from './ProgramList';
import ProgramForm from './ProgramForm';
import ProgramDetails from './ProgramDetails';
import Modal from '../common/Modal';
import ConfirmDialog from '../common/ConfirmDialog';
import LoadingSpinner from '../common/LoadingSpinner';
import { PlusIcon } from '@heroicons/react/24/outline';

const ProgramManagement = () => {
  const [programs, setPrograms] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedProgram, setSelectedProgram] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [programToDelete, setProgramToDelete] = useState(null);
  const [formMode, setFormMode] = useState('create');
  const [error, setError] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    setError('');
    try {
      const [programsData, departmentsData] = await Promise.all([
        programService.getAll(),
        departmentService.getAll()
      ]);
      setPrograms(programsData);
      setDepartments(departmentsData);
    } catch (error) {
      console.error('Error fetching data:', error);
      setError('Failed to load data. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = () => {
    setFormMode('create');
    setSelectedProgram(null);
    setShowForm(true);
  };

  const handleEdit = (program) => {
    setFormMode('edit');
    setSelectedProgram(program);
    setShowForm(true);
  };

  const handleView = (program) => {
    setSelectedProgram(program);
    setShowDetails(true);
  };

  const handleDelete = (program) => {
    setProgramToDelete(program);
    setShowConfirm(true);
  };

  const confirmDelete = async () => {
    if (programToDelete) {
      try {
        await programService.delete(programToDelete.id);
        await fetchData();
        setShowConfirm(false);
        setProgramToDelete(null);
      } catch (error) {
        console.error('Error deleting program:', error);
        setError('Failed to delete program. Please try again.');
      }
    }
  };

  const handleFormSubmit = async (formData) => {
    try {
      if (formMode === 'create') {
        await programService.create(formData);
      } else {
        await programService.update(selectedProgram.id, formData);
      }
      await fetchData();
      setShowForm(false);
      setError('');
    } catch (error) {
      console.error('Error saving program:', error);
      setError('Failed to save program. Please try again.');
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <>
      <style>{`
        .management-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 24px;
          flex-wrap: wrap;
          gap: 16px;
        }
        
        .management-title h2 {
          font-family: 'Syne', sans-serif;
          font-size: 24px;
          font-weight: 700;
          background: linear-gradient(135deg, #fff 0%, rgba(255,255,255,0.7) 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin-bottom: 4px;
        }
        
        .management-title p {
          font-size: 13px;
          color: rgba(255,255,255,0.4);
        }
        
        .add-btn {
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
        
        .add-btn:hover {
          transform: translateY(-1px);
          box-shadow: 0 4px 12px rgba(124, 58, 237, 0.3);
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

      <div className="space-y-6">
        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        <div className="management-header">
          <div className="management-title">
            <h2>Program Management</h2>
            <p>Manage academic programs and their details</p>
          </div>
          <button onClick={handleCreate} className="add-btn">
            <PlusIcon className="w-4 h-4" />
            Add Program
          </button>
        </div>

        <ProgramList
          programs={programs}
          onEdit={handleEdit}
          onView={handleView}
          onDelete={handleDelete}
        />

        <Modal
          isOpen={showForm}
          onClose={() => setShowForm(false)}
          title={formMode === 'create' ? 'Add New Program' : 'Edit Program'}
          size="lg"
        >
          <ProgramForm
            departments={departments}
            initialData={selectedProgram}
            onSubmit={handleFormSubmit}
            onCancel={() => setShowForm(false)}
          />
        </Modal>

        <Modal
          isOpen={showDetails}
          onClose={() => setShowDetails(false)}
          title="Program Details"
          size="lg"
        >
          <ProgramDetails
            program={selectedProgram}
            onClose={() => setShowDetails(false)}
            onEdit={() => {
              setShowDetails(false);
              handleEdit(selectedProgram);
            }}
          />
        </Modal>

        <ConfirmDialog
          isOpen={showConfirm}
          onClose={() => setShowConfirm(false)}
          onConfirm={confirmDelete}
          title="Delete Program"
          message={`Are you sure you want to delete ${programToDelete?.name}? This action cannot be undone and will remove all associated courses and enrollments.`}
        />
      </div>
    </>
  );
};

export default ProgramManagement;