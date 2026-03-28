import React, { useState } from "react";
import {
  EyeIcon,
  PencilIcon,
  TrashIcon,
  MagnifyingGlassIcon,
  XMarkIcon,
  UserCircleIcon,
  CheckCircleIcon,
  ClockIcon,
  XCircleIcon,
} from "@heroicons/react/24/outline";

const AdmissionList = ({
  admissions,
  onView,
  onEdit,
  onDelete,
  filters,
  onFilterChange,
  onClearFilters,
}) => {
  const [localFilters, setLocalFilters] = useState(filters);

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setLocalFilters({ ...localFilters, [name]: value });
  };

  const applyFilters = () => {
    onFilterChange(localFilters);
  };

  const resetFilters = () => {
    const emptyFilters = { session: "", status: "", search: "" };
    setLocalFilters(emptyFilters);
    onClearFilters();
  };

  const statusConfig = {
    Admitted: {
      icon: CheckCircleIcon,
      color: "text-green-400",
      bg: "bg-green-500/20",
      border: "border-green-500/30",
    },
    Pending: {
      icon: ClockIcon,
      color: "text-yellow-400",
      bg: "bg-yellow-500/20",
      border: "border-yellow-500/30",
    },
    Rejected: {
      icon: XCircleIcon,
      color: "text-red-400",
      bg: "bg-red-500/20",
      border: "border-red-500/30",
    },
  };

  return (
    <>
      <style>{`
        .admission-table-container {
          background: rgba(255,255,255,0.02);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 20px;
          overflow: hidden;
        }
        
        .filter-bar {
          padding: 20px;
          border-bottom: 1px solid rgba(255,255,255,0.08);
          background: rgba(255,255,255,0.02);
        }
        
        .filter-input {
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 12px;
          padding: 10px 12px 10px 36px;
          color: white;
          font-size: 14px;
          width: 100%;
        }
        
        .filter-input:focus {
          outline: none;
          border-color: #7C3AED;
          background: rgba(255,255,255,0.08);
        }

        .filter-select {
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 12px;
          padding: 10px 12px;
          color: white;
          font-size: 14px;
          width: 100%;
          cursor: pointer;
        }

        .filter-select:focus {
          outline: none;
          border-color: #7C3AED;
        }

        /* ✅ FIX: DARK DROPDOWN OPTIONS */
        .filter-select option {
          background-color: #1f2937;
          color: white;
        }

        .btn-filter {
          padding: 10px 20px;
          background: linear-gradient(135deg, #7C3AED 0%, #2563EB 100%);
          border: none;
          border-radius: 12px;
          color: white;
          font-weight: 600;
          cursor: pointer;
        }

        .btn-filter:hover {
          transform: translateY(-1px);
          box-shadow: 0 4px 12px rgba(124, 58, 237, 0.3);
        }

        .btn-reset {
          padding: 10px 20px;
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 12px;
          color: rgba(255,255,255,0.7);
          cursor: pointer;
        }

        .btn-reset:hover {
          background: rgba(255,255,255,0.1);
          color: white;
        }

        .admission-table {
          width: 100%;
          border-collapse: collapse;
        }

        .admission-table th {
          padding: 16px 20px;
          font-size: 11px;
          font-weight: 600;
          color: rgba(255,255,255,0.5);
          border-bottom: 1px solid rgba(255,255,255,0.08);
        }

        .admission-table td {
          padding: 16px 20px;
          color: rgba(255,255,255,0.8);
          border-bottom: 1px solid rgba(255,255,255,0.05);
        }

        .status-badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 4px 10px;
          border-radius: 20px;
          font-size: 11px;
          border: 1px solid;
        }

        .action-btn {
          padding: 6px;
          border-radius: 8px;
          margin: 0 4px;
        }

        .action-btn:hover {
          background: rgba(255,255,255,0.1);
        }

        .empty-state {
          text-align: center;
          padding: 60px 20px;
          color: rgba(255,255,255,0.4);
        }
      `}</style>

      <div className="admission-table-container">
        {/* Filters */}
        <div className="filter-bar">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="relative">
              <MagnifyingGlassIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input
                type="text"
                name="search"
                value={localFilters.search}
                onChange={handleFilterChange}
                placeholder="Search..."
                className="filter-input"
              />
            </div>

            <select
              name="session"
              value={localFilters.session}
              onChange={handleFilterChange}
              className="filter-select"
            >
              <option value="">All Sessions</option>
              <option value="2024-2025">2024-2025</option>
              <option value="2023-2024">2023-2024</option>
            </select>

            <select
              name="status"
              value={localFilters.status}
              onChange={handleFilterChange}
              className="filter-select"
            >
              <option value="">All Status</option>
              <option value="Admitted">Admitted</option>
              <option value="Pending">Pending</option>
              <option value="Rejected">Rejected</option>
            </select>

            <div className="flex gap-2">
              <button onClick={applyFilters} className="btn-filter flex-1">
                Apply Filters
              </button>
              <button onClick={resetFilters} className="btn-reset">
                <XMarkIcon className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Table */}
        <table className="admission-table">
          <tbody>
            {admissions.length === 0 ? (
              <tr>
                <td colSpan="7" className="empty-state">
                  <UserCircleIcon className="w-12 h-12 mx-auto mb-3 opacity-50" />
                  No admissions found
                </td>
              </tr>
            ) : (
              admissions.map((admission) => {
                const StatusIcon =
                  statusConfig[admission.status]?.icon || ClockIcon;
                const statusClass =
                  statusConfig[admission.status] || statusConfig.Pending;

                return (
                  <tr key={admission.id}>
                    <td>{admission.studentName}</td>
                    <td>{admission.studentEmail}</td>
                    <td>{admission.program}</td>
                    <td>{admission.session}</td>
                    <td>
                      <span
                        className={`status-badge ${statusClass.bg} ${statusClass.color} ${statusClass.border}`}
                      >
                        <StatusIcon className="w-3 h-3" />
                        {admission.status}
                      </span>
                    </td>
                    <td>
                      {new Date(admission.admissionDate).toLocaleDateString()}
                    </td>
                    <td className="text-right">
                      <EyeIcon className="w-4 h-4 inline mx-1 cursor-pointer" />
                      <PencilIcon className="w-4 h-4 inline mx-1 cursor-pointer" />
                      <TrashIcon className="w-4 h-4 inline mx-1 cursor-pointer" />
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default AdmissionList;
