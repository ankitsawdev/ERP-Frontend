// import React, { useState, useEffect } from 'react';

// import { staffService } from '../../../services/itAdminService';
// import StaffList from './StaffList';
// import StaffForm from './StaffForm';
// import Modal from '../common/Modal';
// import ConfirmDialog from '../common/ConfirmDialog';
// import LoadingSpinner from '../common/LoadingSpinner';

// const StaffManagement = ({ type }) => {
//   const [staff, setStaff] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [selectedStaff, setSelectedStaff] = useState(null);
//   const [showForm, setShowForm] = useState(false);
//   const [showConfirm, setShowConfirm] = useState(false);
//   const [staffToDelete, setStaffToDelete] = useState(null);
//   const [formMode, setFormMode] = useState('create');

//   const typeConfig = {
//     accountants: {
//       title: 'Accountant Management',
//       service: staffService.getAccountants,
//       create: staffService.createAccountant,
//       update: staffService.updateAccountant,
//       delete: staffService.deleteAccountant,
//       fields: ['name', 'email', 'phone', 'department', 'joiningDate']
//     },
//     librarians: {
//       title: 'Librarian Management',
//       service: staffService.getLibrarians,
//       create: staffService.createLibrarian,
//       update: staffService.updateLibrarian,
//       delete: staffService.deleteLibrarian,
//       fields: ['name', 'email', 'phone', 'department', 'joiningDate']
//     },
//     programAssistants: {
//       title: 'Program Assistant Management',
//       service: staffService.getProgramAssistants,
//       create: staffService.createProgramAssistant,
//       update: staffService.updateProgramAssistant,
//       delete: staffService.deleteProgramAssistant,
//       fields: ['name', 'email', 'phone', 'department', 'assignedPrograms', 'joiningDate']
//     },
//     studentAssistants: {
//       title: 'Student Assistant Management',
//       service: staffService.getStudentAssistants,
//       create: staffService.createStudentAssistant,
//       update: staffService.updateStudentAssistant,
//       delete: staffService.deleteStudentAssistant,
//       fields: ['name', 'email', 'phone', 'department', 'role', 'joiningDate']
//     }
//   };

//   const config = typeConfig[type];

//   useEffect(() => {
//     fetchStaff();
//   }, []);

//   const fetchStaff = async () => {
//     setLoading(true);
//     try {
//       const data = await config.service();
//       setStaff(data);
//     } catch (error) {
//       console.error('Error fetching staff:', error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleCreate = () => {
//     setFormMode('create');
//     setSelectedStaff(null);
//     setShowForm(true);
//   };

//   const handleEdit = (staffMember) => {
//     setFormMode('edit');
//     setSelectedStaff(staffMember);
//     setShowForm(true);
//   };

//   const handleDelete = (staffMember) => {
//     setStaffToDelete(staffMember);
//     setShowConfirm(true);
//   };

//   const confirmDelete = async () => {
//     if (staffToDelete) {
//       try {
//         await config.delete(staffToDelete.id);
//         await fetchStaff();
//         setShowConfirm(false);
//         setStaffToDelete(null);
//       } catch (error) {
//         console.error('Error deleting staff:', error);
//       }
//     }
//   };

//   const handleFormSubmit = async (formData) => {
//     try {
//       if (formMode === 'create') {
//         await config.create(formData);
//       } else {
//         await config.update(selectedStaff.id, formData);
//       }
//       await fetchStaff();
//       setShowForm(false);
//     } catch (error) {
//       console.error('Error saving staff:', error);
//     }
//   };

//   if (loading) return <LoadingSpinner />;

//   return (
//     <div className="space-y-6">
//       <div className="flex justify-between items-center">
//         <h2 className="text-2xl font-bold text-gray-800">{config.title}</h2>
//         <button
//           onClick={handleCreate}
//           className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
//         >
//           + Add {type.slice(0, -1)}
//         </button>
//       </div>

//       <StaffList
//         staff={staff}
//         type={type}
//         onEdit={handleEdit}
//         onDelete={handleDelete}
//       />

//       <Modal
//         isOpen={showForm}
//         onClose={() => setShowForm(false)}
//         title={formMode === 'create' ? `Add New ${type.slice(0, -1)}` : `Edit ${type.slice(0, -1)}`}
//         size="lg"
//       >
//         <StaffForm
//           type={type}
//           initialData={selectedStaff}
//           onSubmit={handleFormSubmit}
//           onCancel={() => setShowForm(false)}
//           fields={config.fields}
//         />
//       </Modal>

//       <ConfirmDialog
//         isOpen={showConfirm}
//         onClose={() => setShowConfirm(false)}
//         onConfirm={confirmDelete}
//         title={`Delete ${type.slice(0, -1)}`}
//         message={`Are you sure you want to delete ${staffToDelete?.name}? This action cannot be undone.`}
//       />
//     </div>
//   );
// };

// export default StaffManagement;


import React, { useState, useEffect } from 'react';
import { staffService } from '../../../services/itAdminService';
import StaffList from './StaffList';
import StaffForm from './StaffForm';
import Modal from '../common/Modal';
import ConfirmDialog from '../common/ConfirmDialog';
import LoadingSpinner from '../common/LoadingSpinner';
import { PlusIcon } from '@heroicons/react/24/outline';

const StaffManagement = ({ type }) => {
  const [staff, setStaff] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedStaff, setSelectedStaff] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [staffToDelete, setStaffToDelete] = useState(null);
  const [formMode, setFormMode] = useState('create');
  const [error, setError] = useState('');

  const typeConfig = {
    accountants: {
      title: 'Accountant Management',
      icon: '💰',
      description: 'Manage finance and accounting staff',
      service: staffService.getAccountants,
      create: staffService.createAccountant,
      update: staffService.updateAccountant,
      delete: staffService.deleteAccountant,
      fields: ['name', 'email', 'phone', 'department', 'joiningDate', 'status']
    },
    librarians: {
      title: 'Librarian Management',
      icon: '📚',
      description: 'Manage library staff and resources',
      service: staffService.getLibrarians,
      create: staffService.createLibrarian,
      update: staffService.updateLibrarian,
      delete: staffService.deleteLibrarian,
      fields: ['name', 'email', 'phone', 'department', 'joiningDate', 'status']
    },
    programAssistants: {
      title: 'Program Assistant Management',
      icon: '🎓',
      description: 'Manage program support staff',
      service: staffService.getProgramAssistants,
      create: staffService.createProgramAssistant,
      update: staffService.updateProgramAssistant,
      delete: staffService.deleteProgramAssistant,
      fields: ['name', 'email', 'phone', 'department', 'assignedPrograms', 'joiningDate', 'status']
    },
    studentAssistants: {
      title: 'Student Assistant Management',
      icon: '👥',
      description: 'Manage student support staff',
      service: staffService.getStudentAssistants,
      create: staffService.createStudentAssistant,
      update: staffService.updateStudentAssistant,
      delete: staffService.deleteStudentAssistant,
      fields: ['name', 'email', 'phone', 'department', 'role', 'joiningDate', 'status']
    }
  };

  const config = typeConfig[type];

  useEffect(() => {
    fetchStaff();
  }, []);

  const fetchStaff = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await config.service();
      setStaff(data);
    } catch (error) {
      console.error('Error fetching staff:', error);
      setError('Failed to load staff data. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = () => {
    setFormMode('create');
    setSelectedStaff(null);
    setShowForm(true);
  };

  const handleEdit = (staffMember) => {
    setFormMode('edit');
    setSelectedStaff(staffMember);
    setShowForm(true);
  };

  const handleDelete = (staffMember) => {
    setStaffToDelete(staffMember);
    setShowConfirm(true);
  };

  const confirmDelete = async () => {
    if (staffToDelete) {
      try {
        await config.delete(staffToDelete.id);
        await fetchStaff();
        setShowConfirm(false);
        setStaffToDelete(null);
      } catch (error) {
        console.error('Error deleting staff:', error);
        setError('Failed to delete staff member. Please try again.');
      }
    }
  };

  const handleFormSubmit = async (formData) => {
    try {
      if (formMode === 'create') {
        await config.create(formData);
      } else {
        await config.update(selectedStaff.id, formData);
      }
      await fetchStaff();
      setShowForm(false);
      setError('');
    } catch (error) {
      console.error('Error saving staff:', error);
      setError('Failed to save staff member. Please try again.');
    }
  };

  if (loading) return <LoadingSpinner />;

  const getTypeName = () => {
    const names = {
      accountants: 'Accountant',
      librarians: 'Librarian',
      programAssistants: 'Program Assistant',
      studentAssistants: 'Student Assistant'
    };
    return names[type];
  };

  return (
    <>
      <style>{`
        .management-container {
          font-family: 'DM Sans', sans-serif;
        }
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

      <div className="management-container">
        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        <div className="management-header">
          <div className="management-title">
            <h2>{config.title}</h2>
            <p>{config.description}</p>
          </div>
          <button onClick={handleCreate} className="add-btn">
            <PlusIcon className="w-4 h-4" />
            Add {getTypeName()}
          </button>
        </div>

        <StaffList
          staff={staff}
          type={type}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />

        <Modal
          isOpen={showForm}
          onClose={() => setShowForm(false)}
          title={formMode === 'create' ? `Add New ${getTypeName()}` : `Edit ${getTypeName()}`}
          size="lg"
        >
          <StaffForm
            type={type}
            initialData={selectedStaff}
            onSubmit={handleFormSubmit}
            onCancel={() => setShowForm(false)}
            fields={config.fields}
          />
        </Modal>

        <ConfirmDialog
          isOpen={showConfirm}
          onClose={() => setShowConfirm(false)}
          onConfirm={confirmDelete}
          title={`Delete ${getTypeName()}`}
          message={`Are you sure you want to delete ${staffToDelete?.name}? This action cannot be undone and will remove all associated data.`}
        />
      </div>
    </>
  );
};

export default StaffManagement;