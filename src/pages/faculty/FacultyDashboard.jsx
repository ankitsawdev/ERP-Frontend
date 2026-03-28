// import React, { useState, useEffect } from 'react';

// import Layout from '../../components/common/Layout';
// import FacultyStats from '../../components/faculty/dashboard/FacultyStats';
// import CourseList from '../../components/faculty/courses/CourseList';
// import StudentList from '../../components/faculty/students/StudentList';
// import StudentAttendanceTable from '../../components/faculty/students/StudentAttendanceTable';
// import { facultyService } from '../../services/facultyService';
// import LoadingSpinner from '../../components/it-admin/common/LoadingSpinner';

// const FacultyDashboard = () => {
//   const [courses, setCourses] = useState([]);
//   const [selectedCourseId, setSelectedCourseId] = useState(null);
//   const [selectedCourse, setSelectedCourse] = useState(null);
//   const [students, setStudents] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     fetchCourses();
//   }, []);

//   useEffect(() => {
//     if (selectedCourseId) {
//       fetchCourseStudents(selectedCourseId);
//     }
//   }, [selectedCourseId]);

//   const fetchCourses = async () => {
//     setLoading(true);
//     try {
//       const data = await facultyService.getCourses();
//       setCourses(data);
//       if (data.length > 0) {
//         setSelectedCourseId(data[0].id);
//         setSelectedCourse(data[0]);
//       }
//     } catch (err) {
//       console.error(err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const fetchCourseStudents = async (courseId) => {
//     try {
//       const studentsData = await facultyService.getCourseStudents(courseId);
//       setStudents(studentsData);
//       const course = courses.find(c => c.id === courseId);
//       setSelectedCourse(course);
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   const handleSelectCourse = (courseId) => {
//     setSelectedCourseId(courseId);
//   };

//   if (loading) {
//     return (
//       <Layout>
//         <div className="flex justify-center items-center h-96">
//           <LoadingSpinner />
//         </div>
//       </Layout>
//     );
//   }

//   return (
//     <Layout>
//       <div className="p-6 space-y-8">
//         <div>
//           <h1 className="text-3xl font-bold text-gray-800 mb-2">Faculty Dashboard</h1>
//           <p className="text-gray-600">Manage your courses and student attendance</p>
//         </div>

//         <FacultyStats courses={courses} />

//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
//           <div className="lg:col-span-1">
//             <CourseList
//               courses={courses}
//               selectedCourseId={selectedCourseId}
//               onSelectCourse={handleSelectCourse}
//             />
//           </div>
//           <div className="lg:col-span-2 space-y-6">
//             {selectedCourse && (
//               <>
//                 <StudentList students={students} />
//                 <StudentAttendanceTable
//                   courseId={selectedCourseId}
//                   students={students}
//                   onAttendanceSaved={() => {
//                     // Optionally refresh something
//                   }}
//                 />
//               </>
//             )}
//           </div>
//         </div>
//       </div>
//     </Layout>
//   );
// };

// export default FacultyDashboard;




import React, { useState, useEffect } from 'react';
import Layout from '../../components/common/Layout';
import FacultyStats from '../../components/faculty/dashboard/FacultyStats';
import CourseList from '../../components/faculty/courses/CourseList';
import StudentList from '../../components/faculty/students/StudentList';
import StudentAttendanceTable from '../../components/faculty/students/StudentAttendanceTable';
import { facultyService } from '../../services/facultyService';
import LoadingSpinner from '../../components/it-admin/common/LoadingSpinner';
import { AcademicCapIcon, SparklesIcon } from '@heroicons/react/24/outline';

const FacultyDashboard = () => {
  const [courses, setCourses] = useState([]);
  const [selectedCourseId, setSelectedCourseId] = useState(null);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    fetchCourses();
  }, []);

  useEffect(() => {
    if (selectedCourseId) {
      fetchCourseStudents(selectedCourseId);
    }
  }, [selectedCourseId]);

  const fetchCourses = async () => {
    setLoading(true);
    try {
      const data = await facultyService.getCourses();
      setCourses(data);
      if (data.length > 0) {
        setSelectedCourseId(data[0].id);
        setSelectedCourse(data[0]);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchCourseStudents = async (courseId) => {
    try {
      const studentsData = await facultyService.getCourseStudents(courseId);
      setStudents(studentsData);
      const course = courses.find(c => c.id === courseId);
      setSelectedCourse(course);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSelectCourse = (courseId) => {
    setSelectedCourseId(courseId);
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
        
        .dashboard-header {
          margin-bottom: 32px;
        }
        
        .dashboard-title {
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
        
        .dashboard-subtitle {
          font-size: 14px;
          color: rgba(255,255,255,0.4);
        }
        
        .dashboard-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 24px;
        }
        
        @media (min-width: 1024px) {
          .dashboard-grid {
            grid-template-columns: 1fr 2fr;
          }
        }
      `}</style>

      <Layout>
        <div className={`${mounted ? 'animate-fadeInUp' : ''}`}>
          <div className="dashboard-header">
            <h1 className="dashboard-title">
              <AcademicCapIcon className="w-8 h-8 text-purple-400" />
              Faculty Dashboard
            </h1>
            <p className="dashboard-subtitle">Manage your courses and student attendance</p>
          </div>

          <FacultyStats courses={courses} />

          <div className="dashboard-grid">
            <div>
              <CourseList
                courses={courses}
                selectedCourseId={selectedCourseId}
                onSelectCourse={handleSelectCourse}
              />
            </div>
            <div className="space-y-6">
              {selectedCourse && (
                <>
                  <StudentList students={students} />
                  <StudentAttendanceTable
                    courseId={selectedCourseId}
                    students={students}
                    onAttendanceSaved={() => {}}
                  />
                </>
              )}
            </div>
          </div>
        </div>
      </Layout>
    </>
  );
};

export default FacultyDashboard;