// import React from 'react';

// const ProfileCard = ({ student }) => {
//   return (
//     <div className="bg-white rounded-lg shadow-md overflow-hidden">
//       <div className="bg-gradient-to-r from-blue-500 to-blue-600 px-6 py-4">
//         <h2 className="text-xl font-bold text-white">Student Profile</h2>
//       </div>
//       <div className="p-6">
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//           <div>
//             <label className="text-xs font-medium text-gray-500 uppercase">Student ID</label>
//             <p className="text-lg font-semibold text-gray-900">{student.studentId}</p>
//           </div>
//           <div>
//             <label className="text-xs font-medium text-gray-500 uppercase">Full Name</label>
//             <p className="text-lg font-semibold text-gray-900">{student.name}</p>
//           </div>
//           <div>
//             <label className="text-xs font-medium text-gray-500 uppercase">Email</label>
//             <p className="text-gray-700">{student.email}</p>
//           </div>
//           <div>
//             <label className="text-xs font-medium text-gray-500 uppercase">Phone</label>
//             <p className="text-gray-700">{student.phone}</p>
//           </div>
//           <div>
//             <label className="text-xs font-medium text-gray-500 uppercase">Department</label>
//             <p className="text-gray-700">{student.department}</p>
//           </div>
//           <div>
//             <label className="text-xs font-medium text-gray-500 uppercase">Program</label>
//             <p className="text-gray-700">{student.program}</p>
//           </div>
//           <div>
//             <label className="text-xs font-medium text-gray-500 uppercase">Session</label>
//             <p className="text-gray-700">{student.session}</p>
//           </div>
//           <div>
//             <label className="text-xs font-medium text-gray-500 uppercase">Current Semester</label>
//             <p className="text-gray-700">{student.currentSemester}</p>
//           </div>
//           <div>
//             <label className="text-xs font-medium text-gray-500 uppercase">Admission Date</label>
//             <p className="text-gray-700">{new Date(student.admissionDate).toLocaleDateString()}</p>
//           </div>
//           <div>
//             <label className="text-xs font-medium text-gray-500 uppercase">Status</label>
//             <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
//               student.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
//             }`}>
//               {student.status === 'active' ? 'Active' : 'Inactive'}
//             </span>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ProfileCard;


import React from 'react';
import { 
  UserCircleIcon, 
  EnvelopeIcon, 
  PhoneIcon, 
  AcademicCapIcon, 
  BuildingOfficeIcon,
  CalendarIcon,
  IdentificationIcon
} from '@heroicons/react/24/outline';

const ProfileCard = ({ student }) => {
  const getStatusBadge = (status) => {
    return status === 'active' 
      ? 'bg-green-500/20 text-green-400 border-green-500/30' 
      : 'bg-red-500/20 text-red-400 border-red-500/30';
  };

  const InfoRow = ({ icon: Icon, label, value }) => (
    <div className="bg-gray-800/30 rounded-lg p-3 border border-gray-700/50">
      <div className="flex items-center gap-2 mb-1">
        <Icon className="w-4 h-4 text-purple-400" />
        <span className="text-xs text-gray-400">{label}</span>
      </div>
      <p className="text-white font-medium">{value || '—'}</p>
    </div>
  );

  return (
    <>
      <style>{`
        .profile-card {
          background: rgba(255,255,255,0.02);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 20px;
          overflow: hidden;
        }
        
        .profile-header {
          background: linear-gradient(135deg, #3B82F6 0%, #2563EB 100%);
          padding: 20px 24px;
        }
        
        .profile-body {
          padding: 24px;
        }
        
        .avatar {
          width: 80px;
          height: 80px;
          background: linear-gradient(135deg, #7C3AED 0%, #2563EB 100%);
          border-radius: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 16px;
        }
        
        .info-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 12px;
        }
        
        .status-badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 4px 12px;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 600;
          border: 1px solid;
        }
      `}</style>

      <div className="profile-card">
        <div className="profile-header">
          <div className="flex items-center gap-4">
            <div className="avatar">
              <UserCircleIcon className="w-12 h-12 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">Student Profile</h2>
              <p className="text-sm text-blue-100">Personal and academic information</p>
            </div>
          </div>
        </div>
        
        <div className="profile-body">
          <div className="info-grid">
            <InfoRow icon={IdentificationIcon} label="Student ID" value={student.studentId} />
            <InfoRow icon={UserCircleIcon} label="Full Name" value={student.name} />
            <InfoRow icon={EnvelopeIcon} label="Email" value={student.email} />
            <InfoRow icon={PhoneIcon} label="Phone" value={student.phone} />
            <InfoRow icon={BuildingOfficeIcon} label="Department" value={student.department} />
            <InfoRow icon={AcademicCapIcon} label="Program" value={student.program} />
            <InfoRow icon={CalendarIcon} label="Session" value={student.session} />
            <InfoRow icon={CalendarIcon} label="Current Semester" value={student.currentSemester} />
            <InfoRow icon={CalendarIcon} label="Admission Date" value={new Date(student.admissionDate).toLocaleDateString()} />
            <div className="bg-gray-800/30 rounded-lg p-3 border border-gray-700/50">
              <div className="flex items-center gap-2 mb-1">
                <AcademicCapIcon className="w-4 h-4 text-purple-400" />
                <span className="text-xs text-gray-400">Status</span>
              </div>
              <span className={`status-badge ${getStatusBadge(student.status)}`}>
                <span className={`w-1.5 h-1.5 rounded-full ${student.status === 'active' ? 'bg-green-400' : 'bg-red-400'}`}></span>
                {student.status === 'active' ? 'Active' : 'Inactive'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProfileCard;