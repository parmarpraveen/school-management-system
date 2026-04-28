function showMarkAttendance() {
  hideAllViews();
  document.getElementById("mark-attendance-view").classList.remove("hidden");
}

function hideAllViews() {
  document.getElementById("dashboard-view").classList.add("hidden");
  document.getElementById("mark-attendance-view").classList.add("hidden");
  document.getElementById("reports-view").classList.add("hidden");
  document.getElementById("student-history-view").classList.add("hidden");
}

function showAttendanceReport() {
  hideAllViews();
  document.getElementById("reports-view").classList.remove("hidden");
}

function showDashboard() {
  hideAllViews();
  document.getElementById("dashboard-view").classList.remove("hidden");
  window.dispatchEvent(new CustomEvent("dashboard-visible"));
}

function showStudentSearch() {
  hideAllViews();
  document.getElementById("student-history-view").classList.remove("hidden");
}

export {
  showAttendanceReport,
  showDashboard,
  showStudentSearch,
  showMarkAttendance,
};
