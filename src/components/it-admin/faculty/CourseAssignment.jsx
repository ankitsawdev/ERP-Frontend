
// import React, { useState, useEffect } from 'react';
// import { courseService } from '../../../services/itAdminService';

// const CourseAssignment = ({ faculty, onCancel }) => {
//   const [allCourses, setAllCourses] = useState([]);
//   const [assignedCourseIds, setAssignedCourseIds] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [selectedCourse, setSelectedCourse] = useState('');

//   useEffect(() => {
//     fetchCourses();
//     if (faculty && faculty.courses) {
//       setAssignedCourseIds(faculty.courses);
//     }
//   }, [faculty]);

//   const fetchCourses = async () => {
//     setLoading(true);
//     try {
//       const courses = await courseService.getAll();
//       setAllCourses(courses);
//     } catch (error) {
//       console.error('Error fetching courses:', error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleAssign = async () => {
//     if (!selectedCourse) return;
//     try {
//       // Assign course to faculty
//       await courseService.assignFaculty(selectedCourse, faculty.id);
//       // Refresh assigned courses
//       const updatedCourses = await courseService.getAll();
//       setAllCourses(updatedCourses);
//       setAssignedCourseIds([...assignedCourseIds, parseInt(selectedCourse)]);
//       setSelectedCourse('');
//     } catch (error) {
//       console.error('Error assigning course:', error);
//     }
//   };

//   const handleRemove = async (courseId) => {
//     try {
//       // Remove assignment (set facultyId to null)
//       await courseService.assignFaculty(courseId, null);
//       // Refresh
//       const updatedCourses = await courseService.getAll();
//       setAllCourses(updatedCourses);
//       setAssignedCourseIds(assignedCourseIds.filter(id => id !== courseId));
//     } catch (error) {
//       console.error('Error removing course:', error);
//     }
//   };

//   const availableCourses = allCourses.filter(
//     course => !assignedCourseIds.includes(course.id)
//   );

//   const assignedCourses = allCourses.filter(
//     course => assignedCourseIds.includes(course.id)
//   );

//   return (
//     <div className="space-y-6">
//       <div>
//         <h3 className="text-lg font-medium text-gray-900 mb-2">
//           Assign Courses to {faculty?.name}
//         </h3>
//         <div className="flex space-x-2">
//           <select
//             value={selectedCourse}
//             onChange={(e) => setSelectedCourse(e.target.value)}
//             className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//           >
//             <option value="">Select a course to assign</option>
//             {availableCourses.map(course => (
//               <option key={course.id} value={course.id}>
//                 {course.code} - {course.name}
//               </option>
//             ))}
//           </select>
//           <button
//             onClick={handleAssign}
//             disabled={!selectedCourse}
//             className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50"
//           >
//             Assign
//           </button>
//         </div>
//       </div>

//       <div>
//         <h4 className="text-md font-medium text-gray-800 mb-2">Currently Assigned Courses</h4>
//         {assignedCourses.length === 0 ? (
//           <p className="text-gray-500 text-sm">No courses assigned yet.</p>
//         ) : (
//           <div className="space-y-2">
//             {assignedCourses.map(course => (
//               <div key={course.id} className="flex justify-between items-center bg-gray-50 p-3 rounded">
//                 <div>
//                   <p className="font-medium">{course.code} - {course.name}</p>
//                   <p className="text-sm text-gray-600">{course.departmentName} | {course.credits} credits</p>
//                 </div>
//                 <button
//                   onClick={() => handleRemove(course.id)}
//                   className="text-red-600 hover:text-red-800"
//                 >
//                   Remove
//                 </button>
//               </div>
//             ))}
//           </div>
//         )}
//       </div>

//       <div className="flex justify-end pt-4">
//         <button
//           onClick={onCancel}
//           className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
//         >
//           Close
//         </button>
//       </div>
//     </div>
//   );
// };

// export default CourseAssignment;



import React, { useState, useEffect } from 'react';
import { courseService } from '../../../services/itAdminService';
import { BookOpenIcon, PlusIcon, TrashIcon, XMarkIcon, CheckIcon,UserCircleIcon } from '@heroicons/react/24/outline';

const CourseAssignment = ({ faculty, onCancel }) => {
  const [allCourses, setAllCourses] = useState([]);
  const [assignedCourseIds, setAssignedCourseIds] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    fetchCourses();
    if (faculty && faculty.courses) {
      setAssignedCourseIds(faculty.courses);
    }
  }, [faculty]);

  const fetchCourses = async () => {
    setLoading(true);
    setError('');
    try {
      const courses = await courseService.getAll();
      setAllCourses(courses);
    } catch (error) {
      console.error('Error fetching courses:', error);
      setError('Failed to load courses. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleAssign = async () => {
    if (!selectedCourse) return;
    setError('');
    try {
      await courseService.assignFaculty(selectedCourse, faculty.id);
      await fetchCourses();
      setAssignedCourseIds([...assignedCourseIds, parseInt(selectedCourse)]);
      setSelectedCourse('');
    } catch (error) {
      console.error('Error assigning course:', error);
      setError('Failed to assign course. Please try again.');
    }
  };

  const handleRemove = async (courseId) => {
    setError('');
    try {
      await courseService.assignFaculty(courseId, null);
      await fetchCourses();
      setAssignedCourseIds(assignedCourseIds.filter(id => id !== courseId));
    } catch (error) {
      console.error('Error removing course:', error);
      setError('Failed to remove course. Please try again.');
    }
  };

  const availableCourses = allCourses.filter(
    course => !assignedCourseIds.includes(course.id)
  );

  const assignedCourses = allCourses.filter(
    course => assignedCourseIds.includes(course.id)
  );

  return (
    <>
      <style>{`
        .assignment-container {
          font-family: 'DM Sans', sans-serif;
        }
        
        .faculty-info {
          background: rgba(124, 58, 237, 0.1);
          border: 1px solid rgba(124, 58, 237, 0.2);
          border-radius: 12px;
          padding: 16px;
          margin-bottom: 24px;
        }
        
        .select-field {
          width: 100%;
          padding: 10px 12px;
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 10px;
          color: white;
          font-size: 14px;
          cursor: pointer;
          transition: all 0.2s ease;
        }
        
        .select-field:focus {
          outline: none;
          border-color: #7C3AED;
          box-shadow: 0 0 0 2px rgba(124, 58, 237, 0.2);
        }
        
        .select-field option {
          background: #1a1a1f;
        }
        
        .assigned-course-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 12px;
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 10px;
          transition: all 0.2s ease;
        }
        
        .assigned-course-item:hover {
          background: rgba(255,255,255,0.05);
          border-color: rgba(255,255,255,0.15);
        }
        
        .btn-primary {
          padding: 10px 24px;
          background: linear-gradient(135deg, #7C3AED 0%, #2563EB 100%);
          border: none;
          border-radius: 10px;
          color: white;
          font-weight: 600;
          transition: all 0.2s ease;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 8px;
        }
        
        .btn-primary:hover:not(:disabled) {
          transform: translateY(-1px);
          box-shadow: 0 4px 12px rgba(124, 58, 237, 0.3);
        }
        
        .btn-primary:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }
        
        .btn-secondary {
          padding: 10px 20px;
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 10px;
          color: rgba(255,255,255,0.7);
          font-weight: 500;
          transition: all 0.2s ease;
          cursor: pointer;
        }
        
        .btn-secondary:hover {
          background: rgba(255,255,255,0.1);
          border-color: rgba(255,255,255,0.2);
          color: white;
        }
        
        .btn-danger {
          padding: 6px;
          background: rgba(239, 68, 68, 0.1);
          border: none;
          border-radius: 8px;
          color: #f87171;
          cursor: pointer;
          transition: all 0.2s ease;
        }
        
        .btn-danger:hover {
          background: rgba(239, 68, 68, 0.2);
          transform: scale(1.05);
        }
        
        .error-message {
          background: rgba(239, 68, 68, 0.1);
          border: 1px solid rgba(239, 68, 68, 0.3);
          border-radius: 10px;
          padding: 10px 12px;
          color: #FCA5A5;
          font-size: 12px;
          margin-bottom: 16px;
        }
      `}</style>

      <div className="assignment-container">
        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        <div className="faculty-info">
          <div className="flex items-center gap-2 mb-2">
            <UserCircleIcon className="w-5 h-5 text-purple-400" />
            <span className="text-sm font-medium text-gray-300">Faculty:</span>
          </div>
          <p className="text-white font-medium">{faculty?.name}</p>
          <p className="text-sm text-gray-400 mt-1">{faculty?.designation} • {faculty?.departmentName}</p>
        </div>

        <div className="mb-6">
          <h4 className="text-sm font-semibold uppercase tracking-wider text-gray-400 mb-3">
            Assign New Course
          </h4>
          <div className="flex gap-3">
            <select
              value={selectedCourse}
              onChange={(e) => setSelectedCourse(e.target.value)}
              className="select-field flex-1"
            >
              <option value="">Select a course to assign</option>
              {availableCourses.map(course => (
                <option key={course.id} value={course.id}>
                  {course.code} - {course.name} ({course.credits} credits)
                </option>
              ))}
            </select>
            <button
              onClick={handleAssign}
              disabled={!selectedCourse}
              className="btn-primary"
            >
              <PlusIcon className="w-4 h-4" />
              Assign
            </button>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-gray-400 mb-3">
            Currently Assigned Courses ({assignedCourses.length})
          </h4>
          {assignedCourses.length === 0 ? (
            <div className="text-center py-8 text-gray-400">
              <BookOpenIcon className="w-12 h-12 mx-auto mb-2 opacity-50" />
              <p className="text-sm">No courses assigned yet</p>
            </div>
          ) : (
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {assignedCourses.map(course => (
                <div key={course.id} className="assigned-course-item">
                  <div className="flex-1">
                    <p className="font-medium text-white">{course.code} - {course.name}</p>
                    <p className="text-sm text-gray-400">{course.departmentName} | {course.credits} credits | Semester {course.semester}</p>
                  </div>
                  <button
                    onClick={() => handleRemove(course.id)}
                    className="btn-danger"
                    title="Remove course"
                  >
                    <TrashIcon className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="flex justify-end pt-6 border-t border-gray-700 mt-6">
          <button onClick={onCancel} className="btn-secondary">
            Close
          </button>
        </div>
      </div>
    </>
  );
};

export default CourseAssignment;