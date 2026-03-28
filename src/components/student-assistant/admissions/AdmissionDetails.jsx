// import React, { useState, useEffect } from "react";
// import {
//   User,
//   Mail,
//   Phone,
//   BookOpen,
//   Calendar,
//   Clock,
//   Edit3,
//   X,
//   GraduationCap,
//   Hash,
//   Layers,
//   ChevronRight,
//   AlertCircle,
// } from "lucide-react";

// const AdmissionDetails = ({ admission, onClose, onEdit }) => {
//   const [visible, setVisible] = useState(false);

//   useEffect(() => {
//     const t = setTimeout(() => setVisible(true), 30);
//     return () => clearTimeout(t);
//   }, []);

//   if (!admission) return null;

//   const statusConfig = {
//     Admitted: {
//       bg: "linear-gradient(135deg, rgba(16,185,129,0.12), rgba(5,150,105,0.06))",
//       text: "#34d399",
//       dot: "#10b981",
//       border: "rgba(16,185,129,0.25)",
//       label: "Admitted",
//     },
//     Pending: {
//       bg: "linear-gradient(135deg, rgba(245,158,11,0.12), rgba(217,119,6,0.06))",
//       text: "#fbbf24",
//       dot: "#f59e0b",
//       border: "rgba(245,158,11,0.25)",
//       label: "Pending",
//     },
//     Rejected: {
//       bg: "linear-gradient(135deg, rgba(239,68,68,0.12), rgba(220,38,38,0.06))",
//       text: "#f87171",
//       dot: "#ef4444",
//       border: "rgba(239,68,68,0.25)",
//       label: "Rejected",
//     },
//   };
//   const sc = statusConfig[admission.status] || {
//     bg: "linear-gradient(135deg, rgba(107,114,128,0.12), rgba(75,85,99,0.06))",
//     text: "#9ca3af",
//     dot: "#9ca3af",
//     border: "rgba(107,114,128,0.25)",
//     label: admission.status,
//   };

//   const initials = admission.studentName
//     ? admission.studentName
//         .split(" ")
//         .map((n) => n[0])
//         .join("")
//         .slice(0, 2)
//         .toUpperCase()
//     : "??";

//   const fmtDate = (d) => {
//     try {
//       return new Date(d).toLocaleDateString("en-US", {
//         day: "numeric",
//         month: "long",
//         year: "numeric",
//       });
//     } catch {
//       return d;
//     }
//   };

//   const fmtDateTime = (d) => {
//     try {
//       return new Date(d).toLocaleString("en-US", {
//         dateStyle: "medium",
//         timeStyle: "short",
//       });
//     } catch {
//       return d;
//     }
//   };

//   return (
//     <>
//       <style>{`
//         @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap');

//         .ad-overlay {
//           position: fixed;
//           inset: 0;
//           background: rgba(0, 0, 0, 0.65);
//           backdrop-filter: blur(10px);
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           padding: 1.5rem;
//           z-index: 1000;
//           font-family: 'Inter', sans-serif;
//           animation: fadeIn 0.3s ease;
//         }

//         @keyframes fadeIn {
//           from { opacity: 0; }
//           to { opacity: 1; }
//         }

//         @keyframes slideUp {
//           from {
//             opacity: 0;
//             transform: translateY(30px);
//           }
//           to {
//             opacity: 1;
//             transform: translateY(0);
//           }
//         }

//         .ad-card {
//           background: #1a1e2c;
//           border-radius: 28px;
//           width: 100%;
//           max-width: 780px;
//           max-height: 90vh;
//           overflow: hidden;
//           box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
//           transform: translateY(${visible ? "0" : "30px"});
//           opacity: ${visible ? 1 : 0};
//           transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
//           display: flex;
//           flex-direction: column;
//           border: 1px solid rgba(255, 255, 255, 0.08);
//         }

//         /* Scrollable Content */
//         .ad-content-scroll {
//           flex: 1;
//           overflow-y: auto;
//           overflow-x: hidden;
//         }

//         .ad-content-scroll::-webkit-scrollbar {
//           width: 6px;
//         }

//         .ad-content-scroll::-webkit-scrollbar-track {
//           background: rgba(255, 255, 255, 0.05);
//           border-radius: 10px;
//         }

//         .ad-content-scroll::-webkit-scrollbar-thumb {
//           background: rgba(255, 255, 255, 0.2);
//           border-radius: 10px;
//         }

//         .ad-content-scroll::-webkit-scrollbar-thumb:hover {
//           background: rgba(255, 255, 255, 0.3);
//         }

//         /* Top banner */
//         .ad-banner {
//           position: relative;
//           padding: 2rem 2rem 1.75rem;
//           background: linear-gradient(135deg, #1f2937 0%, #111827 100%);
//           flex-shrink: 0;
//           border-bottom: 1px solid rgba(255, 255, 255, 0.08);
//         }

//         .ad-banner::before {
//           content: '';
//           position: absolute;
//           top: -50%;
//           right: -30%;
//           width: 280px;
//           height: 280px;
//           background: radial-gradient(circle, rgba(99, 102, 241, 0.15) 0%, transparent 70%);
//           pointer-events: none;
//         }

//         .ad-banner::after {
//           content: '';
//           position: absolute;
//           bottom: -30%;
//           left: -20%;
//           width: 200px;
//           height: 200px;
//           background: radial-gradient(circle, rgba(139, 92, 246, 0.12) 0%, transparent 70%);
//           pointer-events: none;
//         }

//         .ad-avatar {
//           width: 72px;
//           height: 72px;
//           border-radius: 20px;
//           background: linear-gradient(135deg, #6366f1, #8b5cf6);
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           font-size: 28px;
//           font-weight: 700;
//           color: #fff;
//           letter-spacing: 0.02em;
//           box-shadow: 0 8px 24px rgba(99, 102, 241, 0.25);
//           flex-shrink: 0;
//           border: 1px solid rgba(255, 255, 255, 0.15);
//         }

//         .ad-name {
//           font-size: 26px;
//           font-weight: 700;
//           color: #ffffff;
//           letter-spacing: -0.01em;
//           line-height: 1.2;
//           margin-bottom: 0.5rem;
//         }

//         .ad-status-pill {
//           display: inline-flex;
//           align-items: center;
//           gap: 8px;
//           padding: 6px 14px 6px 12px;
//           border-radius: 40px;
//           font-size: 12px;
//           font-weight: 600;
//           letter-spacing: 0.03em;
//           text-transform: uppercase;
//           backdrop-filter: blur(10px);
//         }

//         .ad-status-dot {
//           width: 8px;
//           height: 8px;
//           border-radius: 50%;
//           animation: pulse 2s infinite;
//         }

//         @keyframes pulse {
//           0%, 100% { opacity: 1; }
//           50% { opacity: 0.5; }
//         }

//         .ad-close-btn {
//           position: absolute;
//           top: 1.25rem;
//           right: 1.25rem;
//           width: 36px;
//           height: 36px;
//           border: none;
//           cursor: pointer;
//           border-radius: 12px;
//           background: rgba(255, 255, 255, 0.08);
//           backdrop-filter: blur(10px);
//           color: rgba(255, 255, 255, 0.7);
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           transition: all 0.2s ease;
//           z-index: 10;
//         }

//         .ad-close-btn:hover {
//           background: rgba(255, 255, 255, 0.15);
//           color: #ffffff;
//           transform: scale(1.05);
//         }

//         /* Body */
//         .ad-body {
//           padding: 2rem;
//           background: #1a1e2c;
//         }

//         .ad-section-label {
//           font-size: 11px;
//           font-weight: 700;
//           letter-spacing: 0.1em;
//           text-transform: uppercase;
//           color: #818cf8;
//           display: flex;
//           align-items: center;
//           gap: 8px;
//           margin-bottom: 1rem;
//         }

//         .ad-section-label svg {
//           stroke-width: 2;
//         }

//         .ad-grid-2 {
//           display: grid;
//           grid-template-columns: repeat(2, 1fr);
//           gap: 1rem;
//         }

//         .ad-grid-3 {
//           display: grid;
//           grid-template-columns: repeat(3, 1fr);
//           gap: 1rem;
//         }

//         .ad-field {
//           background: rgba(255, 255, 255, 0.04);
//           border: 1px solid rgba(255, 255, 255, 0.08);
//           border-radius: 14px;
//           padding: 1rem;
//           transition: all 0.2s ease;
//         }

//         .ad-field:hover {
//           border-color: rgba(129, 140, 248, 0.3);
//           background: rgba(255, 255, 255, 0.06);
//           transform: translateY(-1px);
//         }

//         .ad-field-label {
//           font-size: 10px;
//           font-weight: 600;
//           letter-spacing: 0.08em;
//           text-transform: uppercase;
//           color: rgba(255, 255, 255, 0.5);
//           margin-bottom: 0.5rem;
//           display: flex;
//           align-items: center;
//           gap: 4px;
//         }

//         .ad-field-value {
//           font-size: 14px;
//           font-weight: 500;
//           color: #e5e7eb;
//           line-height: 1.4;
//         }

//         .ad-field-empty {
//           font-size: 13px;
//           color: rgba(255, 255, 255, 0.3);
//           font-style: italic;
//         }

//         /* Audit trail */
//         .ad-audit {
//           background: rgba(99, 102, 241, 0.08);
//           border: 1px solid rgba(99, 102, 241, 0.2);
//           border-radius: 14px;
//           padding: 1rem;
//           display: flex;
//           flex-direction: column;
//           gap: 0.75rem;
//         }

//         .ad-audit-head {
//           font-size: 10px;
//           font-weight: 700;
//           letter-spacing: 0.12em;
//           text-transform: uppercase;
//           color: #818cf8;
//           display: flex;
//           align-items: center;
//           gap: 6px;
//         }

//         .ad-audit-text {
//           font-size: 13px;
//           color: #cbd5e1;
//           line-height: 1.5;
//         }

//         .ad-audit-text strong {
//           color: #a78bfa;
//           font-weight: 600;
//         }

//         .ad-audit-time {
//           font-size: 11px;
//           color: rgba(255, 255, 255, 0.5);
//           display: flex;
//           align-items: center;
//           gap: 4px;
//         }

//         /* Divider */
//         .ad-divider {
//           border: none;
//           border-top: 1px solid rgba(255, 255, 255, 0.08);
//           margin: 1.5rem 0;
//         }

//         /* Footer */
//         .ad-footer {
//           padding: 1.25rem 2rem;
//           background: rgba(0, 0, 0, 0.2);
//           border-top: 1px solid rgba(255, 255, 255, 0.08);
//           display: flex;
//           justify-content: flex-end;
//           gap: 0.75rem;
//           align-items: center;
//           flex-shrink: 0;
//         }

//         .ad-btn-ghost {
//           padding: 0.625rem 1.25rem;
//           background: transparent;
//           border: 1px solid rgba(255, 255, 255, 0.15);
//           border-radius: 12px;
//           color: rgba(255, 255, 255, 0.7);
//           font-family: 'Inter', sans-serif;
//           font-size: 13px;
//           font-weight: 500;
//           cursor: pointer;
//           transition: all 0.2s ease;
//         }

//         .ad-btn-ghost:hover {
//           border-color: rgba(255, 255, 255, 0.3);
//           background: rgba(255, 255, 255, 0.05);
//           color: #ffffff;
//         }

//         .ad-btn-primary {
//           padding: 0.625rem 1.5rem;
//           background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
//           border: none;
//           border-radius: 12px;
//           color: #fff;
//           font-family: 'Inter', sans-serif;
//           font-size: 13px;
//           font-weight: 600;
//           cursor: pointer;
//           display: flex;
//           align-items: center;
//           gap: 8px;
//           box-shadow: 0 4px 12px rgba(99, 102, 241, 0.3);
//           transition: all 0.2s ease;
//         }

//         .ad-btn-primary:hover {
//           transform: translateY(-1px);
//           box-shadow: 0 6px 20px rgba(99, 102, 241, 0.4);
//         }

//         .ad-btn-primary:active {
//           transform: translateY(0);
//         }

//         /* Responsive */
//         @media (max-width: 640px) {
//           .ad-overlay {
//             padding: 1rem;
//           }
          
//           .ad-grid-2,
//           .ad-grid-3 {
//             grid-template-columns: 1fr;
//             gap: 0.75rem;
//           }
          
//           .ad-body {
//             padding: 1.5rem;
//           }
          
//           .ad-banner {
//             padding: 1.5rem;
//           }
          
//           .ad-footer {
//             padding: 1rem 1.5rem;
//           }
          
//           .ad-name {
//             font-size: 20px;
//           }
          
//           .ad-avatar {
//             width: 56px;
//             height: 56px;
//             font-size: 22px;
//           }
//         }
//       `}</style>

//       <div
//         className="ad-overlay"
//         onClick={(e) => e.target === e.currentTarget && onClose?.()}
//       >
//         <div className="ad-card">
//           {/* Banner Section */}
//           <div className="ad-banner">
//             <button
//               className="ad-close-btn"
//               onClick={onClose}
//               aria-label="Close"
//             >
//               <X size={18} />
//             </button>

//             <div
//               style={{
//                 display: "flex",
//                 alignItems: "center",
//                 gap: "1.25rem",
//                 position: "relative",
//                 zIndex: 2,
//               }}
//             >
//               <div className="ad-avatar">{initials}</div>
//               <div style={{ flex: 1 }}>
//                 <div className="ad-name">{admission.studentName}</div>
//                 <div style={{ marginTop: "0.5rem" }}>
//                   <span
//                     className="ad-status-pill"
//                     style={{
//                       background: sc.bg,
//                       color: sc.text,
//                       border: `1px solid ${sc.border}`,
//                     }}
//                   >
//                     <span
//                       className="ad-status-dot"
//                       style={{ background: sc.dot }}
//                     />
//                     {sc.label}
//                   </span>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Scrollable Content */}
//           <div className="ad-content-scroll">
//             <div className="ad-body">
//               {/* Personal Information */}
//               <div>
//                 <div className="ad-section-label">
//                   <User size={14} /> Personal Information
//                 </div>
//                 <div className="ad-grid-2">
//                   <Field
//                     label="Email Address"
//                     value={admission.studentEmail}
//                     icon={<Mail size={12} />}
//                   />
//                   <Field
//                     label="Phone Number"
//                     value={admission.phone}
//                     icon={<Phone size={12} />}
//                   />
//                 </div>
//               </div>

//               <hr className="ad-divider" />

//               {/* Academic Records */}
//               <div>
//                 <div className="ad-section-label">
//                   <GraduationCap size={14} /> Academic Records
//                 </div>
//                 <div className="ad-grid-3" style={{ marginBottom: "1rem" }}>
//                   <Field label="Department" value={admission.department} />
//                   <Field label="Session" value={admission.session} />
//                   <Field label="Semester" value={admission.semester} />
//                 </div>
//                 <Field label="Program" value={admission.program} />
//               </div>

//               <hr className="ad-divider" />

//               {/* Additional Information */}
//               <div>
//                 <div className="ad-grid-2" style={{ gap: "1rem" }}>
//                   <div
//                     style={{
//                       display: "flex",
//                       flexDirection: "column",
//                       gap: "1rem",
//                     }}
//                   >
//                     <Field
//                       label="Admission Date"
//                       value={fmtDate(admission.admissionDate)}
//                       icon={<Calendar size={12} />}
//                     />
//                     {admission.remarks && (
//                       <Field
//                         label="Remarks"
//                         value={admission.remarks}
//                         icon={<AlertCircle size={12} />}
//                       />
//                     )}
//                   </div>

//                   <div className="ad-audit">
//                     <div className="ad-audit-head">
//                       <Clock size={12} /> System Audit
//                     </div>
//                     <div className="ad-audit-text">
//                       Created by <strong>{admission.createdBy}</strong>
//                     </div>
//                     <div className="ad-audit-time">
//                       <Clock size={10} />
//                       {fmtDateTime(admission.createdAt)}
//                     </div>
//                     {admission.updatedAt && (
//                       <div
//                         className="ad-audit-time"
//                         style={{ marginTop: "0.25rem" }}
//                       >
//                         Last updated: {fmtDateTime(admission.updatedAt)}
//                       </div>
//                     )}
//                   </div>
//                 </div>
//               </div>

//               {/* Extra spacing at bottom for smooth scroll */}
//               <div style={{ height: "0.5rem" }} />
//             </div>
//           </div>

//           {/* Footer */}
//           <div className="ad-footer">
//             <button className="ad-btn-ghost" onClick={onClose}>
//               Dismiss
//             </button>
//             <button className="ad-btn-primary" onClick={onEdit}>
//               <Edit3 size={14} />
//               Edit Application
//             </button>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// };

// const Field = ({ label, value, icon }) => (
//   <div className="ad-field">
//     <div className="ad-field-label">
//       {icon && <span style={{ marginRight: "4px" }}>{icon}</span>}
//       {label}
//     </div>
//     {value ? (
//       <div className="ad-field-value">{value}</div>
//     ) : (
//       <div className="ad-field-empty">Not provided</div>
//     )}
//   </div>
// );

// export default AdmissionDetails;


import React, { useState, useEffect } from "react";
import {
  XMarkIcon,
  PencilIcon,
  EnvelopeIcon,
  PhoneIcon,
  AcademicCapIcon,
  CalendarIcon,
  ClockIcon,
  UserCircleIcon,
  BuildingOfficeIcon,
  DocumentTextIcon,
  CheckCircleIcon,
  ClockIcon as ClockIconOutline,
  XCircleIcon
} from "@heroicons/react/24/outline";

const AdmissionDetails = ({ admission, onClose, onEdit }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 30);
    return () => clearTimeout(t);
  }, []);

  if (!admission) return null;

  const statusConfig = {
    Admitted: {
      bg: "bg-green-500/20",
      text: "text-green-400",
      dot: "bg-green-400",
      border: "border-green-500/30",
      icon: CheckCircleIcon
    },
    Pending: {
      bg: "bg-yellow-500/20",
      text: "text-yellow-400",
      dot: "bg-yellow-400",
      border: "border-yellow-500/30",
      icon: ClockIconOutline
    },
    Rejected: {
      bg: "bg-red-500/20",
      text: "text-red-400",
      dot: "bg-red-400",
      border: "border-red-500/30",
      icon: XCircleIcon
    },
  };

  const sc = statusConfig[admission.status] || {
    bg: "bg-gray-500/20",
    text: "text-gray-400",
    dot: "bg-gray-400",
    border: "border-gray-500/30",
    icon: ClockIconOutline
  };
  const StatusIcon = sc.icon;

  const initials = admission.studentName
    ? admission.studentName
        .split(" ")
        .map((n) => n[0])
        .join("")
        .slice(0, 2)
        .toUpperCase()
    : "??";

  const fmtDate = (d) => {
    try {
      return new Date(d).toLocaleDateString("en-US", {
        day: "numeric",
        month: "long",
        year: "numeric",
      });
    } catch {
      return d;
    }
  };

  const fmtDateTime = (d) => {
    try {
      return new Date(d).toLocaleString("en-US", {
        dateStyle: "medium",
        timeStyle: "short",
      });
    } catch {
      return d;
    }
  };

  const DetailItem = ({ icon: Icon, label, value }) => (
    <div className="bg-gray-800/30 rounded-xl p-4 border border-gray-700/50 hover:border-gray-600 transition-all">
      <div className="flex items-center gap-2 mb-2">
        <Icon className="w-4 h-4 text-purple-400" />
        <label className="text-xs font-semibold uppercase tracking-wider text-gray-400">
          {label}
        </label>
      </div>
      <p className="text-gray-200 font-medium break-all">{value || '—'}</p>
    </div>
  );

  return (
    <div className={`transition-all duration-300 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
      {/* Header */}
      <div className="bg-gradient-to-br from-purple-500/10 to-blue-500/10 rounded-xl p-5 border border-purple-500/20 mb-6">
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0">
            <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center">
              <span className="text-2xl font-bold text-white">{initials}</span>
            </div>
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-3 flex-wrap">
              <h3 className="text-xl font-bold text-white">{admission.studentName}</h3>
              <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${sc.bg} ${sc.text} ${sc.border}`}>
                <StatusIcon className="w-3 h-3" />
                {admission.status}
              </span>
            </div>
            <p className="text-sm text-gray-400 mt-1">Admission Application</p>
          </div>
          <button
            onClick={onClose}
            className="flex-shrink-0 p-2 rounded-lg hover:bg-white/10 transition-colors"
          >
            <XMarkIcon className="w-5 h-5 text-gray-400" />
          </button>
        </div>
      </div>

      {/* Details Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <DetailItem icon={UserCircleIcon} label="Student Name" value={admission.studentName} />
        <DetailItem icon={EnvelopeIcon} label="Email Address" value={admission.studentEmail} />
        <DetailItem icon={PhoneIcon} label="Phone Number" value={admission.phone} />
        <DetailItem icon={BuildingOfficeIcon} label="Department" value={admission.department} />
        <DetailItem icon={AcademicCapIcon} label="Program" value={admission.program} />
        <DetailItem icon={CalendarIcon} label="Session" value={admission.session} />
        <DetailItem icon={CalendarIcon} label="Semester" value={`Semester ${admission.semester}`} />
        <DetailItem icon={CalendarIcon} label="Admission Date" value={fmtDate(admission.admissionDate)} />
        {admission.remarks && (
          <div className="md:col-span-2">
            <DetailItem icon={DocumentTextIcon} label="Remarks" value={admission.remarks} />
          </div>
        )}
      </div>

      {/* Audit Trail */}
      <div className="bg-purple-500/5 border border-purple-500/20 rounded-xl p-4 mb-6">
        <div className="flex items-center gap-2 mb-3">
          <ClockIcon className="w-4 h-4 text-purple-400" />
          <span className="text-xs font-semibold uppercase tracking-wider text-purple-400">System Audit</span>
        </div>
        <div className="space-y-2">
          <p className="text-sm text-gray-300">
            Created by <span className="text-purple-400 font-medium">{admission.createdBy}</span>
          </p>
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <ClockIcon className="w-3 h-3" />
            <span>{fmtDateTime(admission.createdAt)}</span>
          </div>
          {admission.updatedAt && (
            <div className="flex items-center gap-2 text-xs text-gray-500">
              <ClockIcon className="w-3 h-3" />
              <span>Last updated: {fmtDateTime(admission.updatedAt)}</span>
            </div>
          )}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-end gap-3 pt-4 border-t border-gray-700">
        <button
          onClick={onClose}
          className="px-4 py-2 rounded-lg bg-gray-700 text-gray-300 hover:bg-gray-600 transition-colors"
        >
          Close
        </button>
        <button
          onClick={onEdit}
          className="px-4 py-2 rounded-lg bg-gradient-to-r from-purple-500 to-blue-500 text-white hover:from-purple-600 hover:to-blue-600 transition-all flex items-center gap-2"
        >
          <PencilIcon className="w-4 h-4" />
          Edit Application
        </button>
      </div>
    </div>
  );
};

export default AdmissionDetails;