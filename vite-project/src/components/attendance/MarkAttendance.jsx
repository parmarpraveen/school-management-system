import React, { useState } from "react";
import { addManyAttendance, loadStudents } from "../../db/attendanceService";
import { showDashboard } from "./attendance";
const MarkAttendance = ({ school_id }) => {
  const [students, setStudents] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [date, setDate] = useState("");
  const [grade, setGrade] = useState("");

  async function loadStudentsForAttendance(school_id) {
    if (!grade) {
      alert("Please select class");
      return;
    }
    const d = await loadStudents(school_id, parseInt(grade));
    setStudents(d);
  }

  function handleAttendanceChange(student_id, status) {
    if (!date) {
      alert("Please select date");
      return;
    }
    if (!grade) {
      alert("Please select class");
      return;
    }
    setAttendance((prev) => {
      const existing = prev.find((a) => a.student_id === student_id);
      if (existing) {
        return prev.map((a) =>
          a.student_id === student_id ? { ...a, status, date, school_id } : a,
        );
      }
      return [...prev, { student_id, status, date, school_id }];
    });
  }
  function handleRemarksChange(student_id, note) {
    if (!date) {
      alert("Please select date");
      return;
    }
    if (!grade) {
      alert("Please select class");
      return;
    }
    setAttendance((prev) => {
      const existing = prev.find((a) => a.student_id === student_id);
      if (existing) {
        return prev.map((a) =>
          a.student_id === student_id ? { ...a, note, date, school_id } : a,
        );
      }
      return [...prev, { student_id, note, date, school_id }];
    });
  }

  async function handleSaveAttendance() {
    if (!date) {
      alert("Please select date");
      return;
    }
    if (!grade) {
      alert("Please select class");
      return;
    }
    if (attendance.length === 0) {
      alert("Please mark attendance");
      return;
    }
    await addManyAttendance(attendance);
    setAttendance([]);
    setStudents([]);
    setGrade("");
  }

  function markAllPresent() {
    if (!date) {
      alert("Please select date");
      return;
    }
    if (!grade) {
      alert("Please select class");
      return;
    }
    const d = students.map((a) => ({
      student_id: a.id,
      status: "present",
      date,
      school_id,
    }));
    setAttendance(d);
  }

  function markAllAbsent() {
    if (!date) {
      alert("Please select date");
      return;
    }
    if (!grade) {
      alert("Please select class");
      return;
    }
    const d = students.map((a) => ({
      student_id: a.id,
      status: "absent",
      date,
      school_id,
    }));
    setAttendance(d);
  }

  function clearAllMarks() {
    setAttendance([]);
    setStudents([]);
    setGrade("");
    setDate("");
  }
  return (
    <div id="mark-attendance-view" className="hidden">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-semibold text-gray-800">
          Mark Attendance
        </h2>
        <button
          onClick={showDashboard}
          className="text-gray-600 hover:text-gray-800"
        >
          ← Back to Dashboard
        </button>
      </div>

      {/* <!-- Date and Class Selection --> */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Date
          </label>
          <input
            type="date"
            id="attendance-date"
            className="w-full p-3 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
            onChange={(e) => setDate(e.target.value)}
            value={date}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Class
          </label>
          <select
            id="attendance-class"
            className="w-full p-3 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
            onChange={(e) => setGrade(e.target.value)}
            value={grade}
          >
            <option value="">Select Class</option>
            <option value="Nursery">Nursery</option>
            <option value="LKG">LKG</option>
            <option value="UKG">UKG</option>
            <option value="1">Grade 1</option>
            <option value="2">Grade 2</option>
            <option value="3">Grade 3</option>
            <option value="4">Grade 4</option>
            <option value="5">Grade 5</option>
            <option value="6">Grade 6</option>
            <option value="7">Grade 7</option>
            <option value="8">Grade 8</option>
            <option value="9">Grade 9</option>
            <option value="10">Grade 10</option>
            <option value="11">Grade 11</option>
            <option value="12">Grade 12</option>
          </select>
        </div>
        <div className="flex items-end">
          <button
            onClick={() => {
              loadStudentsForAttendance(school_id);
            }}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-md transition-colors duration-300"
          >
            Load Students
          </button>
        </div>
      </div>

      {/* <!-- Bulk Actions --> */}
      <div className="flex gap-2 mb-4">
        <button
          onClick={markAllPresent}
          className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md text-sm font-medium"
        >
          Mark All Present
        </button>
        <button
          onClick={markAllAbsent}
          className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md text-sm font-medium"
        >
          Mark All Absent
        </button>
        <button
          onClick={clearAllMarks}
          className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-md text-sm font-medium"
        >
          Clear All
        </button>
      </div>

      {/* <!-- Students List for Attendance --> */}
      <div id="students-attendance-list" className="bg-gray-50 rounded-lg p-4">
        {students && students.length > 0 ? (
          students.map((student) => (
            <div
              className="flex items-center justify-between p-3 bg-white rounded border"
              key={student.id}
            >
              <div className="flex-1">
                <span className="font-medium">{student.name}</span>
                <span className="text-gray-500 text-sm ml-2">
                  ({student.id})
                </span>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex gap-2">
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name={`attendance_${student.id}`}
                      value="present"
                      className="mr-1"
                      checked={
                        attendance.find((a) => a.student_id === student.id)
                          ?.status === "present"
                      }
                      onChange={(e) =>
                        handleAttendanceChange(student.id, e.target.value)
                      }
                    />
                    <span className="text-green-600 text-sm">Present</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name={`attendance_${student.id}`}
                      value="absent"
                      className="mr-1"
                      checked={
                        attendance.find((a) => a.student_id === student.id)
                          ?.status === "absent"
                      }
                      onChange={(e) =>
                        handleAttendanceChange(student.id, e.target.value)
                      }
                    />
                    <span className="text-red-600 text-sm">Absent</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name={`attendance_${student.id}`}
                      value="leave"
                      className="mr-1"
                      checked={
                        attendance.find((a) => a.student_id === student.id)
                          ?.status === "leave"
                      }
                      onChange={(e) =>
                        handleAttendanceChange(student.id, e.target.value)
                      }
                    />
                    <span className="text-yellow-600 text-sm">Leave</span>
                  </label>
                </div>
                <input
                  type="text"
                  placeholder="Remarks"
                  id={`remarks_${student.id}`}
                  className="w-32 p-1 text-sm border border-gray-300 rounded"
                  onChange={(e) =>
                    handleRemarksChange(student.id, e.target.value)
                  }
                />
              </div>
            </div>
          ))
        ) : (
          <p className="text-gray-500 text-center py-8">
            Select date and class to load students
          </p>
        )}
      </div>

      {/* <!-- Save Button --> */}
      <div className="mt-6 flex justify-end">
        <button
          onClick={handleSaveAttendance}
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-md transition-colors duration-300"
        >
          Save Attendance
        </button>
      </div>
    </div>
  );
};

export default MarkAttendance;
