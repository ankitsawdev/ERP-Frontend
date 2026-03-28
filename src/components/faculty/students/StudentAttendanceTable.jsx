import React, { useState, useEffect } from "react";
import { facultyService } from "../../../services/facultyService";
import {
  CalendarIcon,
  CheckCircleIcon,
  XCircleIcon,
  UserGroupIcon,
} from "@heroicons/react/24/outline";

const StudentAttendanceTable = ({ courseId, students, onAttendanceSaved }) => {
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [attendance, setAttendance] = useState([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState(null);

  useEffect(() => {
    if (courseId && date) {
      loadAttendance();
    }
  }, [courseId, date]);

  const loadAttendance = async () => {
    setLoading(true);
    try {
      const records = await facultyService.getAttendance(courseId, date);
      const fullAttendance = students.map((student) => {
        const record = records.find((r) => r.studentId === student.id);
        return {
          studentId: student.id,
          studentName: student.name,
          status: record ? record.status : "absent",
        };
      });
      setAttendance(fullAttendance);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = (studentId, newStatus) => {
    setAttendance((prev) =>
      prev.map((a) =>
        a.studentId === studentId ? { ...a, status: newStatus } : a,
      ),
    );
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const records = attendance.map(({ studentId, status }) => ({
        studentId,
        status,
      }));
      await facultyService.saveAttendance(courseId, date, records);
      setMessage({ type: "success", text: "Attendance saved successfully!" });
      setTimeout(() => setMessage(null), 3000);
      if (onAttendanceSaved) onAttendanceSaved();
    } catch (err) {
      setMessage({ type: "error", text: "Failed to save attendance." });
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <style>{`
        .attendance-container {
          background: rgba(255,255,255,0.02);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 20px;
          overflow: hidden;
        }
        
        .attendance-header {
          padding: 16px 20px;
          border-bottom: 1px solid rgba(255,255,255,0.08);
          background: rgba(255,255,255,0.02);
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 16px;
        }

        /* ✅ DARK DATE INPUT FIX */
        .date-input {
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 10px;
          padding: 8px 12px;
          color: white;
          font-size: 14px;
          color-scheme: dark;
        }

        .date-input:focus {
          outline: none;
          border-color: #7C3AED;
        }

        .save-btn {
          padding: 8px 20px;
          background: linear-gradient(135deg, #7C3AED 0%, #2563EB 100%);
          border: none;
          border-radius: 10px;
          color: white;
          font-weight: 600;
          cursor: pointer;
        }

        .attendance-table {
          width: 100%;
          border-collapse: collapse;
          background: transparent;
        }

        .attendance-table thead {
          background: rgba(255,255,255,0.02);
        }

        .attendance-table th {
          padding: 12px 20px;
          font-size: 11px;
          color: rgba(255,255,255,0.5);
          border-bottom: 1px solid rgba(255,255,255,0.08);
        }

        .attendance-table td {
          padding: 12px 20px;
          color: rgba(255,255,255,0.8);
          border-bottom: 1px solid rgba(255,255,255,0.05);
        }

        .radio-group {
          display: flex;
          gap: 16px;
        }

        .radio-input {
          accent-color: #7C3AED;
        }

        .radio-label {
          display: flex;
          align-items: center;
          gap: 6px;
          cursor: pointer;
        }

        .empty-state {
          text-align: center;
          padding: 40px;
          color: rgba(255,255,255,0.4);
        }
      `}</style>

      <div className="attendance-container">
        {/* Header */}
        <div className="attendance-header">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <CalendarIcon className="w-5 h-5 text-purple-400" />
              <span className="text-white font-semibold">Mark Attendance</span>
            </div>
            <p className="text-xs text-gray-400">
              Select date and mark student attendance
            </p>
          </div>

          <div className="flex gap-3">
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="date-input"
            />

            <button onClick={handleSave} className="save-btn" disabled={saving}>
              {saving ? "Saving..." : "Save Attendance"}
            </button>
          </div>
        </div>

        {/* Message */}
        {message && (
          <div className="p-3 text-sm text-green-300">{message.text}</div>
        )}

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="attendance-table">
            <thead>
              <tr>
                <th>Student ID</th>
                <th>Student Name</th>
                <th>Attendance</th>
              </tr>
            </thead>
            <tbody>
              {attendance.length === 0 ? (
                <tr>
                  <td colSpan="3" className="empty-state">
                    <UserGroupIcon className="w-10 h-10 mx-auto mb-2 opacity-50" />
                    No students found
                  </td>
                </tr>
              ) : (
                attendance.map((record) => (
                  <tr key={record.studentId}>
                    <td>{record.studentId}</td>
                    <td className="text-white">{record.studentName}</td>
                    <td>
                      <div className="radio-group">
                        <label className="radio-label text-green-400">
                          <input
                            type="radio"
                            checked={record.status === "present"}
                            onChange={() =>
                              handleStatusChange(record.studentId, "present")
                            }
                            className="radio-input"
                          />
                          {/* <CheckCircleIcon className="w-4 h-4" /> */}
                          Present
                        </label>

                        <label className="radio-label text-red-400">
                          <input
                            type="radio"
                            checked={record.status === "absent"}
                            onChange={() =>
                              handleStatusChange(record.studentId, "absent")
                            }
                            className="radio-input"
                          />
                          {/* <XCircleIcon className="w-4 h-4" /> */}
                          Absent
                        </label>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export default StudentAttendanceTable;
