import React, { useState } from "react";
import { showDashboard } from "./attendance";
import { getAttendanceByDateAndGrade } from "../../db/attendanceService";

function ReportsView({ school_id }) {
  const [reportClass, setReportClass] = React.useState("");
  const [reportFromDate, setReportFromDate] = React.useState("");
  const [reportToDate, setReportToDate] = React.useState("");
  const [fetchedData, setFetchedData] = useState([]);

  async function getattendancebygrade() {
    if (!reportFromDate || !reportToDate) {
      alert("Please select date range");
      return;
    }

    const data = await getAttendanceByDateAndGrade(
      reportFromDate,
      reportToDate,
      school_id,
      parseInt(reportClass),
    );
    setFetchedData(data);
  }
  return (
    <div id="reports-view" className="hidden">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-semibold text-gray-800">
          Attendance Reports
        </h2>
        <button
          onClick={showDashboard}
          className="text-gray-600 hover:text-gray-800"
        >
          ← Back to Dashboard
        </button>
      </div>

      {/* <!-- Report Filters --> */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Class
          </label>
          <select
            id="report-class"
            className="w-full p-3 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
            value={reportClass}
            onChange={(e) => setReportClass(e.target.value)}
          >
            <option value="">All Classes</option>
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
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            From Date
          </label>
          <input
            type="date"
            id="report-from-date"
            className="w-full p-3 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
            value={reportFromDate}
            onChange={(e) => setReportFromDate(e.target.value)}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            To Date
          </label>
          <input
            type="date"
            id="report-to-date"
            className="w-full p-3 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
            value={reportToDate}
            onChange={(e) => setReportToDate(e.target.value)}
          />
        </div>
      </div>

      <div className="flex gap-2 mb-6">
        <button
          onClick={getattendancebygrade}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md font-semibold"
        >
          Generate Report
        </button>

        {/* <!-- Export Dropdown --> */}
        <div className="relative">
          <button
            id="export-btn"
            className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-md font-semibold flex items-center gap-2"
          >
            Export Report
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M19 9l-7 7-7-7"
              ></path>
            </svg>
          </button>

          <div
            id="export-menu"
            className="hidden absolute top-full left-0 mt-1 bg-white border border-gray-300 rounded-md shadow-lg z-10 min-w-48"
          >
            <button
              onClick="exportCurrentReport('csv')"
              className="block w-full text-left px-4 py-2 hover:bg-gray-50 border-b"
            >
              📄 Export as CSV
            </button>
            <button
              onclick="exportCurrentReport('excel')"
              className="block w-full text-left px-4 py-2 hover:bg-gray-50 border-b"
            >
              📊 Export as Excel
            </button>
            <button
              onclick="exportCurrentReport('json')"
              className="block w-full text-left px-4 py-2 hover:bg-gray-50 border-b"
            >
              🔧 Export as JSON
            </button>
            <button
              onclick="exportDetailedReport()"
              className="block w-full text-left px-4 py-2 hover:bg-gray-50"
            >
              📋 Export Detailed Report
            </button>
          </div>
        </div>
      </div>

      {/* <!-- Report Results --> */}
      <div id="report-results" className="bg-gray-50 rounded-lg p-4">
        {fetchedData.length > 0 ? (
          <div className="flex items-center justify-between border-b border-gray-300 py-2">
            <p className="font-semibold w-1/4">Name</p>
            <p className="font-semibold w-1/4">Status</p>
            <p className="font-semibold w-1/4">Date</p>
            <p className="font-semibold w-1/4">Remarks</p>
          </div>
        ) : (
          ""
        )}
        {fetchedData.length ? (
          fetchedData.map((a) => {
            return (
              <div
                className="flex items-center justify-between border-b border-gray-300 py-2"
                key={a.id}
              >
                <p className="w-1/4">{a.students.name}</p>
                <p
                  className={`w-1/4 ${a.status === "present" ? "text-green-600" : a.status === "absent" ? "text-red-600" : "text-yellow-600"}`}
                >
                  {a.status}
                </p>
                <p className="w-1/4">{a.date}</p>
                <p className="w-1/4">{a.note}</p>
              </div>
            );
          })
        ) : (
          <p className="text-gray-500 text-center py-8">
            Click "Generate Report" to view attendance data
          </p>
        )}
      </div>
    </div>
  );
}

export default ReportsView;
