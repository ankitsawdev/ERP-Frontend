// import React, { useState, useEffect } from 'react';
// import { accountantService } from '../../../services/accountantService';
// import FeeStructureList from './FeeStructureList';
// import FeeStructureForm from './FeeStructureForm';
// import FeeStructureDetails from './FeeStructureDetails';
// import Modal from '../../it-admin/common/Modal';
// import ConfirmDialog from '../../it-admin/common/ConfirmDialog';
// import LoadingSpinner from '../../it-admin/common/LoadingSpinner';

// const FeeStructureManagement = () => {
//   const [feeStructures, setFeeStructures] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [selected, setSelected] = useState(null);
//   const [showForm, setShowForm] = useState(false);
//   const [showDetails, setShowDetails] = useState(false);
//   const [showConfirm, setShowConfirm] = useState(false);
//   const [toDelete, setToDelete] = useState(null);
//   const [formMode, setFormMode] = useState('create');
//   const [filters, setFilters] = useState({ department: '', program: '', session: '' });

//   useEffect(() => {
//     fetchData();
//   }, [filters]);

//   const fetchData = async () => {
//     setLoading(true);
//     try {
//       const data = await accountantService.getAllFeeStructures(filters);
//       setFeeStructures(data);
//     } finally { setLoading(false); }
//   };

//   const handleCreate = () => { setFormMode('create'); setSelected(null); setShowForm(true); };
//   const handleEdit = (fs) => { setFormMode('edit'); setSelected(fs); setShowForm(true); };
//   const handleView = (fs) => { setSelected(fs); setShowDetails(true); };
//   const handleDelete = (fs) => { setToDelete(fs); setShowConfirm(true); };
//   const confirmDelete = async () => { if (toDelete) { await accountantService.deleteFeeStructure(toDelete.id); await fetchData(); setShowConfirm(false); } };
//   const handleFormSubmit = async (data) => { try { if (formMode === 'create') await accountantService.createFeeStructure(data); else await accountantService.updateFeeStructure(selected.id, data); await fetchData(); setShowForm(false); } catch (err) { console.error(err); } };
//   const handleFilterChange = (newFilters) => setFilters(newFilters);
//   const handleClearFilters = () => setFilters({ department: '', program: '', session: '' });

//   if (loading) return <LoadingSpinner />;

//   return (
//     <div className="space-y-6">
//       <div className="flex justify-between"><h2 className="text-2xl font-bold">Fee Structures</h2><button onClick={handleCreate} className="bg-blue-600 text-white px-4 py-2 rounded-md">+ Add Fee Structure</button></div>
//       <FeeStructureList feeStructures={feeStructures} onView={handleView} onEdit={handleEdit} onDelete={handleDelete} filters={filters} onFilterChange={handleFilterChange} onClearFilters={handleClearFilters} />
//       <Modal isOpen={showForm} onClose={() => setShowForm(false)} title={formMode === 'create' ? 'Add Fee Structure' : 'Edit Fee Structure'} size="lg"><FeeStructureForm initialData={selected} onSubmit={handleFormSubmit} onCancel={() => setShowForm(false)} /></Modal>
//       <Modal isOpen={showDetails} onClose={() => setShowDetails(false)} title="Fee Structure Details" size="lg"><FeeStructureDetails feeStructure={selected} onClose={() => setShowDetails(false)} onEdit={() => { setShowDetails(false); handleEdit(selected); }} /></Modal>
//       <ConfirmDialog isOpen={showConfirm} onClose={() => setShowConfirm(false)} onConfirm={confirmDelete} title="Delete Fee Structure" message={`Are you sure you want to delete fee structure for ${toDelete?.program}?`} />
//     </div>
//   );
// };

// export default FeeStructureManagement;



import React, { useState, useEffect } from 'react';
import { accountantService } from '../../../services/accountantService';
import FeeStructureList from './FeeStructureList';
import FeeStructureForm from './FeeStructureForm';
import FeeStructureDetails from './FeeStructureDetails';
import Modal from '../../it-admin/common/Modal';
import ConfirmDialog from '../../it-admin/common/ConfirmDialog';
import LoadingSpinner from '../../it-admin/common/LoadingSpinner';
import { PlusIcon, CurrencyRupeeIcon } from '@heroicons/react/24/outline';

const FeeStructureManagement = () => {
  const [feeStructures, setFeeStructures] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [toDelete, setToDelete] = useState(null);
  const [formMode, setFormMode] = useState('create');
  const [filters, setFilters] = useState({ department: '', program: '', session: '' });
  const [error, setError] = useState('');

  useEffect(() => {
    fetchData();
  }, [filters]);

  const fetchData = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await accountantService.getAllFeeStructures(filters);
      setFeeStructures(data);
    } catch (error) {
      console.error('Error fetching fee structures:', error);
      setError('Failed to load fee structures. Please try again.');
    } finally { 
      setLoading(false); 
    }
  };

  const handleCreate = () => { 
    setFormMode('create'); 
    setSelected(null); 
    setShowForm(true); 
  };
  
  const handleEdit = (fs) => { 
    setFormMode('edit'); 
    setSelected(fs); 
    setShowForm(true); 
  };
  
  const handleView = (fs) => { 
    setSelected(fs); 
    setShowDetails(true); 
  };
  
  const handleDelete = (fs) => { 
    setToDelete(fs); 
    setShowConfirm(true); 
  };
  
  const confirmDelete = async () => { 
    if (toDelete) { 
      try {
        await accountantService.deleteFeeStructure(toDelete.id); 
        await fetchData(); 
        setShowConfirm(false);
        setError('');
      } catch (error) {
        console.error('Error deleting fee structure:', error);
        setError('Failed to delete fee structure. Please try again.');
      }
    } 
  };
  
  const handleFormSubmit = async (data) => { 
    try { 
      if (formMode === 'create') 
        await accountantService.createFeeStructure(data); 
      else 
        await accountantService.updateFeeStructure(selected.id, data); 
      await fetchData(); 
      setShowForm(false); 
      setError('');
    } catch (err) { 
      console.error(err);
      setError('Failed to save fee structure. Please try again.');
    } 
  };
  
  const handleFilterChange = (newFilters) => setFilters(newFilters);
  const handleClearFilters = () => setFilters({ department: '', program: '', session: '' });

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
          display: flex;
          align-items: center;
          gap: 8px;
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
            <h2>
              <CurrencyRupeeIcon className="w-6 h-6 text-purple-400" />
              Fee Structures
            </h2>
            <p>Manage academic fee structures for different programs</p>
          </div>
          <button onClick={handleCreate} className="add-btn">
            <PlusIcon className="w-4 h-4" />
            Add Fee Structure
          </button>
        </div>

        <FeeStructureList 
          feeStructures={feeStructures} 
          onView={handleView} 
          onEdit={handleEdit} 
          onDelete={handleDelete} 
          filters={filters} 
          onFilterChange={handleFilterChange} 
          onClearFilters={handleClearFilters} 
        />

        <Modal isOpen={showForm} onClose={() => setShowForm(false)} title={formMode === 'create' ? 'Add Fee Structure' : 'Edit Fee Structure'} size="lg">
          <FeeStructureForm initialData={selected} onSubmit={handleFormSubmit} onCancel={() => setShowForm(false)} />
        </Modal>

        <Modal isOpen={showDetails} onClose={() => setShowDetails(false)} title="Fee Structure Details" size="lg">
          <FeeStructureDetails feeStructure={selected} onClose={() => setShowDetails(false)} onEdit={() => { setShowDetails(false); handleEdit(selected); }} />
        </Modal>

        <ConfirmDialog isOpen={showConfirm} onClose={() => setShowConfirm(false)} onConfirm={confirmDelete} title="Delete Fee Structure" message={`Are you sure you want to delete the fee structure for ${toDelete?.program}? This action cannot be undone.`} />
      </div>
    </>
  );
};

export default FeeStructureManagement;