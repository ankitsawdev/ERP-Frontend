// import React, { useState, useEffect } from "react";
// import { admissionService } from "../../../services/studentAssistantService";
// import AdmissionList from "./AdmissionList";
// import AdmissionForm from "./AdmissionForm";
// import AdmissionDetails from "./AdmissionDetails";
// import Modal from "../../it-admin/common/Modal";
// import ConfirmDialog from "../../it-admin/common/ConfirmDialog";
// import LoadingSpinner from "../../it-admin/common/LoadingSpinner";
// import {
//   Plus,
//   Users,
//   Calendar,
//   CheckCircle,
//   Clock,
//   TrendingUp,
//   Sparkles,
//   LayoutGrid,
//   List,
//   Filter,
// } from "lucide-react";

// const AdmissionManagement = () => {
//   const [admissions, setAdmissions] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [selectedAdmission, setSelectedAdmission] = useState(null);
//   const [showForm, setShowForm] = useState(false);
//   const [showDetails, setShowDetails] = useState(false);
//   const [showConfirm, setShowConfirm] = useState(false);
//   const [admissionToDelete, setAdmissionToDelete] = useState(null);
//   const [formMode, setFormMode] = useState("create");
//   const [filters, setFilters] = useState({
//     session: "",
//     status: "",
//     search: "",
//   });
//   const [viewMode, setViewMode] = useState("grid");

//   useEffect(() => {
//     fetchAdmissions();
//   }, [filters]);

//   const fetchAdmissions = async () => {
//     setLoading(true);
//     try {
//       const data = await admissionService.getAll(filters);
//       setAdmissions(data);
//     } catch (error) {
//       console.error("Error fetching admissions:", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleCreate = () => {
//     setFormMode("create");
//     setSelectedAdmission(null);
//     setShowForm(true);
//   };

//   const handleEdit = (admission) => {
//     setFormMode("edit");
//     setSelectedAdmission(admission);
//     setShowForm(true);
//   };

//   const handleView = (admission) => {
//     setSelectedAdmission(admission);
//     setShowDetails(true);
//   };

//   const handleDelete = (admission) => {
//     setAdmissionToDelete(admission);
//     setShowConfirm(true);
//   };

//   const confirmDelete = async () => {
//     if (admissionToDelete) {
//       try {
//         await admissionService.delete(admissionToDelete.id);
//         await fetchAdmissions();
//         setShowConfirm(false);
//         setAdmissionToDelete(null);
//       } catch (error) {
//         console.error("Error deleting admission:", error);
//       }
//     }
//   };

//   const handleFormSubmit = async (formData) => {
//     try {
//       if (formMode === "create") {
//         await admissionService.create(formData);
//       } else {
//         await admissionService.update(selectedAdmission.id, formData);
//       }
//       await fetchAdmissions();
//       setShowForm(false);
//     } catch (error) {
//       console.error("Error saving admission:", error);
//     }
//   };

//   const handleFilterChange = (newFilters) => {
//     setFilters(newFilters);
//   };

//   const handleClearFilters = () => {
//     setFilters({ session: "", status: "", search: "" });
//   };

//   if (loading)
//     return (
//       <div className="flex justify-center items-center h-64">
//         <LoadingSpinner />
//       </div>
//     );

//   return (
//     <>
//       <style>{`
//         @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap');
        
//         .admission-management {
//           font-family: 'Inter', sans-serif;
//         }
        
//         @keyframes float {
//           0%, 100% { transform: translateY(0px); }
//           50% { transform: translateY(-5px); }
//         }
        
//         @keyframes gradientShift {
//           0% { background-position: 0% 50%; }
//           50% { background-position: 100% 50%; }
//           100% { background-position: 0% 50%; }
//         }
        
//         .animate-float {
//           animation: float 3s ease-in-out infinite;
//         }
        
//         .gradient-border {
//           background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
//           padding: 2px;
//           border-radius: 16px;
//         }
        
//         .glass-effect {
//           background: rgba(255, 255, 255, 0.7);
//           backdrop-filter: blur(10px);
//           border: 1px solid rgba(255, 255, 255, 0.2);
//         }
//       `}</style>

//       <div className="admission-management space-y-8">
//         {/* Header Section */}
//         <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
//           <div className="space-y-2">
//             <div className="flex items-center gap-2">
//               {/* <Sparkles className="w-6 h-6 text-purple-500 animate-float" /> */}
//               <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
//                 Admission Management
//               </h2>
//             </div>
//             <p className="text-gray-500 text-sm">
//               Manage and track student admissions with ease
//             </p>
//           </div>

//           <button
//             onClick={handleCreate}
//             className="group relative px-6 py-3 cursor-pointer bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all duration-300 hover:scale-105"
//           >
//             <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 rounded-xl transition-opacity"></div>
//             <Plus className="inline-block w-5 h-5 mr-2" />
//             New Admission
//           </button>
//         </div>

//         {/* View Toggle & Filters */}
//         <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
//           <div className="flex gap-2 p-1 bg-gray-100 rounded-xl">
//             <button
//               onClick={() => setViewMode("grid")}
//               className={`p-2 rounded-lg transition-all ${
//                 viewMode === "grid"
//                   ? "bg-white shadow-md text-purple-600"
//                   : "text-gray-500 hover:text-gray-700"
//               }`}
//             >
//               <LayoutGrid className="w-5 h-5" />
//             </button>
//             <button
//               onClick={() => setViewMode("list")}
//               className={`p-2 rounded-lg transition-all ${
//                 viewMode === "list"
//                   ? "bg-white shadow-md text-purple-600"
//                   : "text-gray-500 hover:text-gray-700"
//               }`}
//             >
//               <List className="w-5 h-5" />
//             </button>
//           </div>

//           <div className="flex items-center gap-2 text-sm text-gray-500">
//             <Filter className="w-4 h-4" />
//             <span>{admissions.length} admissions found</span>
//           </div>
//         </div>

//         {/* Admission List Component */}
//         <AdmissionList
//           admissions={admissions}
//           onView={handleView}
//           onEdit={handleEdit}
//           onDelete={handleDelete}
//           filters={filters}
//           onFilterChange={handleFilterChange}
//           onClearFilters={handleClearFilters}
//           viewMode={viewMode}
//         />

//         {/* Modals */}
//         <Modal
//           isOpen={showForm}
//           onClose={() => setShowForm(false)}
//           title={
//             formMode === "create" ? "✨ New Admission" : "✏️ Edit Admission"
//           }
//           size="lg"
//           className="rounded-2xl"
//         >
//           <AdmissionForm
//             initialData={selectedAdmission}
//             onSubmit={handleFormSubmit}
//             onCancel={() => setShowForm(false)}
//           />
//         </Modal>

//         <Modal
//           isOpen={showDetails}
//           onClose={() => setShowDetails(false)}
//           title="📋 Admission Details"
//           size="lg"
//         >
//           <AdmissionDetails
//             admission={selectedAdmission}
//             onClose={() => setShowDetails(false)}
//             onEdit={() => {
//               setShowDetails(false);
//               handleEdit(selectedAdmission);
//             }}
//           />
//         </Modal>

//         <ConfirmDialog
//           isOpen={showConfirm}
//           onClose={() => setShowConfirm(false)}
//           onConfirm={confirmDelete}
//           title="Delete Admission"
//           message={`Are you sure you want to delete admission for ${admissionToDelete?.studentName}? This action cannot be undone.`}
//         />
//       </div>
//     </>
//   );
// };

// export default AdmissionManagement;




import React, { useState, useEffect } from "react";
import { admissionService } from "../../../services/studentAssistantService";
import AdmissionList from "./AdmissionList";
import AdmissionForm from "./AdmissionForm";
import AdmissionDetails from "./AdmissionDetails";
import Modal from "../../it-admin/common/Modal";
import ConfirmDialog from "../../it-admin/common/ConfirmDialog";
import LoadingSpinner from "../../it-admin/common/LoadingSpinner";
import { PlusIcon, SparklesIcon } from "@heroicons/react/24/outline";

const AdmissionManagement = () => {
  const [admissions, setAdmissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedAdmission, setSelectedAdmission] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [admissionToDelete, setAdmissionToDelete] = useState(null);
  const [formMode, setFormMode] = useState("create");
  const [filters, setFilters] = useState({
    session: "",
    status: "",
    search: "",
  });
  const [error, setError] = useState("");

  useEffect(() => {
    fetchAdmissions();
  }, [filters]);

  const fetchAdmissions = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await admissionService.getAll(filters);
      setAdmissions(data);
    } catch (error) {
      console.error("Error fetching admissions:", error);
      setError("Failed to load admissions. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = () => {
    setFormMode("create");
    setSelectedAdmission(null);
    setShowForm(true);
  };

  const handleEdit = (admission) => {
    setFormMode("edit");
    setSelectedAdmission(admission);
    setShowForm(true);
  };

  const handleView = (admission) => {
    setSelectedAdmission(admission);
    setShowDetails(true);
  };

  const handleDelete = (admission) => {
    setAdmissionToDelete(admission);
    setShowConfirm(true);
  };

  const confirmDelete = async () => {
    if (admissionToDelete) {
      try {
        await admissionService.delete(admissionToDelete.id);
        await fetchAdmissions();
        setShowConfirm(false);
        setAdmissionToDelete(null);
      } catch (error) {
        console.error("Error deleting admission:", error);
        setError("Failed to delete admission. Please try again.");
      }
    }
  };

  const handleFormSubmit = async (formData) => {
    try {
      if (formMode === "create") {
        await admissionService.create(formData);
      } else {
        await admissionService.update(selectedAdmission.id, formData);
      }
      await fetchAdmissions();
      setShowForm(false);
      setError("");
    } catch (error) {
      console.error("Error saving admission:", error);
      setError("Failed to save admission. Please try again.");
    }
  };

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  const handleClearFilters = () => {
    setFilters({ session: "", status: "", search: "" });
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <LoadingSpinner />
      </div>
    );
  }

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
        
        .stats-info {
          background: rgba(124, 58, 237, 0.1);
          border: 1px solid rgba(124, 58, 237, 0.2);
          border-radius: 12px;
          padding: 8px 16px;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 13px;
          color: #a78bfa;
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
              <SparklesIcon className="w-6 h-6 text-purple-400" />
              Admission Management
            </h2>
            <p>Manage and track student admissions with ease</p>
          </div>
          <button onClick={handleCreate} className="add-btn">
            <PlusIcon className="w-4 h-4" />
            New Admission
          </button>
        </div>

        <div className="stats-info">
          <span>{admissions.length} admissions found</span>
        </div>

        <AdmissionList
          admissions={admissions}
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
          title={formMode === "create" ? "Add New Admission" : "Edit Admission"}
          size="lg"
        >
          <AdmissionForm
            initialData={selectedAdmission}
            onSubmit={handleFormSubmit}
            onCancel={() => setShowForm(false)}
          />
        </Modal>

        <Modal
          isOpen={showDetails}
          onClose={() => setShowDetails(false)}
          title="Admission Details"
          size="lg"
        >
          <AdmissionDetails
            admission={selectedAdmission}
            onClose={() => setShowDetails(false)}
            onEdit={() => {
              setShowDetails(false);
              handleEdit(selectedAdmission);
            }}
          />
        </Modal>

        <ConfirmDialog
          isOpen={showConfirm}
          onClose={() => setShowConfirm(false)}
          onConfirm={confirmDelete}
          title="Delete Admission"
          message={`Are you sure you want to delete admission for ${admissionToDelete?.studentName}? This action cannot be undone.`}
        />
      </div>
    </>
  );
};

export default AdmissionManagement;