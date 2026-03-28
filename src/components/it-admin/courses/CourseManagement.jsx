// import React, { useState, useEffect } from 'react';
// import { courseService, departmentService, programService, facultyService } from '../../../services/itAdminService';
// import CourseList from './CourseList';
// import CourseForm from './CourseForm';
// import CourseDetails from './CourseDetails';
// import FacultyAssignment from './FacultyAssignment';
// import Modal from '../common/Modal';
// import ConfirmDialog from '../common/ConfirmDialog';
// import LoadingSpinner from '../common/LoadingSpinner';

// const CourseManagement = () => {
//   const [courses, setCourses] = useState([]);
//   const [departments, setDepartments] = useState([]);
//   const [programs, setPrograms] = useState([]);
//   const [faculty, setFaculty] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [selectedCourse, setSelectedCourse] = useState(null);
//   const [showForm, setShowForm] = useState(false);
//   const [showDetails, setShowDetails] = useState(false);
//   const [showAssignment, setShowAssignment] = useState(false);
//   const [showConfirm, setShowConfirm] = useState(false);
//   const [courseToDelete, setCourseToDelete] = useState(null);
//   const [formMode, setFormMode] = useState('create');

//   useEffect(() => {
//     fetchData();
//   }, []);

//   const fetchData = async () => {
//     setLoading(true);
//     try {
//       const [coursesData, departmentsData, programsData, facultyData] = await Promise.all([
//         courseService.getAll(),
//         departmentService.getAll(),
//         programService.getAll(),
//         facultyService.getAll()
//       ]);
//       setCourses(coursesData);
//       setDepartments(departmentsData);
//       setPrograms(programsData);
//       setFaculty(facultyData);
//     } catch (error) {
//       console.error('Error fetching data:', error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleCreate = () => {
//     setFormMode('create');
//     setSelectedCourse(null);
//     setShowForm(true);
//   };

//   const handleEdit = (course) => {
//     setFormMode('edit');
//     setSelectedCourse(course);
//     setShowForm(true);
//   };

//   const handleView = (course) => {
//     setSelectedCourse(course);
//     setShowDetails(true);
//   };

//   const handleAssign = (course) => {
//     setSelectedCourse(course);
//     setShowAssignment(true);
//   };

//   const handleDelete = (course) => {
//     setCourseToDelete(course);
//     setShowConfirm(true);
//   };

//   const confirmDelete = async () => {
//     if (courseToDelete) {
//       try {
//         await courseService.delete(courseToDelete.id);
//         await fetchData();
//         setShowConfirm(false);
//         setCourseToDelete(null);
//       } catch (error) {
//         console.error('Error deleting course:', error);
//       }
//     }
//   };

//   const handleFormSubmit = async (formData) => {
//     try {
//       if (formMode === 'create') {
//         await courseService.create(formData);
//       } else {
//         await courseService.update(selectedCourse.id, formData);
//       }
//       await fetchData();
//       setShowForm(false);
//     } catch (error) {
//       console.error('Error saving course:', error);
//     }
//   };

//   const handleAssignFaculty = async (courseId, facultyId) => {
//     try {
//       await courseService.assignFaculty(courseId, facultyId);
//       await fetchData();
//       setShowAssignment(false);
//     } catch (error) {
//       console.error('Error assigning faculty:', error);
//     }
//   };

//   if (loading) return <LoadingSpinner />;

//   return (
//     <div className="space-y-6">
//       <div className="flex justify-between items-center">
//         <h2 className="text-2xl font-bold text-gray-800">Course Management</h2>
//         <button
//           onClick={handleCreate}
//           className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
//         >
//           + Add Course
//         </button>
//       </div>

//       <CourseList
//         courses={courses}
//         onEdit={handleEdit}
//         onView={handleView}
//         onDelete={handleDelete}
//         onAssign={handleAssign}
//       />

//       <Modal
//         isOpen={showForm}
//         onClose={() => setShowForm(false)}
//         title={formMode === 'create' ? 'Add New Course' : 'Edit Course'}
//         size="lg"
//       >
//         <CourseForm
//           departments={departments}
//           programs={programs}
//           initialData={selectedCourse}
//           onSubmit={handleFormSubmit}
//           onCancel={() => setShowForm(false)}
//         />
//       </Modal>

//       <Modal
//         isOpen={showDetails}
//         onClose={() => setShowDetails(false)}
//         title="Course Details"
//         size="lg"
//       >
//         <CourseDetails
//           course={selectedCourse}
//           onClose={() => setShowDetails(false)}
//           onEdit={() => {
//             setShowDetails(false);
//             handleEdit(selectedCourse);
//           }}
//           onAssign={() => {
//             setShowDetails(false);
//             handleAssign(selectedCourse);
//           }}
//         />
//       </Modal>

//       <Modal
//         isOpen={showAssignment}
//         onClose={() => setShowAssignment(false)}
//         title="Assign Faculty to Course"
//         size="md"
//       >
//         <FacultyAssignment
//           course={selectedCourse}
//           faculty={faculty}
//           onAssign={handleAssignFaculty}
//           onCancel={() => setShowAssignment(false)}
//         />
//       </Modal>

//       <ConfirmDialog
//         isOpen={showConfirm}
//         onClose={() => setShowConfirm(false)}
//         onConfirm={confirmDelete}
//         title="Delete Course"
//         message={`Are you sure you want to delete ${courseToDelete?.name}? This action cannot be undone.`}
//       />
//     </div>
//   );
// };

// export default CourseManagement;



import React, { useState, useEffect } from 'react';
import { courseService, departmentService, programService, facultyService } from '../../../services/itAdminService';
import CourseList from './CourseList';
import CourseForm from './CourseForm';
import CourseDetails from './CourseDetails';
import FacultyAssignment from './FacultyAssignment';
import Modal from '../common/Modal';
import ConfirmDialog from '../common/ConfirmDialog';
import LoadingSpinner from '../common/LoadingSpinner';
import { PlusIcon } from '@heroicons/react/24/outline';

const CourseManagement = () => {
  const [courses, setCourses] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [programs, setPrograms] = useState([]);
  const [faculty, setFaculty] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [showAssignment, setShowAssignment] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [courseToDelete, setCourseToDelete] = useState(null);
  const [formMode, setFormMode] = useState('create');
  const [error, setError] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    setError('');
    try {
      const [coursesData, departmentsData, programsData, facultyData] = await Promise.all([
        courseService.getAll(),
        departmentService.getAll(),
        programService.getAll(),
        facultyService.getAll()
      ]);
      setCourses(coursesData);
      setDepartments(departmentsData);
      setPrograms(programsData);
      setFaculty(facultyData);
    } catch (error) {
      console.error('Error fetching data:', error);
      setError('Failed to load data. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = () => {
    setFormMode('create');
    setSelectedCourse(null);
    setShowForm(true);
  };

  const handleEdit = (course) => {
    setFormMode('edit');
    setSelectedCourse(course);
    setShowForm(true);
  };

  const handleView = (course) => {
    setSelectedCourse(course);
    setShowDetails(true);
  };

  const handleAssign = (course) => {
    setSelectedCourse(course);
    setShowAssignment(true);
  };

  const handleDelete = (course) => {
    setCourseToDelete(course);
    setShowConfirm(true);
  };

  const confirmDelete = async () => {
    if (courseToDelete) {
      try {
        await courseService.delete(courseToDelete.id);
        await fetchData();
        setShowConfirm(false);
        setCourseToDelete(null);
      } catch (error) {
        console.error('Error deleting course:', error);
        setError('Failed to delete course. Please try again.');
      }
    }
  };

  const handleFormSubmit = async (formData) => {
    try {
      if (formMode === 'create') {
        await courseService.create(formData);
      } else {
        await courseService.update(selectedCourse.id, formData);
      }
      await fetchData();
      setShowForm(false);
      setError('');
    } catch (error) {
      console.error('Error saving course:', error);
      setError('Failed to save course. Please try again.');
    }
  };

  const handleAssignFaculty = async (courseId, facultyId) => {
    try {
      await courseService.assignFaculty(courseId, facultyId);
      await fetchData();
      setShowAssignment(false);
    } catch (error) {
      console.error('Error assigning faculty:', error);
      setError('Failed to assign faculty. Please try again.');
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
            <h2>Course Management</h2>
            <p>Manage academic courses and faculty assignments</p>
          </div>
          <button onClick={handleCreate} className="add-btn">
            <PlusIcon className="w-4 h-4" />
            Add Course
          </button>
        </div>

        <CourseList
          courses={courses}
          onEdit={handleEdit}
          onView={handleView}
          onDelete={handleDelete}
          onAssign={handleAssign}
        />

        <Modal
          isOpen={showForm}
          onClose={() => setShowForm(false)}
          title={formMode === 'create' ? 'Add New Course' : 'Edit Course'}
          size="lg"
        >
          <CourseForm
            departments={departments}
            programs={programs}
            initialData={selectedCourse}
            onSubmit={handleFormSubmit}
            onCancel={() => setShowForm(false)}
          />
        </Modal>

        <Modal
          isOpen={showDetails}
          onClose={() => setShowDetails(false)}
          title="Course Details"
          size="lg"
        >
          <CourseDetails
            course={selectedCourse}
            onClose={() => setShowDetails(false)}
            onEdit={() => {
              setShowDetails(false);
              handleEdit(selectedCourse);
            }}
            onAssign={() => {
              setShowDetails(false);
              handleAssign(selectedCourse);
            }}
          />
        </Modal>

        <Modal
          isOpen={showAssignment}
          onClose={() => setShowAssignment(false)}
          title="Assign Faculty to Course"
          size="md"
        >
          <FacultyAssignment
            course={selectedCourse}
            faculty={faculty}
            onAssign={handleAssignFaculty}
            onCancel={() => setShowAssignment(false)}
          />
        </Modal>

        <ConfirmDialog
          isOpen={showConfirm}
          onClose={() => setShowConfirm(false)}
          onConfirm={confirmDelete}
          title="Delete Course"
          message={`Are you sure you want to delete ${courseToDelete?.name}? This action cannot be undone and will remove all associated enrollments.`}
        />
      </div>
    </>
  );
};

export default CourseManagement;