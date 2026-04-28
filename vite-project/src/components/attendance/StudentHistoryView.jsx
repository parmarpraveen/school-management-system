import React from "react";
import {
  getStudentsOnSearch,
  getStudentHistory,
} from "../../db/attendanceService";
import { showDashboard } from "./attendance";
import StudentHistory from "./StudentHistory";
function StudentHistoryView({ school_id }) {
  const [student, setStudent] = React.useState({ name: "", id: "" });
  const [searchResults, setSearchResults] = React.useState([]);
  const [history, setHistory] = React.useState([]);

  function debounce(fn, delay) {
    let timer;

    return function (...args) {
      clearTimeout(timer);
      timer = setTimeout(() => {
        fn(...args);
      }, delay);
    };
  }

  async function searchStudent(string) {
    if (string == "" || string == " ") {
      setSearchResults([]);
      return;
    }
    const result = await getStudentsOnSearch(string, school_id);
    setSearchResults(result);
  }
  async function searchStudentHistory() {
    if (student.id == "") {
      return;
    }
    const result = await getStudentHistory(student.id);
    setHistory(result);
  }
  const debouncedSearch = debounce(searchStudent, 700);

  return (
    <div id="student-history-view" className="hidden">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-semibold text-gray-800">
          Student Attendance History
        </h2>
        <button
          onClick={showDashboard}
          className="text-gray-600 hover:text-gray-800"
        >
          ← Back to Dashboard
        </button>
      </div>

      {/* <!-- Student Search --> */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="relative">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Search Student
          </label>
          <input
            type="text"
            id="student-search"
            placeholder="Enter student name or ID"
            className="w-full p-3 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
            onChange={(e) => {
              // searchStudent(e.target.value);
              debouncedSearch(e.target.value);
            }}
          />
          <ul
            id="student-search-results"
            className="absolute top-full left-0 right-0 bg-white border border-gray-300 rounded-md shadow-lg mt-1 max-h-60 overflow-y-auto z-50"
            onClick={(e) => {
              const selectedStudent = {
                name: e.target.innerText,
                id: e.target.id,
              };
              setStudent(selectedStudent);
              setSearchResults([]);
              searchStudentHistory();
            }}
          >
            {searchResults.map((student) => (
              <li
                key={student.id}
                className="p-2 hover:bg-gray-100 cursor-pointer"
                id={student.id}
              >
                {student.name}
              </li>
            ))}
          </ul>
        </div>
        <div
          id="search-results"
          className="absolute top-full left-0 right-0 bg-white border border-gray-300 rounded-md shadow-lg mt-1 max-h-60 overflow-y-auto z-50"
        ></div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            From Date
          </label>
          <input
            type="date"
            id="history-from-date"
            className="w-full p-3 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            To Date
          </label>
          <input
            type="date"
            id="history-to-date"
            className="w-full p-3 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
      </div>

      <button
        onClick="searchStudentHistory()"
        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md font-semibold mb-6"
      >
        Search History
      </button>

      <div id="student-history-results" className="bg-gray-50 rounded-lg p-4">
        {student.name ? (
          <StudentHistory student={student} history={history} />
        ) : (
          <p className="text-gray-500 text-center py-8">
            Search for a student to view their attendance history
          </p>
        )}
      </div>
    </div>
  );
}

export default StudentHistoryView;
