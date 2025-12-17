
// Initialize attendance manager

//console.log('attendanceRecords type:', attendanceManager.attendanceRecords instanceof Map); // Should be true
//console.log('attendanceRecords:', attendanceManager.attendanceRecords);
let currentStudentsList = [];

// Set today's date by default
document.addEventListener('DOMContentLoaded', function () {
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('attendance-date').value = today;
    document.getElementById('report-from-date').value = today;
    document.getElementById('report-to-date').value = today;
    document.getElementById('history-from-date').value = today;
    document.getElementById('history-to-date').value = today;

    loadDashboardStats();
});

// Navigation functions
function showDashboard() {
    hideAllViews();
    document.getElementById('dashboard-view').classList.remove('hidden');
    loadDashboardStats();
}

function showMarkAttendance() {
    hideAllViews();
    document.getElementById('mark-attendance-view').classList.remove('hidden');
}

function showAttendanceReport() {
    hideAllViews();
    document.getElementById('reports-view').classList.remove('hidden');
}

function showStudentSearch() {
    hideAllViews();
    document.getElementById('student-history-view').classList.remove('hidden');
}

function hideAllViews() {
    document.getElementById('dashboard-view').classList.add('hidden');
    document.getElementById('mark-attendance-view').classList.add('hidden');
    document.getElementById('reports-view').classList.add('hidden');
    document.getElementById('student-history-view').classList.add('hidden');
}

// Dashboard functions
function loadDashboardStats() {
    const today = attendanceManager.getTodayDate();
    const todayRecord = attendanceManager.getAttendanceByDate(today);

    // Aggregate data for all classes
    let totalStudents = 0;
    let presentToday = 0;
    let absentToday = 0;

    if (todayRecord) {
        for (const [, classRecord] of todayRecord) {
            totalStudents += classRecord.students.size;
            for (const [, student] of classRecord.students) {
                if (student.status === 'present') presentToday++;
                if (student.status === 'absent') absentToday++;
            }
        }
    }

    const attendanceRate = totalStudents > 0 ? ((presentToday / totalStudents) * 100).toFixed(1) : 0;

    document.getElementById('total-students').textContent = totalStudents;
    document.getElementById('present-today').textContent = presentToday;
    document.getElementById('absent-today').textContent = absentToday;
    document.getElementById('attendance-rate').textContent = attendanceRate + '%';

    loadRecentRecords();
}


function loadRecentRecords() {
    // Get last 5 dates
    const dates = attendanceManager.getAllDates().slice(-5).reverse();
    const container = document.getElementById('recent-records');
    let records = [];

    for (const date of dates) {
        const dateRecord = attendanceManager.getAttendanceByDate(date);
        if (!dateRecord) continue;
        for (const [className, classRecord] of dateRecord) {
            records.push({
                date: date,
                className: className,
                students: Array.from(classRecord.students.values())
            });
        }
    }

    if (records.length === 0) {
        container.innerHTML = '<p class="text-gray-500 text-sm">No recent records</p>';
        return;
    }

    container.innerHTML = records.map(record => `
        <div class="flex justify-between items-center py-2 px-3 bg-white rounded border">
            <div>
                <span class="font-medium">${record.date}</span>
                <span class="text-gray-500 ml-2">${record.className}</span>
            </div>
            <div class="text-sm">
                <span class="text-green-600">${record.students.filter(s => s.status === 'present').length} Present</span>
                <span class="text-red-600 ml-2">${record.students.filter(s => s.status === 'absent').length} Absent</span>
            </div>
        </div>
    `).join('');
}

// Mark attendance functions
function loadStudentsForAttendance() {
    const selectedClass = document.getElementById('attendance-class').value;
    const selectedDate = document.getElementById('attendance-date').value;

    if (!selectedClass || !selectedDate) {
        alert('Please select both date and class');
        return;
    }

    const studentsList = student_manager.getStudentsByClass(String(selectedClass));

    if (studentsList.length === 0) {
        alert('No students found for the selected class');
        return;
    }
    const sampleStudents = studentsList.map(student => ({
        id: student.id,
        name: student.name
    }));

    currentStudentsList = sampleStudents;

    const existingClassRecord = attendanceManager.getAttendanceByDateAndClass(selectedDate, selectedClass);

    const container = document.getElementById('students-attendance-list');
    container.innerHTML = `
        <h3 class="font-semibold text-gray-700 mb-4">Students in ${selectedClass} for ${selectedDate}</h3>
        <div class="space-y-3">
            ${sampleStudents.map(student => {
        let existingStudent = null;
        if (existingClassRecord && existingClassRecord.students.has(student.id)) {
            existingStudent = existingClassRecord.students.get(student.id);
        }
        const currentStatus = existingStudent?.status || '';
        const currentRemarks = existingStudent?.remarks || '';

        return `
                <div class="flex items-center justify-between p-3 bg-white rounded border">
                    <div class="flex-1">
                        <span class="font-medium">${student.name}</span>
                        <span class="text-gray-500 text-sm ml-2">(${student.id})</span>
                    </div>
                    <div class="flex items-center gap-4">
                        <div class="flex gap-2">
                            <label class="flex items-center">
                                <input type="radio" name="attendance_${student.id}" value="present" ${currentStatus === 'present' ? 'checked' : ''} class="mr-1">
                                <span class="text-green-600 text-sm">Present</span>
                            </label>
                            <label class="flex items-center">
                                <input type="radio" name="attendance_${student.id}" value="absent" ${currentStatus === 'absent' ? 'checked' : ''} class="mr-1">
                                <span class="text-red-600 text-sm">Absent</span>
                            </label>
                            <label class="flex items-center">
                                <input type="radio" name="attendance_${student.id}" value="late" ${currentStatus === 'late' ? 'checked' : ''} class="mr-1">
                                <span class="text-yellow-600 text-sm">Late</span>
                            </label>
                        </div>
                        <input type="text" placeholder="Remarks" value="${currentRemarks}" id="remarks_${student.id}" class="w-32 p-1 text-sm border border-gray-300 rounded">
                    </div>
                </div>
                `;
    }).join('')}
        </div>
    `;
}

function markAllPresent() {
    currentStudentsList.forEach(student => {
        const presentRadio = document.querySelector(`input[name="attendance_${student.id}"][value="present"]`);
        if (presentRadio) presentRadio.checked = true;
    });
}

function markAllAbsent() {
    currentStudentsList.forEach(student => {
        const absentRadio = document.querySelector(`input[name="attendance_${student.id}"][value="absent"]`);
        if (absentRadio) absentRadio.checked = true;
    });
}

function clearAllMarks() {
    currentStudentsList.forEach(student => {
        const radios = document.querySelectorAll(`input[name="attendance_${student.id}"]`);
        radios.forEach(radio => radio.checked = false);
        document.getElementById(`remarks_${student.id}`).value = '';
    });
}

function saveAttendance() {
    const selectedClass = document.getElementById('attendance-class').value;
    const selectedDate = document.getElementById('attendance-date').value;

    if (!selectedClass || !selectedDate) {
        alert('Please select date and class');
        return;
    }

    let savedCount = 0;

    currentStudentsList.forEach(student => {
        const statusRadio = document.querySelector(`input[name="attendance_${student.id}"]:checked`);
        const remarks = document.getElementById(`remarks_${student.id}`).value;

        if (statusRadio) {
            attendanceManager.markAttendance(
                student.id,
                student.name,
                selectedDate,
                selectedClass,
                statusRadio.value,
                remarks
            );
            savedCount++;
        }
    });

    alert(`Attendance saved for ${savedCount} students!`);
    loadDashboardStats();
}


// Report functions
function generateReport() {
    const reportType = document.getElementById('report-type').value;
    const selectedClass = document.getElementById('report-class').value;
    const fromDate = document.getElementById('report-from-date').value;
    const toDate = document.getElementById('report-to-date').value;

    const container = document.getElementById('report-results');

    if (reportType === 'class' && selectedClass) {
        const summary = attendanceManager.getClassAttendanceSummary(selectedClass, fromDate, toDate);

        displayClassReport(summary, container);
    } else {
        container.innerHTML = '<p class="text-red-500 text-center py-8">Please select appropriate filters for the report</p>';
    }
}

function displayClassReport(summary, container) {
    const students = [...summary.students.entries()];

    if (students.length === 0) {
        container.innerHTML = '<p class="text-gray-500 text-center py-8">No data found for the selected criteria</p>';
        return;
    }

    container.innerHTML = `
                <div class="bg-white rounded-lg p-4">
                    <h3 class="font-semibold text-gray-700 mb-4">Class Attendance Summary</h3>
                    <p class="text-sm text-gray-600 mb-4">Total Days: ${summary.totalDays}</p>
                    <div class="overflow-x-auto">
                        <table class="w-full border-collapse border border-gray-300">
                            <thead class="bg-gray-50">
                                <tr>
                                    <th class="border border-gray-300 p-2 text-left">Student Name</th>
                                    <th class="border border-gray-300 p-2 text-center">Present</th>
                                    <th class="border border-gray-300 p-2 text-center">Absent</th>
                                    <th class="border border-gray-300 p-2 text-center">Late</th>
                                    <th class="border border-gray-300 p-2 text-center">Attendance %</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${students.map(([studentId, student]) => {

        return `
                                    <tr>
                                        <td class="border border-gray-300 p-2">${student.name}</td>
                                        <td class="border border-gray-300 p-2 text-center text-green-600">${student.present || 0}</td>
                                        <td class="border border-gray-300 p-2 text-center text-red-600">${student.absent || 0}</td>
                                        <td class="border border-gray-300 p-2 text-center text-yellow-600">${student.late || 0}</td>
                                        <td class="border border-gray-300 p-2 text-center font-semibold">${student.attendancePercentage}%</td>
                                    </tr>
                                    `;
    }).join('')}
                            </tbody>
                        </table>
                    </div>
                </div>
            `;
}


// logic for individual student attendance search
// Live search functionality
function setupStudentLiveSearch() {
    const searchInput = document.getElementById('student-search');
    const resultsContainer = document.getElementById('search-results');
    let selectedStudentId = null;
    let selectedStudentName = null;

    // Get all students from your student manager
    function getAllStudents() {
        // Assuming you have student_manager available
        return student_manager.getAllStudents() || [];
    }

    // Filter students based on search query
    function filterStudents(query) {
        const allStudents = getAllStudents();
        if (!query || query.length < 1) return [];

        return allStudents.filter(student =>
            student.name.toLowerCase().includes(query.toLowerCase()) ||
            student.id.toLowerCase().includes(query.toLowerCase())
        ).slice(0, 10); // Limit to 10 results
    }

    // Render search results
    function renderSearchResults(students) {
        if (students.length === 0) {
            resultsContainer.innerHTML = '<div class="p-3 text-gray-500 text-sm">No students found</div>';
            resultsContainer.classList.remove('hidden');
            return;
        }

        resultsContainer.innerHTML = students.map((student, index) => `
            <div class="search-result-item p-3 hover:bg-blue-50 cursor-pointer border-b border-gray-100 last:border-b-0"
                 data-student-id="${student.id}"
                 data-student-name="${student.name}">
                <div class="flex justify-between items-center">
                    <div>
                        <div class="font-semibold text-gray-800">${student.name}</div>
                        <div class="text-sm text-gray-500">ID: ${student.id} • Grade: ${student.grade || 'N/A'}</div>
                    </div>
                    <div class="text-xs text-blue-600">Click to select</div>
                </div>
            </div>
        `).join('');

        resultsContainer.classList.remove('hidden');
    }

    // Hide search results
    function hideResults() {
        resultsContainer.classList.add('hidden');
    }

    // Handle input events
    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.trim();

        if (query.length === 0) {
            hideResults();
            selectedStudentId = null;
            selectedStudentName = null;
            return;
        }

        const filteredStudents = filterStudents(query);
        renderSearchResults(filteredStudents);
    });

    // Handle result selection
    resultsContainer.addEventListener('click', (e) => {
        const resultItem = e.target.closest('.search-result-item');
        if (resultItem) {
            selectedStudentId = resultItem.dataset.studentId;
            selectedStudentName = resultItem.dataset.studentName;

            // Update input with selected student name
            searchInput.value = selectedStudentName;
            hideResults();

            // Optional: Trigger any additional actions
            searchStudentHistory(selectedStudentId);
            console.log('Selected student:', {id: selectedStudentId, name: selectedStudentName});
        }
    });
    // Return selected student data for use by other functions
    return {
        getSelectedStudent: () => ({
            id: selectedStudentId,
            name: selectedStudentName
        })
    };
}

// Updated search student history function
function searchStudentHistory(selectedStudentId) {
    const selectedStudent = student_manager.getStudentById(selectedStudentId);
    const fromDate = document.getElementById('history-from-date').value;
    const toDate = document.getElementById('history-to-date').value;

    if (!selectedStudent.id) {
        alert('Please select a student from the search results');
        return;
    }

    // Get student attendance history
    const attendanceHistory = attendanceManager.getStudentAttendance(
        selectedStudent.id,
        fromDate,
        toDate
    );

    displayStudentHistory(selectedStudent, attendanceHistory);
}

// Display student history results
function displayStudentHistory(student, history) {
    const container = document.getElementById('student-history-results');

    if (history.length === 0) {
        container.innerHTML = `
            <div class="bg-white rounded-lg p-6">
                <h3 class="font-semibold text-gray-700 mb-2">${student.name} (${student.id})</h3>
                <p class="text-gray-500">No attendance records found for the selected date range</p>
            </div>
        `;
        return;
    }

    // Calculate summary
    const summary = {
        totalDays: history.length,
        present: history.filter(h => h.status === 'present').length,
        absent: history.filter(h => h.status === 'absent').length,
        late: history.filter(h => h.status === 'late').length
    };

    summary.attendanceRate = ((summary.present / summary.totalDays) * 100).toFixed(1);

    container.innerHTML = `
        <div class="bg-white rounded-lg p-6">
            <h3 class="font-semibold text-gray-700 mb-4">${student.name} (${student.id})</h3>

            <!-- Summary Cards -->
            <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <div class="bg-blue-50 p-3 rounded border-l-4 border-blue-500">
                    <div class="text-sm font-medium text-blue-700">Total Days</div>
                    <div class="text-lg font-bold text-blue-800">${summary.totalDays}</div>
                </div>
                <div class="bg-green-50 p-3 rounded border-l-4 border-green-500">
                    <div class="text-sm font-medium text-green-700">Present</div>
                    <div class="text-lg font-bold text-green-800">${summary.present}</div>
                </div>
                <div class="bg-red-50 p-3 rounded border-l-4 border-red-500">
                    <div class="text-sm font-medium text-red-700">Absent</div>
                    <div class="text-lg font-bold text-red-800">${summary.absent}</div>
                </div>
                <div class="bg-purple-50 p-3 rounded border-l-4 border-purple-500">
                    <div class="text-sm font-medium text-purple-700">Attendance Rate</div>
                    <div class="text-lg font-bold text-purple-800">${summary.attendanceRate}%</div>
                </div>
            </div>

            <!-- Detailed History -->
            <div class="overflow-x-auto">
                <table class="w-full border-collapse border border-gray-300">
                    <thead class="bg-gray-50">
                        <tr>
                            <th class="border border-gray-300 p-2 text-left">Date</th>
                            <th class="border border-gray-300 p-2 text-left">Class</th>
                            <th class="border border-gray-300 p-2 text-center">Status</th>
                            <th class="border border-gray-300 p-2 text-left">Remarks</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${history.map(record => `
                            <tr>
                                <td class="border border-gray-300 p-2">${record.date}</td>
                                <td class="border border-gray-300 p-2">${record.className}</td>
                                <td class="border border-gray-300 p-2 text-center">
                                    <span class="px-2 py-1 rounded text-xs font-medium
                                        ${record.status === 'present' ? 'bg-green-100 text-green-800' :
                                          record.status === 'absent' ? 'bg-red-100 text-red-800' :
                                          'bg-yellow-100 text-yellow-800'}">
                                        ${record.status.charAt(0).toUpperCase() + record.status.slice(1)}
                                    </span>
                                </td>
                                <td class="border border-gray-300 p-2">${record.remarks || '-'}</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        </div>
    `;
}

// Initialize live search when page loads
document.addEventListener('DOMContentLoaded', function() {
    // Your existing initialization code...

    // Setup live search
    setupStudentLiveSearch();
});


function logout() {
    if (confirm('Are you sure you want to logout?')) {
        window.location.href = 'login.html';
    }
}