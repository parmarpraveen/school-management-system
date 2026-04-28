import React from "react";
import {showAttendanceReport,showStudentSearch,showMarkAttendance} from "../components/attendance/attendance";
import MarkAttendance from "../components/attendance/MarkAttendance";
import Dashboarddefault from "../components/attendance/Dashboarddefault";
import ReportsView from "../components/attendance/ReportsView";
import StudentHistoryView from "../components/attendance/StudentHistoryView";
function Attendance({school_id}) {

  return (
    <div className="container mx-auto px-4 py-6 max-w-7xl">
      {/* <!-- Quick Actions --> */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <button
          onClick={showMarkAttendance}
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-300 shadow-md"
        >
          📝 Mark Today's Attendance
        </button>
        <button
          onClick={showAttendanceReport}
          className="bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-300 shadow-md"
        >
          📊 View Reports
        </button>
        <button
          onClick={showStudentSearch}
          className="bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-300 shadow-md"
        >
          🔍 Student History
        </button>
      </div>

      {/* <!-- Main Content Area --> */}
      <div id="main-content" className="bg-white rounded-lg shadow-sm p-6">
        {/* <!-- Default Dashboard View --> */}
        <Dashboarddefault school_id={school_id}/>

        {/* <!-- Mark Attendance View --> */}
        <MarkAttendance school_id={school_id}/>

        {/* <!-- Reports View --> */}
        <ReportsView school_id={school_id}/>

        {/* <!-- Student History View --> */}
        <StudentHistoryView school_id={school_id}/>
      </div>
    </div>
  );
}

export default Attendance;
