class MarkManager {
    constructor() {
        this.students = []; // Array of Student
    }
    addStudent(student) {
        this.students.push(student);
    }
    getStudentsByGrade(grade) {
        if (!grade) return this.students;
        return this.students.filter(s => s.grade === grade);
    }
    getMarksForGradeExam(grade, exam) {
        return this.getStudentsByGrade(grade).map(s => ({
            id: s.id,
            name: s.name,
            marks: s.getMarksByExam(exam)
        }));
    }
    addMarks(studentId, exam, subject, marks) {
        const student = this.students.find(s => s.id === studentId);
        if (student) student.addMarks(exam, subject, marks);
    }
}

const markManager = new MarkManager();
markManager.students = student_manager.getAllStudents();

function defaultStudentmarks() {
    const students = student_manager.getAllStudents();
    const exams = ["unittest1", "quarterly", "unit2", "halfyearly", "unit3", "annual"];
    students.forEach(student => {
        exams.forEach(exam => {
            student.addMarks(exam, "maths", Math.floor(Math.random() * 100));
            student.addMarks(exam, "science", Math.floor(Math.random() * 100));
            student.addMarks(exam, "social", Math.floor(Math.random() * 100));
            student.addMarks(exam, "english", Math.floor(Math.random() * 100));
            student.addMarks(exam, "hindi", Math.floor(Math.random() * 100));
            student.addMarks(exam, "sanskrit", Math.floor(Math.random() * 100));
        });
    });
    refreshMarksTable();
}
// defaultStudentmarks();
function refreshMarksTable() {
    const selectedGrade = document.getElementById("marksgrade_filter").value;
    const selectedExam = document.getElementById("selectexam").value;
    const table = document.getElementById("studentmarks_list");
    table.innerHTML = "";

    const students = markManager.getStudentsByGrade(selectedGrade);

    if (students.length === 0) {
        table.innerHTML = `
            <tr>
                <td colspan="10" class="px-4 py-8 text-center text-gray-500">
                    <div class="flex flex-col items-center">
                        <svg class="w-12 h-12 text-gray-300 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                        </svg>
                        <p class="text-lg font-medium">No students found</p>
                        <p class="text-sm">Try selecting a different grade or add some students</p>
                    </div>
                </td>
            </tr>
        `;
        return;
    }

    students.forEach((student, index) => {
        let tr = document.createElement("tr");
        tr.className = "hover:bg-gray-50 transition-colors duration-200";
        tr.innerHTML = `
            <td class="px-4 py-3 whitespace-nowrap text-sm font-medium text-gray-900">${index + 1}</td>
            <td class="px-4 py-3 whitespace-nowrap">
                <div class="flex items-center">
                    <div class="flex-shrink-0 h-8 w-8">
                        <div class="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center">
                            <span class="text-sm font-medium text-blue-600">${student.name.charAt(0).toUpperCase()}</span>
                        </div>
                    </div>
                    <div class="ml-3">
                        <div class="text-sm font-medium text-gray-900">${student.name}</div>
                        <div class="text-sm text-gray-500">ID: ${student.id}</div>
                    </div>
                </div>
            </td>
            <td class="px-4 py-3 whitespace-nowrap text-center">
                <span class="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800">
                    Grade ${student.grade}
                </span>
            </td>
            <td class="px-4 py-3 whitespace-nowrap text-center">
                <input type="number"
                       class="marks-input w-16 px-2 py-1 text-sm border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-center transition-all duration-200 hover:border-blue-400"
                       data-subject="maths"
                       data-student-id="${student.id}"
                       data-index="${index}"
                       placeholder="0"
                       min="0"
                       max="100"
                       value="${student.getMarksByExamAndSubject ? (student.getMarksByExamAndSubject(selectedExam, "maths") || "") : ""}">
            </td>
            <td class="px-4 py-3 whitespace-nowrap text-center">
                <input type="number"
                       class="marks-input w-16 px-2 py-1 text-sm border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-center transition-all duration-200 hover:border-blue-400"
                       data-subject="science"
                       data-student-id="${student.id}"
                       data-index="${index}"
                       placeholder="0"
                       min="0"
                       max="100"
                       value="${student.getMarksByExamAndSubject ? (student.getMarksByExamAndSubject(selectedExam, "science") || "") : ""}">
            </td>
            <td class="px-4 py-3 whitespace-nowrap text-center">
                <input type="number"
                       class="marks-input w-16 px-2 py-1 text-sm border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-center transition-all duration-200 hover:border-blue-400"
                       data-subject="social"
                       data-student-id="${student.id}"
                       data-index="${index}"
                       placeholder="0"
                       min="0"
                       max="100"
                       value="${student.getMarksByExamAndSubject ? (student.getMarksByExamAndSubject(selectedExam, "social") || "") : ""}">
            </td>
            <td class="px-4 py-3 whitespace-nowrap text-center">
                <input type="number"
                       class="marks-input w-16 px-2 py-1 text-sm border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-center transition-all duration-200 hover:border-blue-400"
                       data-subject="english"
                       data-student-id="${student.id}"
                       data-index="${index}"
                       placeholder="0"
                       min="0"
                       max="100"
                       value="${student.getMarksByExamAndSubject ? (student.getMarksByExamAndSubject(selectedExam, "english") || "") : ""}">
            </td>
            <td class="px-4 py-3 whitespace-nowrap text-center">
                <input type="number"
                       class="marks-input w-16 px-2 py-1 text-sm border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-center transition-all duration-200 hover:border-blue-400"
                       data-subject="hindi"
                       data-student-id="${student.id}"
                       data-index="${index}"
                       placeholder="0"
                       min="0"
                       max="100"
                       value="${student.getMarksByExamAndSubject? (student.getMarksByExamAndSubject(selectedExam, "hindi") || "") : ""}">
            </td>
            <td class="px-4 py-3 whitespace-nowrap text-center">
                <input type="number"
                       class="marks-input w-16 px-2 py-1 text-sm border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-center transition-all duration-200 hover:border-blue-400"
                       data-subject="sanskrit"
                       data-student-id="${student.id}"
                       data-index="${index}"
                       placeholder="0"
                       min="0"
                       max="100"
                       value="${student.getMarksByExamAndSubject ? (student.getMarksByExamAndSubject(selectedExam, "sanskrit") || "") : ""}">
            </td>
            <td class="px-4 py-3 whitespace-nowrap text-center">
                <button onclick="saveStudentMarks('${student.id}')"
                        class="inline-flex items-center px-3 py-1 border border-transparent text-xs font-medium rounded-md text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-colors duration-200">
                    Save
                </button>
            </td>
        `;
        table.appendChild(tr);
    });

    // Add auto-save functionality
    addAutoSaveListeners();
}
// Auto-save when input changes
function addAutoSaveListeners() {
    const markInputs = document.querySelectorAll('.marks-input');
    markInputs.forEach(input => {
        input.addEventListener('blur', function() {
            const studentId = this.dataset.studentId;
            const subject = this.dataset.subject;
            const marks = this.value;
            const selectedExam = document.getElementById("selectexam").value;

            if (marks !== '' && !isNaN(marks) && marks >= 0 && marks <= 100) {
                markManager.addMarks(studentId, selectedExam, subject, parseInt(marks));
                showSuccessToast(`${subject} marks saved for student`);
                this.classList.add('border-green-400', 'bg-green-50');
                setTimeout(() => {
                    this.classList.remove('border-green-400', 'bg-green-50');
                }, 1000);
            } else if (marks !== '') {
                this.classList.add('border-red-400', 'bg-red-50');
                showErrorToast('Please enter valid marks (0-100)');
                setTimeout(() => {
                    this.classList.remove('border-red-400', 'bg-red-50');
                }, 2000);
            }
        });

        // Input validation on keyup
        input.addEventListener('input', function() {
            const value = this.value;
            if (value > 100) this.value = 100;
            if (value < 0) this.value = 0;
        });
    });
}

// Save individual student marks
function saveStudentMarks(studentId) {
    const selectedExam = document.getElementById("selectexam").value;
    const inputs = document.querySelectorAll(`input[data-student-id="${studentId}"]`);
    let savedCount = 0;

    inputs.forEach(input => {
        const subject = input.dataset.subject;
        const marks = input.value;

        if (marks !== '' && !isNaN(marks) && marks >= 0 && marks <= 100) {
            markManager.addMarks(studentId, selectedExam, subject, parseInt(marks));
            savedCount++;
        }
    });
    student_manager.save_students_to_json();
    showSuccessToast(`Saved ${savedCount} subjects for student`);
}

// Toast notifications
function showSuccessToast(message) {
    showToast(message, 'success');
}

function showErrorToast(message) {
    showToast(message, 'error');
}

function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = `fixed top-4 right-4 px-4 py-2 rounded-md text-white z-50 transition-all duration-300 ${
        type === 'success' ? 'bg-green-600' : 'bg-red-600'
    }`;
    toast.textContent = message;

    document.body.appendChild(toast);

    setTimeout(() => {
        toast.classList.add('opacity-0', 'translate-x-full');
        setTimeout(() => {
            document.body.removeChild(toast);
        }, 300);
    }, 2000);
}

// save marks functionality
// Save all marks for all students currently displayed in the table
function saveAllMarks() {
    student_manager.save_students_to_json();
    const selectedExam = document.getElementById("selectexam").value;
    const markInputs = document.querySelectorAll('.marks-input');

    if (!selectedExam) {
        showErrorToast('Please select an examination first');
        return;
    }

    let totalSaved = 0;
    let invalidInputs = 0;
    const studentsUpdated = new Set();

    // Show loading state
    const saveButton = document.querySelector('button[onclick="saveAllMarks()"]');
    const originalText = saveButton.textContent;
    saveButton.textContent = 'Saving...';
    saveButton.disabled = true;
    saveButton.classList.add('opacity-75', 'cursor-not-allowed');

    // Process all mark inputs
    markInputs.forEach(input => {
        const studentId = input.dataset.studentId;
        const subject = input.dataset.subject;
        const marks = input.value.trim();

        if (marks !== '' && !isNaN(marks) && marks >= 0 && marks <= 100) {
            // Valid marks - save them
            markManager.addMarks(studentId, selectedExam, subject, parseInt(marks));
            totalSaved++;
            studentsUpdated.add(studentId);

            // Visual feedback - green border briefly
            input.classList.add('border-green-400', 'bg-green-50');
            setTimeout(() => {
                input.classList.remove('border-green-400', 'bg-green-50');
            }, 1000);

        } else if (marks !== '') {
            // Invalid marks - highlight error
            invalidInputs++;
            input.classList.add('border-red-400', 'bg-red-50');
            setTimeout(() => {
                input.classList.remove('border-red-400', 'bg-red-50');
            }, 2000);
        }
    });

    // Restore button state
    setTimeout(() => {
        saveButton.textContent = originalText;
        saveButton.disabled = false;
        saveButton.classList.remove('opacity-75', 'cursor-not-allowed');
    }, 1000);

    // Show results
    if (totalSaved > 0) {
        showSuccessToast(`✅ Saved ${totalSaved} marks for ${studentsUpdated.size} students`);
    }

    if (invalidInputs > 0) {
        showErrorToast(`⚠️ ${invalidInputs} invalid entries found (must be 0-100)`);
    }

    if (totalSaved === 0 && invalidInputs === 0) {
        showErrorToast('No marks to save - please enter some marks first');
    }

    // Optional: Save to localStorage or send to server
    saveMarksToStorage();
}

// Save marks data to localStorage for persistence
function saveMarksToStorage() {
    try {
        const marksData = {
            timestamp: new Date().toISOString(),
            students: markManager.students.map(student => ({
                id: student.id,
                name: student.name,
                grade: student.grade,
                marks: student.examMarks
            }))
        };

        localStorage.setItem('student_marks_data', JSON.stringify(marksData));
        console.log('Marks data saved to localStorage');
    } catch (error) {
        console.error('Failed to save marks to storage:', error);
        showErrorToast('Failed to save data locally');
    }
}

// Load marks data from localStorage
function loadMarksFromStorage() {
    try {
        const stored = localStorage.getItem('student_marks_data');
        if (stored) {
            const marksData = JSON.parse(stored);

            // Restore student marks
            marksData.students.forEach(studentData => {
                const student = markManager.students.find(s => s.id === studentData.id);
                if (student) {
                    student.marks = studentData.marks;
                }
            });

            console.log('Marks data loaded from localStorage');
            refreshMarksTable(); // Refresh the display
        }
    } catch (error) {
        console.error('Failed to load marks from storage:', error);
    }
}

// Bulk actions for convenience
function clearAllMarks() {
    if (!confirm('Are you sure you want to clear all marks for the selected exam? This action cannot be undone.')) {
        return;
    }

    const selectedExam = document.getElementById("selectexam").value;
    const selectedGrade = document.getElementById("marksgrade_filter").value;

    const students = markManager.getStudentsByGrade(selectedGrade);
    let clearedCount = 0;

    students.forEach(student => {
        if (student.examMarks[selectedExam]) {
            delete student.examMarks[selectedExam];
            clearedCount++;
        }
    });

    if (clearedCount > 0) {
        refreshMarksTable();
        saveMarksToStorage();
        showSuccessToast(`Cleared marks for ${clearedCount} students`);
    } else {
        showErrorToast('No marks to clear for the selected criteria');
    }
}

// Export marks to CSV
function exportMarksToCSV() {
    const selectedExam = document.getElementById("selectexam").value;
    const selectedGrade = document.getElementById("marksgrade_filter").value;

    if (!selectedExam) {
        showErrorToast('Please select an examination first');
        return;
    }

    const students = markManager.getStudentsByGrade(selectedGrade);
    const subjects = ['maths', 'science', 'social', 'english', 'hindi', 'sanskrit'];

    // Generate CSV content
    let csvContent = "data:text/csv;charset=utf-8,";
    csvContent += `Marks Report - ${selectedExam}\n`;
    csvContent += `Grade: ${selectedGrade || 'All Grades'}\n`;
    csvContent += `Generated: ${new Date().toLocaleString()}\n\n`;

    // Headers
    csvContent += "Student ID,Student Name,Grade," + subjects.join(',') + ",Total,Average\n";

    // Data rows
    students.forEach(student => {
        const marks = student.getMarksByExam(selectedExam);
        const subjectMarks = subjects.map(subject => marks[subject] || '');
        const validMarks = subjectMarks.filter(mark => mark !== '' && !isNaN(mark)).map(Number);
        const total = validMarks.reduce((sum, mark) => sum + mark, 0);
        const average = validMarks.length > 0 ? (total / validMarks.length).toFixed(2) : '';

        const row = [
            student.id,
            `"${student.name}"`,
            student.grade,
            ...subjectMarks,
            total || '',
            average
        ];
        csvContent += row.join(',') + '\n';
    });

    // Download file
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `marks_${selectedExam}_${selectedGrade || 'all_grades'}_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.display = 'none';

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    showSuccessToast('Marks exported successfully!');
}
// Initialize when page loads
document.addEventListener('DOMContentLoaded', function() {
    // Load any existing marks data
    loadMarksFromStorage();

    // Set up event listeners for grade and exam filters
    document.getElementById("marksgrade_filter").addEventListener('change', refreshMarksTable);
    document.getElementById("selectexam").addEventListener('change', refreshMarksTable);

    // Initial table load
    refreshMarksTable();
});



// document.addEventListener("DOMContentLoaded", () => {
//     const table = document.getElementById("studentmarks_list");

//     table.addEventListener("change", function (e) {
//         if (e.target.classList.contains("marks-input")) {
//             console.log("Input changed:", e);
//             const subject = e.target.dataset.subject;
//             const index = parseInt(e.target.dataset.index);
//             const value = e.target.value.trim();
//             const student = student_manager.getAllStudents()[index];
//             const selectedExam = document.getElementById("selectexam").value;

//             if (student && student.addMarks) {
//                 student.addMarks(selectedExam, subject, value);
//                 student_manager.save_students_to_json();
//                 console.log("Saved:", student.name, selectedExam, subject, value);
//             }
//         }
//     });
// });