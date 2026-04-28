import React, { useState } from "react";
import { debounce } from "../../utils/utility";
import {
  PersonAdd,
  Subject,
  ArrowBack,
  Groups,
  AssignmentInd,
} from "@mui/icons-material";
import { getTeachersOnSearch } from "../../db/classService";

function ManageClass({ selectedClass, setSelectedClass,school_id }) {
  const [teachers,setTeachers]=useState([]);
  const handleAssignTeacher = (e) => {
    e.preventDefault();
    // Dummy logic for UI prototype
    alert(`Assigning teacher for ${selectedClass.name}`);
  };

  const handleAddStudent = (e) => {
    e.preventDefault();
    alert(`Adding student to ${selectedClass.name}`);
  };

  const handleAssignSubject = (e) => {
    e.preventDefault();
    alert(`Assigning subject to ${selectedClass.name}`);
  };
  function handleTeacherSearch(string){
    const debouncedSearch = debounce(async (string) => {
      const teachers = await getTeachersOnSearch(string, school_id);
      setTeachers(teachers);
    }, 500);
    debouncedSearch(string);
  }

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-8 mt-4 animate-in fade-in zoom-in duration-300">
      <button
        onClick={() => setSelectedClass(null)}
        className="flex items-center text-indigo-600 hover:text-indigo-800 mb-6 font-semibold transition-colors bg-indigo-50 px-4 py-2 rounded-full w-max hover:bg-indigo-100"
      >
        <ArrowBack fontSize="small" className="mr-2" /> Back to Classes
        Dashboard
      </button>

      <div className="bg-white/80 backdrop-blur-xl shadow-2xl rounded-3xl p-6 md:p-10 mb-8 border border-white/40">
        <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-gray-100 pb-6 mb-8 gap-4">
          <div>
            <h2 className="text-4xl font-extrabold text-transparent bg-clip-text bg-linear-to-r from-indigo-700 to-purple-600">
              {selectedClass.name}
            </h2>
            <p className="text-gray-500 mt-2 font-medium">
              Manage students, teachers, and subjects
            </p>
          </div>
          <div className="flex gap-3">
            <span className="bg-indigo-50 text-indigo-700 px-4 py-2 rounded-xl font-semibold flex items-center shadow-sm">
              <Groups className="mr-2 text-indigo-500" />{" "}
              {selectedClass.students} Students
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Assign Class Teacher */}
          <div className="bg-linear-to-br from-white to-gray-50 p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition">
            <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center mb-6 shadow-inner">
              <AssignmentInd className="text-blue-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">
              Class Teacher
            </h3>
            <p className="text-gray-500 text-sm mb-6">
              Currently assigned:{" "}
              <strong className="text-gray-800">
                {selectedClass.classTeacher}
              </strong>
            </p>

            <form className="flex gap-3" onSubmit={handleAssignTeacher}>
              <input
                type="text"
                onChange={(e) =>{}}
                placeholder="Enter Teacher Name"
                className="flex-1 px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all shadow-sm"
                required
              />
              <button
                type="submit"
                className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 shadow-md hover:shadow-lg transition-all active:scale-95"
              >
                Assign
              </button>
            </form>
          </div>

          {/* Add Students */}
          <div className="bg-linear-to-br from-white to-gray-50 p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition">
            <div className="w-12 h-12 bg-green-100 rounded-2xl flex items-center justify-center mb-6 shadow-inner">
              <PersonAdd className="text-green-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">
              Enroll Student
            </h3>
            <p className="text-gray-500 text-sm mb-6">
              Add a new student to this class
            </p>

            <form className="space-y-4" onSubmit={handleAddStudent}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Student Full Name"
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all shadow-sm"
                  required
                />
                <input
                  type="text"
                  placeholder="Roll / Admission No."
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all shadow-sm"
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full px-4 py-3 bg-green-600 text-white font-semibold rounded-xl hover:bg-green-700 shadow-md hover:shadow-lg transition-all active:scale-95"
              >
                Complete Enrollment
              </button>
            </form>
          </div>

          {/* Assign Subjects */}
          <div className="bg-linear-to-br from-white to-gray-50 p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition lg:col-span-2">
            <div className="w-12 h-12 bg-purple-100 rounded-2xl flex items-center justify-center mb-6 shadow-inner">
              <Subject className="text-purple-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">
              Subject Allocation
            </h3>
            <p className="text-gray-500 text-sm mb-6">
              Assign subjects and their respective teachers to this class
            </p>

            <form
              className="flex flex-col md:flex-row gap-4"
              onSubmit={handleAssignSubject}
            >
              <input
                type="text"
                placeholder="Subject Name (e.g., Mathematics)"
                className="flex-1 px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all shadow-sm"
                required
              />
              <input
                type="text"
                placeholder="Subject Teacher"
                className="flex-1 px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all shadow-sm"
                required
              />
              <button
                type="submit"
                className="px-8 py-3 bg-purple-600 text-white font-semibold rounded-xl hover:bg-purple-700 shadow-md hover:shadow-lg transition-all active:scale-95 whitespace-nowrap"
              >
                Add Subject
              </button>
            </form>

            {selectedClass.subjects.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-2">
                {selectedClass.subjects.map((sub, idx) => (
                  <span
                    key={idx}
                    className="px-4 py-2 bg-purple-50 border border-purple-100 text-purple-700 rounded-xl text-sm font-medium shadow-sm"
                  >
                    {sub}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ManageClass;
