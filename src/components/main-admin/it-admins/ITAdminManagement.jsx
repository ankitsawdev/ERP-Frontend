// import React, { useState, useEffect } from 'react';
// import { mainAdminService } from '../../../services/mainAdminService';
// import ITAdminList from './ITAdminList';
// import ITAdminForm from './ITAdminForm';
// import ITAdminDetails from './ITAdminDetails';
// import Modal from '../../it-admin/common/Modal';
// import ConfirmDialog from '../../it-admin/common/ConfirmDialog';
// import LoadingSpinner from '../../it-admin/common/LoadingSpinner';

// const ITAdminManagement = () => {
//   const [admins, setAdmins] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [selectedAdmin, setSelectedAdmin] = useState(null);
//   const [showForm, setShowForm] = useState(false);
//   const [showDetails, setShowDetails] = useState(false);
//   const [showConfirm, setShowConfirm] = useState(false);
//   const [adminToDelete, setAdminToDelete] = useState(null);
//   const [formMode, setFormMode] = useState('create');
//   const [filters, setFilters] = useState({ search: '', status: '' });
//   const [error, setError] = useState('');

//   useEffect(() => {
//     fetchAdmins();
//   }, [filters]);

//   const fetchAdmins = async () => {
//     setLoading(true);
//     setError('');
//     try {
//       const data = await mainAdminService.getAllITAdmins(filters);
//       setAdmins(data);
//     } catch (err) {
//       console.error('Error fetching IT Admins:', err);
//       setError('Failed to load IT Admins. Please try again.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleCreate = () => {
//     setFormMode('create');
//     setSelectedAdmin(null);
//     setShowForm(true);
//   };

//   const handleEdit = (admin) => {
//     setFormMode('edit');
//     setSelectedAdmin(admin);
//     setShowForm(true);
//   };

//   const handleView = (admin) => {
//     setSelectedAdmin(admin);
//     setShowDetails(true);
//   };

//   const handleDelete = (admin) => {
//     setAdminToDelete(admin);
//     setShowConfirm(true);
//   };

//   const confirmDelete = async () => {
//     if (adminToDelete) {
//       try {
//         await mainAdminService.deleteITAdmin(adminToDelete.id);
//         await fetchAdmins();
//         setShowConfirm(false);
//         setAdminToDelete(null);
//       } catch (err) {
//         console.error('Error deleting IT Admin:', err);
//         setError('Failed to delete IT Admin. Please try again.');
//       }
//     }
//   };

//   const handleFormSubmit = async (formData) => {
//     try {
//       if (formMode === 'create') {
//         await mainAdminService.createITAdmin(formData);
//       } else {
//         await mainAdminService.updateITAdmin(selectedAdmin.id, formData);
//       }
//       await fetchAdmins();
//       setShowForm(false);
//       setError('');
//     } catch (err) {
//       console.error('Error saving IT Admin:', err);
//       setError(err.message || 'Failed to save IT Admin. Please try again.');
//     }
//   };

//   const handleFilterChange = (newFilters) => {
//     setFilters(newFilters);
//   };

//   const handleClearFilters = () => {
//     setFilters({ search: '', status: '' });
//   };

//   if (loading) return <LoadingSpinner />;

//   return (
//     <div className="space-y-6">
//       {error && (
//         <div className="bg-red-50 border border-red-400 text-red-700 px-4 py-3 rounded">
//           {error}
//         </div>
//       )}

//       <div className="flex justify-between items-center">
//         <h2 className="text-2xl font-bold text-gray-800">IT Admin Management</h2>
//         <button
//           onClick={handleCreate}
//           className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
//         >
//           + Add IT Admin
//         </button>
//       </div>

//       <ITAdminList
//         admins={admins}
//         onView={handleView}
//         onEdit={handleEdit}
//         onDelete={handleDelete}
//         filters={filters}
//         onFilterChange={handleFilterChange}
//         onClearFilters={handleClearFilters}
//       />

//       <Modal
//         isOpen={showForm}
//         onClose={() => setShowForm(false)}
//         title={formMode === 'create' ? 'Add New IT Admin' : 'Edit IT Admin'}
//         size="lg"
//       >
//         <ITAdminForm
//           initialData={selectedAdmin}
//           onSubmit={handleFormSubmit}
//           onCancel={() => setShowForm(false)}
//         />
//       </Modal>

//       <Modal
//         isOpen={showDetails}
//         onClose={() => setShowDetails(false)}
//         title="IT Admin Details"
//         size="lg"
//       >
//         <ITAdminDetails
//           admin={selectedAdmin}
//           onClose={() => setShowDetails(false)}
//           onEdit={() => {
//             setShowDetails(false);
//             handleEdit(selectedAdmin);
//           }}
//         />
//       </Modal>

//       <ConfirmDialog
//         isOpen={showConfirm}
//         onClose={() => setShowConfirm(false)}
//         onConfirm={confirmDelete}
//         title="Delete IT Admin"
//         message={`Are you sure you want to delete ${adminToDelete?.name}? This action cannot be undone and will remove all associated data.`}
//       />
//     </div>
//   );
// };

// export default ITAdminManagement;




import React, { useState, useEffect } from 'react';
import { mainAdminService } from '../../../services/mainAdminService';
import ITAdminList from './ITAdminList';
import ITAdminForm from './ITAdminForm';
import ITAdminDetails from './ITAdminDetails';
import Modal from '../common/Modal';
import ConfirmDialog from '../common/ConfirmDialog';
import LoadingSpinner from '../common/LoadingSpinner';
import { PlusIcon } from '@heroicons/react/24/outline';

const ITAdminManagement = () => {
  const [admins, setAdmins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedAdmin, setSelectedAdmin] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [adminToDelete, setAdminToDelete] = useState(null);
  const [formMode, setFormMode] = useState('create');
  const [filters, setFilters] = useState({ search: '', status: '' });
  const [error, setError] = useState('');

  useEffect(() => {
    fetchAdmins();
  }, [filters]);

  const fetchAdmins = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await mainAdminService.getAllITAdmins(filters);
      setAdmins(data);
    } catch (err) {
      console.error('Error fetching IT Admins:', err);
      setError('Failed to load IT Admins. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = () => {
    setFormMode('create');
    setSelectedAdmin(null);
    setShowForm(true);
  };

  const handleEdit = (admin) => {
    setFormMode('edit');
    setSelectedAdmin(admin);
    setShowForm(true);
  };

  const handleView = (admin) => {
    setSelectedAdmin(admin);
    setShowDetails(true);
  };

  const handleDelete = (admin) => {
    setAdminToDelete(admin);
    setShowConfirm(true);
  };

  const confirmDelete = async () => {
    if (adminToDelete) {
      try {
        await mainAdminService.deleteITAdmin(adminToDelete.id);
        await fetchAdmins();
        setShowConfirm(false);
        setAdminToDelete(null);
      } catch (err) {
        console.error('Error deleting IT Admin:', err);
        setError('Failed to delete IT Admin. Please try again.');
      }
    }
  };

  const handleFormSubmit = async (formData) => {
    try {
      if (formMode === 'create') {
        await mainAdminService.createITAdmin(formData);
      } else {
        await mainAdminService.updateITAdmin(selectedAdmin.id, formData);
      }
      await fetchAdmins();
      setShowForm(false);
      setError('');
    } catch (err) {
      console.error('Error saving IT Admin:', err);
      setError(err.message || 'Failed to save IT Admin. Please try again.');
    }
  };

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  const handleClearFilters = () => {
    setFilters({ search: '', status: '' });
  };

  if (loading) return <LoadingSpinner />;

  return (
    <>
      <style>{`
        .management-container {
          font-family: 'DM Sans', sans-serif;
        }
        .header-section {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 24px;
          flex-wrap: wrap;
          gap: 16px;
        }
        .title-section h2 {
          font-family: 'Syne', sans-serif;
          font-size: 24px;
          font-weight: 700;
          background: linear-gradient(135deg, #fff 0%, rgba(255,255,255,0.7) 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin-bottom: 4px;
        }
        .title-section p {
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

        <div className="header-section">
          <div className="title-section">
            <h2>IT Admin Management</h2>
            <p>Manage system administrators and their permissions</p>
          </div>
          <button onClick={handleCreate} className="add-btn">
            <PlusIcon className="w-4 h-4" />
            Add IT Admin
          </button>
        </div>

        <ITAdminList
          admins={admins}
          onView={handleView}
          onEdit={handleEdit}
          onDelete={handleDelete}
          filters={filters}
          onFilterChange={handleFilterChange}
          onClearFilters={handleClearFilters}
        />

        <Modal
          isOpen={showForm}
          onClose={() => setShowForm(false)}
          title={formMode === 'create' ? 'Add New IT Admin' : 'Edit IT Admin'}
          size="lg"
        >
          <ITAdminForm
            initialData={selectedAdmin}
            onSubmit={handleFormSubmit}
            onCancel={() => setShowForm(false)}
          />
        </Modal>

        <Modal
          isOpen={showDetails}
          onClose={() => setShowDetails(false)}
          title="IT Admin Details"
          size="lg"
        >
          <ITAdminDetails
            admin={selectedAdmin}
            onClose={() => setShowDetails(false)}
            onEdit={() => {
              setShowDetails(false);
              handleEdit(selectedAdmin);
            }}
          />
        </Modal>

        <ConfirmDialog
          isOpen={showConfirm}
          onClose={() => setShowConfirm(false)}
          onConfirm={confirmDelete}
          title="Delete IT Admin"
          message={`Are you sure you want to delete ${adminToDelete?.name}? This action cannot be undone and will remove all associated data.`}
        />
      </div>
    </>
  );
};

export default ITAdminManagement;