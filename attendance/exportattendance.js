// Export attendance report for a class within a date range
function exportClassAttendanceReport(className, startDate, endDate, format = 'csv') {
    try {
        // Get attendance summary for the class
        const summary = attendanceManager.getClassAttendanceSummary(className, startDate, endDate);

        if (!summary || summary.studentsArray.length === 0) {
            alert('No attendance data found for the selected criteria');
            return false;
        }

        // Prepare data based on format
        switch (format.toLowerCase()) {
            case 'csv':
                return exportToCSV(summary, className, startDate, endDate);
            case 'json':
                return exportToJSON(summary, className, startDate, endDate);
            case 'excel':
                return exportToExcel(summary, className, startDate, endDate);
            default:
                throw new Error('Unsupported export format');
        }
    } catch (error) {
        console.error('Export failed:', error);
        alert('Export failed: ' + error.message);
        return false;
    }
}

// Export to CSV format
function exportToCSV(summary, className, startDate, endDate) {
    // Generate filename
    const filename = `Attendance_${className.replace(/\s+/g, '_')}_${startDate}_to_${endDate}.csv`;

    // CSV headers
    const headers = [
        'Student ID',
        'Student Name',
        'Total Days',
        'Present',
        'Absent',
        'Late',
        'Attendance Percentage'
    ];

    // Convert data to CSV format
    let csvContent = "data:text/csv;charset=utf-8,";

    // Add metadata
    csvContent += `Class: ${className}\n`;
    csvContent += `Period: ${startDate} to ${endDate}\n`;
    csvContent += `Total School Days: ${summary.totalDays}\n`;
    csvContent += `Generated: ${new Date().toLocaleString()}\n\n`;

    // Add headers
    csvContent += headers.join(',') + '\n';

    // Add student data
    summary.studentsArray.forEach(student => {
        const row = [
            student.studentId,
            `"${student.name}"`, // Quoted to handle commas in names
            student.totalDays,
            student.present || 0,
            student.absent || 0,
            student.late || 0,
            student.attendancePercentage + '%'
        ];
        csvContent += row.join(',') + '\n';
    });

    // Add summary statistics
    csvContent += '\n\nSummary Statistics:\n';
    const totalStudents = summary.studentsArray.length;
    const avgAttendance = (summary.studentsArray.reduce((sum, s) => sum + parseFloat(s.attendancePercentage), 0) / totalStudents).toFixed(2);

    csvContent += `Total Students: ${totalStudents}\n`;
    csvContent += `Average Attendance: ${avgAttendance}%\n`;

    // Download the file
    downloadFile(csvContent, filename);
    return true;
}

// Export to JSON format
function exportToJSON(summary, className, startDate, endDate) {
    const filename = `Attendance_${className.replace(/\s+/g, '_')}_${startDate}_to_${endDate}.json`;

    const reportData = {
        metadata: {
            className: className,
            startDate: startDate,
            endDate: endDate,
            totalDays: summary.totalDays,
            exportDate: new Date().toISOString(),
            exportedBy: 'School Management System'
        },
        statistics: {
            totalStudents: summary.studentsArray.length,
            averageAttendance: (summary.studentsArray.reduce((sum, s) => sum + parseFloat(s.attendancePercentage), 0) / summary.studentsArray.length).toFixed(2)
        },
        students: summary.studentsArray.map(student => ({
            studentId: student.studentId,
            studentName: student.name,
            attendance: {
                totalDays: student.totalDays,
                present: student.present || 0,
                absent: student.absent || 0,
                late: student.late || 0,
                attendancePercentage: parseFloat(student.attendancePercentage)
            }
        }))
    };

    const jsonContent = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(reportData, null, 2));
    downloadFile(jsonContent, filename);
    return true;
}

// Export to Excel-compatible CSV (enhanced formatting)
function exportToExcel(summary, className, startDate, endDate) {
    const filename = `Attendance_${className.replace(/\s+/g, '_')}_${startDate}_to_${endDate}.csv`;

    let csvContent = "data:text/csv;charset=utf-8,";

    // Title and metadata
    csvContent += `"ATTENDANCE REPORT"\n`;
    csvContent += `"Class: ${className}"\n`;
    csvContent += `"Period: ${startDate} to ${endDate}"\n`;
    csvContent += `"Total School Days: ${summary.totalDays}"\n`;
    csvContent += `"Generated: ${new Date().toLocaleString()}"\n\n`;

    // Headers with enhanced formatting
    const headers = [
        'Student ID',
        'Student Name',
        'Total Days',
        'Present',
        'Absent',
        'Late',
        'Attendance %',
        'Status'
    ];
    csvContent += headers.join(',') + '\n';

    // Student data with status
    summary.studentsArray.forEach(student => {
        const attendanceRate = parseFloat(student.attendancePercentage);
        let status = 'Excellent';
        if (attendanceRate < 95) status = 'Good';
        if (attendanceRate < 85) status = 'Average';
        if (attendanceRate < 75) status = 'Poor';
        if (attendanceRate < 65) status = 'Critical';

        const row = [
            student.studentId,
            `"${student.name}"`,
            student.totalDays,
            student.present || 0,
            student.absent || 0,
            student.late || 0,
            student.attendancePercentage,
            status
        ];
        csvContent += row.join(',') + '\n';
    });

    // Summary section
    csvContent += '\n"SUMMARY STATISTICS"\n';
    const totalStudents = summary.studentsArray.length;
    const avgAttendance = (summary.studentsArray.reduce((sum, s) => sum + parseFloat(s.attendancePercentage), 0) / totalStudents).toFixed(2);
    const excellentCount = summary.studentsArray.filter(s => parseFloat(s.attendancePercentage) >= 95).length;
    const poorCount = summary.studentsArray.filter(s => parseFloat(s.attendancePercentage) < 75).length;

    csvContent += `"Total Students",${totalStudents}\n`;
    csvContent += `"Average Attendance","${avgAttendance}%"\n`;
    csvContent += `"Students with 95%+ Attendance",${excellentCount}\n`;
    csvContent += `"Students with <75% Attendance",${poorCount}\n`;

    downloadFile(csvContent, filename);
    return true;
}

// Download file utility function
function downloadFile(content, filename) {
    const encodedUri = encodeURI(content);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', filename);
    link.style.display = 'none';

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

// Enhanced export function with detailed daily breakdown
function exportDetailedAttendanceReport(className, startDate, endDate) {
    try {
        // Get all attendance records for the date range
        const detailedData = [];
        const dates = attendanceManager.getAllDates().filter(date =>
            date >= startDate && date <= endDate
        );

        // Collect all students in the class
        const allStudents = new Set();
        dates.forEach(date => {
            const classRecord = attendanceManager.getAttendanceByDateAndClass(date, className);
            if (classRecord) {
                for (const [studentId, student] of classRecord.students) {
                    allStudents.add(JSON.stringify({id: studentId, name: student.studentName}));
                }
            }
        });

        const studentsArray = Array.from(allStudents).map(s => JSON.parse(s));

        // Generate filename
        const filename = `Detailed_Attendance_${className.replace(/\s+/g, '_')}_${startDate}_to_${endDate}.csv`;

        let csvContent = "data:text/csv;charset=utf-8,";

        // Headers
        csvContent += `"DETAILED ATTENDANCE REPORT"\n`;
        csvContent += `"Class: ${className}"\n`;
        csvContent += `"Period: ${startDate} to ${endDate}"\n\n`;

        // Create dynamic headers with dates
        const headers = ['Student ID', 'Student Name', ...dates, 'Total Present', 'Total Absent', 'Total Late', 'Attendance %'];
        csvContent += headers.join(',') + '\n';

        // Generate data for each student
        studentsArray.forEach(student => {
            const row = [student.id, `"${student.name}"`];
            let present = 0, absent = 0, late = 0;

            // For each date, check attendance status
            dates.forEach(date => {
                const classRecord = attendanceManager.getAttendanceByDateAndClass(date, className);
                if (classRecord && classRecord.students.has(student.id)) {
                    const studentRecord = classRecord.students.get(student.id);
                    const status = studentRecord.status.charAt(0).toUpperCase(); // P, A, L
                    row.push(status);

                    if (studentRecord.status === 'present') present++;
                    else if (studentRecord.status === 'absent') absent++;
                    else if (studentRecord.status === 'late') late++;
                } else {
                    row.push('-'); // Not marked
                }
            });

            // Add totals
            const total = present + absent + late;
            const percentage = total > 0 ? ((present / total) * 100).toFixed(2) : '0.00';

            row.push(present, absent, late, percentage + '%');
            csvContent += row.join(',') + '\n';
        });

        downloadFile(csvContent, filename);
        return true;

    } catch (error) {
        console.error('Detailed export failed:', error);
        alert('Export failed: ' + error.message);
        return false;
    }
}
// Export current report based on selected filters
function exportCurrentReport(format) {
    const selectedClass = document.getElementById('report-class').value;
    const fromDate = document.getElementById('report-from-date').value;
    const toDate = document.getElementById('report-to-date').value;

    if (!selectedClass || !fromDate || !toDate) {
        alert('Please select class and date range first');
        return;
    }

    exportClassAttendanceReport(selectedClass, fromDate, toDate, format);
    hideExportMenu();
}

// Export detailed daily breakdown
function exportDetailedReport() {
    const selectedClass = document.getElementById('report-class').value;
    const fromDate = document.getElementById('report-from-date').value;
    const toDate = document.getElementById('report-to-date').value;

    if (!selectedClass || !fromDate || !toDate) {
        alert('Please select class and date range first');
        return;
    }

    exportDetailedAttendanceReport(selectedClass, fromDate, toDate);
    hideExportMenu();
}

// Toggle export menu
document.getElementById('export-btn').addEventListener('click', function() {
    const menu = document.getElementById('export-menu');
    menu.classList.toggle('hidden');
});

// Hide export menu when clicking outside
document.addEventListener('click', function(e) {
    if (!document.getElementById('export-btn').contains(e.target)) {
        hideExportMenu();
    }
});

function hideExportMenu() {
    document.getElementById('export-menu').classList.add('hidden');
}