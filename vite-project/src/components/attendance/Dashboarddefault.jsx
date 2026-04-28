import React from "react";
import { useEffect, useState } from "react";
import { getStudentCount } from "../../db/attendanceService";

function Dashboarddefault({ school_id }) {
  const [studentCount, setStudentCount] = useState({
    totalCount: 0,
    presentCount: 0,
    absentCount: 0,
  });

  useEffect(() => {
    async function count() {
      if (!school_id) return;
      const { totalCount, presentCount, absentCount } = await getStudentCount(
        school_id,
        new Date().toISOString().split("T")[0],
      );
      console.log({ totalCount, presentCount, absentCount });
      setStudentCount({ totalCount, presentCount, absentCount });
    }
    count();
    console.log("dashboard visible mounted");

    window.addEventListener("dashboard-visible", count);
    return () => {
      window.removeEventListener("dashboard-visible", count);
      console.log("dashboard visible unmounted");
    };
  }, [school_id]);

  return (
    <div id="dashboard-view">
      <h2 className="text-2xl font-semibold text-gray-800 mb-4">
        Today's Overview
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-500">
          <h3 className="font-semibold text-blue-700">Total Students</h3>
          <p id="total-students" className="text-2xl font-bold text-blue-800">
            {studentCount.totalCount}
          </p>
        </div>
        <div className="bg-green-50 p-4 rounded-lg border-l-4 border-green-500">
          <h3 className="font-semibold text-green-700">Present Today</h3>
          <p id="present-today" className="text-2xl font-bold text-green-800">
            {studentCount.presentCount}
          </p>
        </div>
        <div className="bg-red-50 p-4 rounded-lg border-l-4 border-red-500">
          <h3 className="font-semibold text-red-700">Absent Today</h3>
          <p id="absent-today" className="text-2xl font-bold text-red-800">
            {studentCount.absentCount}
          </p>
        </div>
        <div className="bg-yellow-50 p-4 rounded-lg border-l-4 border-yellow-500">
          <h3 className="font-semibold text-yellow-700">Attendance Rate</h3>
          <p
            id="attendance-rate"
            className="text-2xl font-bold text-yellow-800"
          >
            {studentCount.totalCount > 0
              ? (
                  (studentCount.presentCount / studentCount.totalCount) *
                  100
                ).toFixed(1)
              : "0.0"}
            %
          </p>
        </div>
      </div>

      {/* <!-- Recent Records --> */}
      <div className="bg-gray-50 p-4 rounded-lg">
        <h3 className="font-semibold text-gray-700 mb-3">
          Recent Attendance Records
        </h3>
        <div id="recent-records" className="space-y-2">
          {/* <!-- Recent records will be populated here --> */}
        </div>
      </div>
    </div>
  );
}

export default Dashboarddefault;
