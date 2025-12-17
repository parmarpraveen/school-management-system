class Attendance {
    constructor() {
        // Map structure: date -> Map(className -> classRecord)
        this.attendanceRecords = new Map(); // Map<string, Map<string, ClassRecord>>
        this.storageKey = 'attendance_records';
        this.loadFromStorage();
    }

    // Create or get attendance record for a specific date
    getOrCreateDateRecord(date) {
        if (!this.attendanceRecords.has(date)) {
            this.attendanceRecords.set(date, new Map()); // Map for classes
        }
        return this.attendanceRecords.get(date);
    }

    // Create or get class record within a date
    getOrCreateClassRecord(date, className) {
        const dateRecord = this.getOrCreateDateRecord(date);

        if (!dateRecord.has(className)) {
            dateRecord.set(className, {
                className: className,
                students: new Map(), // Map<studentId, studentRecord>
                createdAt: new Date().toISOString(),
                modifiedAt: new Date().toISOString()
            });
        }

        const classRecord = dateRecord.get(className);
        classRecord.modifiedAt = new Date().toISOString();
        return classRecord;
    }

    // Mark attendance for a student
    markAttendance(studentId, studentName, date, className, status = 'present', remarks = '') {
        const classRecord = this.getOrCreateClassRecord(date, className);

        const studentRecord = {
            studentId: studentId,
            studentName: studentName,
            status: status,
            remarks: remarks,
            markedAt: new Date().toISOString()
        };

        // Set or update student record
        classRecord.students.set(studentId, studentRecord);
        classRecord.modifiedAt = new Date().toISOString();

        this.saveToStorage();
        return classRecord;
    }

    // Mark bulk attendance (for entire class)
    markBulkAttendance(studentsList, date, className) {
        const classRecord = this.getOrCreateClassRecord(date, className);

        studentsList.forEach(student => {
            const studentRecord = {
                studentId: student.id,
                studentName: student.name,
                status: student.status || 'present',
                remarks: student.remarks || '',
                markedAt: new Date().toISOString()
            };

            classRecord.students.set(student.id, studentRecord);
        });

        classRecord.modifiedAt = new Date().toISOString();
        this.saveToStorage();
        return classRecord;
    }

    // Get attendance for specific date and class
    getAttendanceByDateAndClass(date, className) {
        if (className === "all") {
            return this.getAttendanceByDate(date);
        }
        const dateRecord = this.attendanceRecords.get(date);
        if (!dateRecord) return null;
        return dateRecord.get(className) || null;
    }

    // Get all attendance for a specific date (all classes)
    getAttendanceByDate(date) {
        return this.attendanceRecords.get(date) || null;
    }

    // Get all classes for a specific date
    getClassesForDate(date) {
        const dateRecord = this.attendanceRecords.get(date);
        if (!dateRecord) return [];
        return Array.from(dateRecord.keys());
    }

    // Get all students in a class for a specific date
    getStudentsInClass(date, className) {
        const classRecord = this.getAttendanceByDateAndClass(date, className);
        if (!classRecord) return [];
        return Array.from(classRecord.students.values());
    }

    // Get attendance for specific student across date range
    getStudentAttendance(studentId, startDate = null, endDate = null) {
        const studentAttendance = [];

        for (const [date, dateRecord] of this.attendanceRecords) {
            // Filter by date range if provided
            if (startDate && date < startDate) continue;
            if (endDate && date > endDate) continue;

            // Check all classes for this date
            for (const [className, classRecord] of dateRecord) {
                if (classRecord.students.has(studentId)) {
                    const student = classRecord.students.get(studentId);
                    studentAttendance.push({
                        date: date,
                        className: className,
                        status: student.status,
                        remarks: student.remarks,
                        markedAt: student.markedAt
                    });
                }
            }
        }

        // Sort by date
        studentAttendance.sort((a, b) => a.date.localeCompare(b.date));
        return studentAttendance;
    }

    // Get attendance summary for a class across date range
    getClassAttendanceSummary(className, startDate = null, endDate = null) {
        const summary = {
            className: className,
            dateRange: { start: startDate, end: endDate },
            totalDays: 0,
            students: new Map()
        };

        // Ensure attendanceRecords is a Map
        if (!(this.attendanceRecords instanceof Map)) {
            console.error('attendanceRecords is not a Map - storage loading failed');
            return {
                ...summary,
                studentsArray: [],
                error: 'Data structure error'
            };
        }

        for (const [date, dateRecord] of this.attendanceRecords) {
            // Filter by date range if provided
            if (startDate && date < startDate) continue;
            if (endDate && date > endDate) continue;

            // Ensure dateRecord is a Map
            if (!(dateRecord instanceof Map)) {
                console.error(`Date record for ${date} is not a Map`);
                continue;
            }

            const classRecord = dateRecord.get(className);
            if (!classRecord) continue;

            summary.totalDays++;

            // Ensure classRecord.students is a Map
            if (!(classRecord.students instanceof Map)) {
                console.error(`Students record for ${className} on ${date} is not a Map`);
                continue;
            }

            for (const [studentId, student] of classRecord.students) {
                if (!summary.students.has(studentId)) {
                    summary.students.set(studentId, {
                        name: student.studentName,
                        present: 0,
                        absent: 0,
                        late: 0,
                        totalDays: 0
                    });
                }

                const studentSummary = summary.students.get(studentId);
                studentSummary.totalDays++;

                // Safely increment status count
                const status = student.status || 'unknown';
                if (studentSummary[status] !== undefined) {
                    studentSummary[status]++;
                } else {
                    // Handle unexpected status values
                    if (!studentSummary.other) studentSummary.other = 0;
                    studentSummary.other++;
                }
            }
        }

        // Calculate percentages
        for (const [studentId, student] of summary.students) {
            if (student.totalDays > 0) {
                student.attendancePercentage = ((student.present / student.totalDays) * 100).toFixed(2);
            } else {
                student.attendancePercentage = "0.00";
            }
        }

        // Convert to regular object for easier consumption
        summary.studentsArray = Array.from(summary.students.entries()).map(([id, data]) => ({
            studentId: id,
            ...data
        }));

        return summary;
    }


    // Get monthly report
    getMonthlyReport(year, month, className = null) {
        const monthlyData = new Map();

        for (const [date, dateRecord] of this.attendanceRecords) {
            const recordDate = new Date(date);
            if (recordDate.getFullYear() === year && recordDate.getMonth() === month) {
                if (className) {
                    // Specific class only
                    const classRecord = dateRecord.get(className);
                    if (classRecord) {
                        const singleClassMap = new Map();
                        singleClassMap.set(className, classRecord);
                        monthlyData.set(date, singleClassMap);
                    }
                } else {
                    // All classes
                    monthlyData.set(date, dateRecord);
                }
            }
        }

        return monthlyData;
    }

    // Get daily summary for a specific date
    getDailySummary(date) {
        const dateRecord = this.attendanceRecords.get(date);
        if (!dateRecord) return null;

        const summary = {
            date: date,
            classes: new Map(),
            totalStudents: 0,
            totalPresent: 0,
            totalAbsent: 0,
            totalLate: 0
        };

        for (const [className, classRecord] of dateRecord) {
            const students = Array.from(classRecord.students.values());
            const classStats = {
                totalStudents: students.length,
                present: students.filter(s => s.status === 'present').length,
                absent: students.filter(s => s.status === 'absent').length,
                late: students.filter(s => s.status === 'late').length
            };

            summary.classes.set(className, classStats);
            summary.totalStudents += classStats.totalStudents;
            summary.totalPresent += classStats.present;
            summary.totalAbsent += classStats.absent;
            summary.totalLate += classStats.late;
        }

        summary.attendancePercentage = summary.totalStudents > 0 ?
            ((summary.totalPresent / summary.totalStudents) * 100).toFixed(2) : 0;

        // Convert classes Map to array for easier consumption
        summary.classesArray = Array.from(summary.classes.entries()).map(([className, stats]) => ({
            className,
            ...stats
        }));

        return summary;
    }

    // Check if student is present on a specific date in any class
    isStudentPresentOnDate(studentId, date) {
        const dateRecord = this.attendanceRecords.get(date);
        if (!dateRecord) return false;

        for (const [className, classRecord] of dateRecord) {
            const student = classRecord.students.get(studentId);
            if (student && student.status === 'present') {
                return { present: true, className: className };
            }
        }
        return { present: false };
    }

    // Get student count for a specific class on a date
    getClassStudentCount(date, className) {
        const classRecord = this.getAttendanceByDateAndClass(date, className);
        return classRecord ? classRecord.students.size : 0;
    }

    // Delete student from attendance on specific date and class
    deleteStudentAttendance(studentId, date, className) {
        const classRecord = this.getAttendanceByDateAndClass(date, className);
        if (!classRecord || !classRecord.students.has(studentId)) {
            return false;
        }

        classRecord.students.delete(studentId);
        classRecord.modifiedAt = new Date().toISOString();

        // If no students left in class, remove the class
        if (classRecord.students.size === 0) {
            const dateRecord = this.attendanceRecords.get(date);
            dateRecord.delete(className);

            // If no classes left for this date, remove the date
            if (dateRecord.size === 0) {
                this.attendanceRecords.delete(date);
            }
        }

        this.saveToStorage();
        return true;
    }

    // Delete attendance for specific date and class
    deleteClassAttendance(date, className) {
        const dateRecord = this.attendanceRecords.get(date);
        if (!dateRecord || !dateRecord.has(className)) {
            return false;
        }

        dateRecord.delete(className);

        // If no classes left for this date, remove the entire date record
        if (dateRecord.size === 0) {
            this.attendanceRecords.delete(date);
        }

        this.saveToStorage();
        return true;
    }

    // Delete entire date record
    deleteDateAttendance(date) {
        if (!this.attendanceRecords.has(date)) {
            return false;
        }

        this.attendanceRecords.delete(date);
        this.saveToStorage();
        return true;
    }

    // Get all dates with attendance records
    getAllDates() {
        return Array.from(this.attendanceRecords.keys()).sort();
    }

    // Get total number of attendance records
    getTotalRecordsCount() {
        let total = 0;
        for (const [date, dateRecord] of this.attendanceRecords) {
            for (const [className, classRecord] of dateRecord) {
                total += classRecord.students.size;
            }
        }
        return total;
    }

    // Clear all attendance data
    clearAllData() {
        this.attendanceRecords.clear();
        this.saveToStorage();
    }

    // Get all records (converted to JSON-serializable format)
    getAllRecords() {
        return this.convertMapsToObjects(this.attendanceRecords);
    }

    // Helper method to convert Maps to Objects for JSON serialization
    convertMapsToObjects(map) {
        if (map instanceof Map) {
            const obj = {};
            for (const [key, value] of map) {
                obj[key] = this.convertMapsToObjects(value);
            }
            return obj;
        } else if (typeof map === 'object' && map !== null) {
            const obj = {};
            for (const [key, value] of Object.entries(map)) {
                obj[key] = this.convertMapsToObjects(value);
            }
            return obj;
        }
        return map;
    }

    // Helper method to convert Objects back to Maps
    convertObjectsToMaps(obj) {
        if (typeof obj === 'object' && obj !== null && !Array.isArray(obj)) {
            // Check if this is the root level (has date keys)
            const keys = Object.keys(obj);
            if (keys.length > 0 && keys[0].match(/^\d{4}-\d{2}-\d{2}$/)) {
                // This is the root attendanceRecords - convert to Map<date, Map<className, classRecord>>
                const rootMap = new Map();
                for (const [date, dateRecord] of Object.entries(obj)) {
                    const classMap = new Map();
                    for (const [className, classRecord] of Object.entries(dateRecord)) {
                        // Convert students object to Map
                        const studentsMap = new Map(Object.entries(classRecord.students || {}));
                        classMap.set(className, {
                            ...classRecord,
                            students: studentsMap
                        });
                    }
                    rootMap.set(date, classMap);
                }
                return rootMap;
            }
            // Check if this looks like a class record (has students property)
            else if (obj.students && typeof obj.students === 'object') {
                // This is a class record - convert students to Map
                return {
                    ...obj,
                    students: new Map(Object.entries(obj.students))
                };
            }
            // This might be a date record (contains classes) - convert to Map
            else {
                const map = new Map();
                for (const [key, value] of Object.entries(obj)) {
                    map.set(key, this.convertObjectsToMaps(value));
                }
                return map;
            }
        }
        return obj;
    }


    // Save to localStorage
    saveToStorage() {
        try {
            const dataToStore = this.convertMapsToObjects(this.attendanceRecords);
            localStorage.setItem(this.storageKey, JSON.stringify(dataToStore));
        } catch (error) {
            console.error('Error saving attendance to storage:', error);
        }
    }

    // Load from localStorage
    loadFromStorage() {
        try {
            const stored = localStorage.getItem(this.storageKey);
            if (stored) {
                const parsedData = JSON.parse(stored);

                // Initialize as new Map
                this.attendanceRecords = new Map();

                // Convert each date record
                for (const [date, dateRecord] of Object.entries(parsedData)) {
                    const classesMap = new Map();

                    // Convert each class record
                    for (const [className, classRecord] of Object.entries(dateRecord)) {
                        const studentsMap = new Map();

                        // Convert each student record
                        if (classRecord.students) {
                            for (const [studentId, studentRecord] of Object.entries(classRecord.students)) {
                                studentsMap.set(studentId, studentRecord);
                            }
                        }

                        classesMap.set(className, {
                            ...classRecord,
                            students: studentsMap
                        });
                    }

                    this.attendanceRecords.set(date, classesMap);
                }
            }
        } catch (error) {
            console.error('Error loading attendance from storage:', error);
            this.attendanceRecords = new Map();
        }
    }


    // Export attendance data
    exportToJSON() {
        return JSON.stringify(this.convertMapsToObjects(this.attendanceRecords), null, 2);
    }

    // Import attendance data
    importFromJSON(jsonData) {
        try {
            const data = JSON.parse(jsonData);
            if (typeof data === 'object' && data !== null) {
                this.attendanceRecords = this.convertObjectsToMaps(data);
                this.saveToStorage();
                return true;
            }
        } catch (error) {
            console.error('Error importing attendance data:', error);
        }
        return false;
    }

    // Get today's date in YYYY-MM-DD format
    getTodayDate() {
        const today = new Date();
        return today.toISOString().split('T')[0];
    }
}

// Usage Examples:
/*
const attendanceManager = new Attendance();

// Mark attendance - much cleaner with Maps
attendanceManager.markAttendance('std_001', 'John Doe', '2025-08-17', 'Grade 10', 'present');
attendanceManager.markAttendance('std_002', 'Jane Smith', '2025-08-17', 'Grade 10', 'absent');

// Check if student exists - O(1) lookup
const hasStudent = attendanceManager.getAttendanceByDateAndClass('2025-08-17', 'Grade 10')
    ?.students.has('std_001');

// Iterate over students easily
const classRecord = attendanceManager.getAttendanceByDateAndClass('2025-08-17', 'Grade 10');
if (classRecord) {
    for (const [studentId, student] of classRecord.students) {
        console.log(`${student.studentName}: ${student.status}`);
    }
}

// Get class size instantly
const classSize = attendanceManager.getClassStudentCount('2025-08-17', 'Grade 10');
*/
