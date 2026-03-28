// import React, { useState, useEffect } from "react";
// import {
//   departmentService,
//   facultyService,
// } from "../../../services/itAdminService";
// import DepartmentList from "./DepartmentList";
// import DepartmentForm from "./DepartmentForm";
// import DepartmentDetails from "./DepartmentDetails";
// import Modal from "../common/Modal";
// import ConfirmDialog from "../common/ConfirmDialog";
// import LoadingSpinner from "../common/LoadingSpinner";

// const DepartmentManagement = () => {
//   const [departments, setDepartments] = useState([]);
//   const [faculty, setFaculty] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [selectedDepartment, setSelectedDepartment] = useState(null);
//   const [showForm, setShowForm] = useState(false);
//   const [showDetails, setShowDetails] = useState(false);
//   const [showConfirm, setShowConfirm] = useState(false);
//   const [departmentToDelete, setDepartmentToDelete] = useState(null);
//   const [formMode, setFormMode] = useState("create");

//   useEffect(() => {
//     fetchData();
//   }, []);

//   const fetchData = async () => {
//     setLoading(true);
//     try {
//       const [departmentsData, facultyData] = await Promise.all([
//         departmentService.getAll(),
//         facultyService.getAll(),
//       ]);
//       setDepartments(departmentsData);
//       setFaculty(facultyData);
//     } catch (error) {
//       console.error("Error fetching data:", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleCreate = () => {
//     console.log("Create button clicked"); // Debug log
//     setFormMode("create");
//     setSelectedDepartment(null);
//     setShowForm(true);
//   };

//   const handleEdit = (department) => {
//     console.log("Edit button clicked", department); // Debug log
//     setFormMode("edit");
//     setSelectedDepartment(department);
//     setShowForm(true);
//   };

//   const handleView = (department) => {
//     console.log("View button clicked", department); // Debug log
//     setSelectedDepartment(department);
//     setShowDetails(true);
//   };

//   const handleDelete = (department) => {
//     setDepartmentToDelete(department);
//     setShowConfirm(true);
//   };

//   const confirmDelete = async () => {
//     if (departmentToDelete) {
//       try {
//         await departmentService.delete(departmentToDelete.id);
//         await fetchData();
//         setShowConfirm(false);
//         setDepartmentToDelete(null);
//       } catch (error) {
//         console.error("Error deleting department:", error);
//       }
//     }
//   };

//   const handleFormSubmit = async (formData) => {
//     try {
//       if (formMode === "create") {
//         await departmentService.create(formData);
//       } else {
//         await departmentService.update(selectedDepartment.id, formData);
//       }
//       await fetchData();
//       setShowForm(false);
//     } catch (error) {
//       console.error("Error saving department:", error);
//     }
//   };

//   const handleAssignHOD = async (departmentId, hodId) => {
//     try {
//       await departmentService.assignHOD(departmentId, hodId);
//       await fetchData();
//     } catch (error) {
//       console.error("Error assigning HOD:", error);
//     }
//   };

//   const handleRemoveHOD = async (departmentId) => {
//     try {
//       await departmentService.removeHOD(departmentId);
//       await fetchData();
//     } catch (error) {
//       console.error("Error removing HOD:", error);
//     }
//   };

//   if (loading) return <LoadingSpinner />;

//   // Add debug log for modal state changes
//   // useEffect(() => {
//   //   console.log(
//   //     "Modal states - showForm:",
//   //     showForm,
//   //     "showDetails:",
//   //     showDetails,
//   //     "showConfirm:",
//   //     showConfirm,
//   //   );
//   // }, [showForm, showDetails, showConfirm]);

//   return (
//     <div className="space-y-6">
//       <div className="flex justify-between items-center">
//         <h2 className="text-2xl font-bold text-gray-800">
//           Department Management
//         </h2>
//         <button
//           onClick={handleCreate}
//           className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
//         >
//           + Add Department
//         </button>
//       </div>

//       <DepartmentList
//         departments={departments}
//         onEdit={handleEdit}
//         onView={handleView}
//         onDelete={handleDelete}
//         onAssignHOD={handleAssignHOD}
//         onRemoveHOD={handleRemoveHOD}
//         faculty={faculty}
//       />

//       <Modal
//         isOpen={showForm}
//         onClose={() => setShowForm(false)}
//         title={formMode === "create" ? "Add New Department" : "Edit Department"}
//         size="lg"
//       >
//         <DepartmentForm
//           initialData={selectedDepartment}
//           onSubmit={handleFormSubmit}
//           onCancel={() => setShowForm(false)}
//         />
//       </Modal>

//       <Modal
//         isOpen={showDetails}
//         onClose={() => setShowDetails(false)}
//         title="Department Details"
//         size="lg"
//       >
//         <DepartmentDetails
//           department={selectedDepartment}
//           onClose={() => setShowDetails(false)}
//           onEdit={() => {
//             setShowDetails(false);
//             handleEdit(selectedDepartment);
//           }}
//         />
//       </Modal>

//       <ConfirmDialog
//         isOpen={showConfirm}
//         onClose={() => setShowConfirm(false)}
//         onConfirm={confirmDelete}
//         title="Delete Department"
//         message={`Are you sure you want to delete ${departmentToDelete?.name}? This action cannot be undone.`}
//       />
//     </div>
//   );
// };

// export default DepartmentManagement;






import React, { useState, useEffect } from "react";
import {
  departmentService,
  facultyService,
} from "../../../services/itAdminService";
import DepartmentList from "./DepartmentList";
import DepartmentForm from "./DepartmentForm";
import DepartmentDetails from "./DepartmentDetails";
import Modal from "../common/Modal";
import ConfirmDialog from "../common/ConfirmDialog";
import LoadingSpinner from "../common/LoadingSpinner";
import { PlusIcon } from "@heroicons/react/24/outline";

const DepartmentManagement = () => {
  const [departments, setDepartments] = useState([]);
  const [faculty, setFaculty] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedDepartment, setSelectedDepartment] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [departmentToDelete, setDepartmentToDelete] = useState(null);
  const [formMode, setFormMode] = useState("create");
  const [error, setError] = useState("");

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    setError("");
    try {
      const [departmentsData, facultyData] = await Promise.all([
        departmentService.getAll(),
        facultyService.getAll(),
      ]);
      setDepartments(departmentsData);
      setFaculty(facultyData);
    } catch (error) {
      console.error("Error fetching data:", error);
      setError("Failed to load data. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = () => {
    setFormMode("create");
    setSelectedDepartment(null);
    setShowForm(true);
  };

  const handleEdit = (department) => {
    setFormMode("edit");
    setSelectedDepartment(department);
    setShowForm(true);
  };

  const handleView = (department) => {
    setSelectedDepartment(department);
    setShowDetails(true);
  };

  const handleDelete = (department) => {
    setDepartmentToDelete(department);
    setShowConfirm(true);
  };

  const confirmDelete = async () => {
    if (departmentToDelete) {
      try {
        await departmentService.delete(departmentToDelete.id);
        await fetchData();
        setShowConfirm(false);
        setDepartmentToDelete(null);
      } catch (error) {
        console.error("Error deleting department:", error);
        setError("Failed to delete department. Please try again.");
      }
    }
  };

  const handleFormSubmit = async (formData) => {
    try {
      if (formMode === "create") {
        await departmentService.create(formData);
      } else {
        await departmentService.update(selectedDepartment.id, formData);
      }
      await fetchData();
      setShowForm(false);
      setError("");
    } catch (error) {
      console.error("Error saving department:", error);
      setError("Failed to save department. Please try again.");
    }
  };

  const handleAssignHOD = async (departmentId, hodId) => {
    try {
      await departmentService.assignHOD(departmentId, hodId);
      await fetchData();
    } catch (error) {
      console.error("Error assigning HOD:", error);
      setError("Failed to assign HOD. Please try again.");
    }
  };

  const handleRemoveHOD = async (departmentId) => {
    try {
      await departmentService.removeHOD(departmentId);
      await fetchData();
    } catch (error) {
      console.error("Error removing HOD:", error);
      setError("Failed to remove HOD. Please try again.");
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
            <h2>Department Management</h2>
            <p>Manage academic departments and assign department heads</p>
          </div>
          <button onClick={handleCreate} className="add-btn">
            <PlusIcon className="w-4 h-4" />
            Add Department
          </button>
        </div>

        <DepartmentList
          departments={departments}
          onEdit={handleEdit}
          onView={handleView}
          onDelete={handleDelete}
          onAssignHOD={handleAssignHOD}
          onRemoveHOD={handleRemoveHOD}
          faculty={faculty}
        />

        <Modal
          isOpen={showForm}
          onClose={() => setShowForm(false)}
          title={formMode === "create" ? "Add New Department" : "Edit Department"}
          size="lg"
        >
          <DepartmentForm
            initialData={selectedDepartment}
            onSubmit={handleFormSubmit}
            onCancel={() => setShowForm(false)}
          />
        </Modal>

        <Modal
          isOpen={showDetails}
          onClose={() => setShowDetails(false)}
          title="Department Details"
          size="lg"
        >
          <DepartmentDetails
            department={selectedDepartment}
            onClose={() => setShowDetails(false)}
            onEdit={() => {
              setShowDetails(false);
              handleEdit(selectedDepartment);
            }}
          />
        </Modal>

        <ConfirmDialog
          isOpen={showConfirm}
          onClose={() => setShowConfirm(false)}
          onConfirm={confirmDelete}
          title="Delete Department"
          message={`Are you sure you want to delete ${departmentToDelete?.name}? This action cannot be undone and will remove all associated programs and courses.`}
        />
      </div>
    </>
  );
};

export default DepartmentManagement;