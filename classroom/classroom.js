class Classroom {
    constructor( grade, section) {
        this.grade = grade;
        this.section = section;
        this.students = [];
        this.classTeacher = null;
        this.subjectTeachers = {};
        this.schedule = {};
        this.subjects = [];
    }

    // Student management
    addStudent(name) {
        const existingStudent = student_manager.getStudentByName(name);
        if (!this.students.find(s => s.name === existingStudent.name)) {
            this.students.push(existingStudent);
            return true;
        }
        return false;
    }

    removeStudent(studentId) {
        const index = this.students.findIndex(s => s.id === studentId);
        if (index !== -1) {
            this.students.splice(index, 1);
            return true;
        }
        return false;
    }

    // Teacher management
    setClassTeacher(teacher) {
        this.classTeacher = teacher;
    }

    addSubject(subject) {
        if (!this.subjects.includes(subject)) {
            this.subjects.push(subject);
            return true;
        }
        return false;
    }

    addSubjectTeacher(subject, teacher) {
        this.subjectTeachers[subject] = teacher;
    }

    removeSubjectTeacher(subject) {
        if (this.subjectTeachers[subject]) {
            delete this.subjectTeachers[subject];
            return true;
        }
        return false;
    }

    // Schedule management
    setSchedule(day, period, subject) {
        if (!this.schedule[day]) {
            this.schedule[day] = {};
        }
        this.schedule[day][period] = subject;
    }

    getSchedule(day) {
        return this.schedule[day] || {};
    }

    // Getters
    getStudents() {
        return [...this.students];
    }

    getStudentCount() {
        return this.students.length;
    }

    getClassTeacher() {
        return this.classTeacher;
    }

    getSubjectTeacher(subject) {
        return this.subjectTeachers[subject];
    }

    // Class info
    getClassInfo() {
        return {
            grade: this.grade,
            section: this.section,
            studentCount: this.students.length,
            classTeacher: this.classTeacher ? this.classTeacher.name : "Not Assigned",
            subjects: Object.keys(this.subjectTeachers)
        };
    }

    // Storage methods
    toJSON() {
        return {
            grade: this.grade,
            section: this.section,
            students: this.students.map(student => student.id),
            classTeacher: this.classTeacher ? this.classTeacher.id : null,
            subjectTeachers: Object.fromEntries(
                Object.entries(this.subjectTeachers).map(([subject, teacher]) =>
                    [subject, teacher.id]
                )
            ),
            schedule: this.schedule
        };
    }

    static fromJSON(json, studentManager, teacherManager) {
        const classroom = new Classroom( json.grade, json.section);

        // Restore students
        if (studentManager && json.students) {
            json.students.forEach(studentId => {
                const student = studentManager.getStudentByName(studentId);
                if (student) classroom.addStudent(student);
            });
        }

        // Restore class teacher
        if (teacherManager && json.classTeacher) {
            const teacher = teacherManager.getTeacher(json.classTeacher);
            if (teacher) classroom.setClassTeacher(teacher);
        }

        // Restore subject teachers
        Object.entries(json.subjectTeachers).forEach(([subject, teacherId]) => {
            const teacher = teacherManager.getTeacher(teacherId);
            if (teacher) classroom.addSubjectTeacher(subject, teacher);
        });

        // Restore schedule
        classroom.schedule = json.schedule;

        return classroom;
    }
}

let classrooms = [];
let currentClassroom = null;

function createClassroom() {
    // const classId = document.getElementById('classId').value;
    const grade = document.getElementById('grade').value;
    const section = document.getElementById('section').value;

    if (!grade) {
        alert('Please fill in all fields.');
        return;
    }

    currentClassroom = new Classroom( grade, section);
    if (classrooms.find(c => c.grade === grade && c.section === section)) {
        alert('Classroom with this ID already exists!');
        return;
    }
    classrooms.push(currentClassroom);
    alert('Classroom created successfully!');
    document.getElementById('grade').value = '';
    document.getElementById('section').value = '';
}

function addStudent() {
    if (classrooms.length === 0) {
        alert('Please create a classroom first!');
        return;
    }
    const studentName = document.getElementById('studentName').value;
    if (!studentName) {
        alert('Please enter a student name!');
        return;
    }

    // const studentId = document.getElementById('studentId').value;

    const student =studentName;


    if (currentClassroom.addStudent(student)) {
        alert('Student added successfully!');
        updateStudentList();
    } else {
        alert('Student already exists!');
    }
}

function removeStudent() {
    if (!currentClassroom) {
        alert('Please create a classroom first!');
        return;
    }

    const studentId = document.getElementById('studentName').value;
    if (currentClassroom.removeStudent(studentId)) {
        alert('Student removed successfully!');
        updateStudentList();
    } else {
        alert('Student not found!');
    }
}

function updateStudentList() {
    const studentList = document.getElementById('studentList');
    const students = currentClassroom.getStudents();
    studentList.innerHTML = '<h3>Students:</h3>' +
        students.map(student => `<div>${student.name} (ID: ${student.id})</div>`).join('');
}

function displayClassInfo() {
    if (!currentClassroom) {
        alert('Please create a classroom first!');
        return;
    }

    const classInfo = currentClassroom.getClassInfo();
    const infoDiv = document.getElementById('classInfo');
    infoDiv.innerHTML = `
                <h3>Class Details:</h3>
                <p>Class ID: ${classInfo.classId}</p>
                <p>Grade: ${classInfo.grade}</p>
                <p>Section: ${classInfo.section}</p>
                <p>Number of Students: ${classInfo.studentCount}</p>
                <p>Class Teacher: ${classInfo.classTeacher}</p>
                <p>Subjects: ${classInfo.subjects.join(', ') || 'None'}</p>
            `;
}

function setClassTeacher() {
    if (!currentClassroom) {
        alert('Please create a classroom first!');
        return;
    }

    const teacherId = document.getElementById('teacherId').value;
    const teacherName = document.getElementById('teacherName').value;

    const teacher = {
        id: teacherId,
        name: teacherName
    };

    currentClassroom.setClassTeacher(teacher);
    alert('Class teacher set successfully!');
}

function addSubjectTeacher() {
    if (!currentClassroom) {
        alert('Please create a classroom first!');
        return;
    }

    // const teacherId = document.getElementById('teacherId').value;
    const teacherName = document.getElementById('teacherName').value;
    const subject = document.getElementById('subject').value;

    if (!subject) {
        alert('Please enter a subject!');
        return;
    }

    // const teacher = {
    //     id: teacherId,
    //     name: teacherName
    // };

    currentClassroom.addSubject(subject);
    currentClassroom.addSubjectTeacher(subject, teacher);
    alert('Subject teacher added successfully!');
}

function saveClassroom() {
    if (!currentClassroom) {
        alert('Please create a classroom first!');
        return;
    }

    localStorage.setItem('classrooms', JSON.stringify(classrooms.map(c => c.toJSON())));
    alert('Classroom data saved successfully!');
}

loadClassrooms(); // Load classrooms from localStorage
function loadClassrooms() {
    const data = localStorage.getItem('classrooms');
    console.log('Loaded data:', data);
    if (data) {
        classrooms = JSON.parse(data).map(json => Classroom.fromJSON(json, student_manager, null));
        alert('Classroom data loaded successfully!');
        console.log('Loaded classrooms:', classrooms);
    } else {
        alert('No saved classroom data found.');
    }
}

function insertStudentstoClassroom() {
    const students = student_manager.getAllStudents();
    students.forEach(student => {
        classrooms.forEach(classroom => {
            if (classroom.grade === student.grade ) {
                classroom.addStudent(student.name);
            }
        });
    });
}
// insertStudentstoClassroom();
function displayAllClassrooms(){
    const classroomList = document.getElementById('classroomList');
    classroomList.innerHTML = '';
    classrooms.forEach(classroom =>{
        const classInfo = classroom.getClassInfo();
        const classDiv = document.createElement('div');
        classDiv.innerHTML += `
            <h3>${classInfo.grade}</h3>
            <p>Number of Students: ${classInfo.studentCount}</p>
            <p>Class Teacher: ${classInfo.classTeacher}</p>
            <p>Subjects: ${classInfo.subjects.join(', ') || 'None'}</p>
        `;
        classroomList.appendChild(classDiv);
    })
}

function editClassroom(classroom) {
    // Implement the logic to edit the classroom details
    const classInfo = classroom.getClassInfo();
    const newGrade = prompt('Enter new grade:', classInfo.grade);
    const newSection = prompt('Enter new section:', classInfo.section);
    classroom.setClassInfo(newGrade, newSection);
    alert('Classroom details updated successfully!');
}

function populateClassroomList() {
    const classroomSelect = document.getElementById('classroomSelect');
    classrooms.forEach(classroom => {
        const option = document.createElement('option');
        option.value = classroom.grade + '-' + classroom.section;
        option.textContent = `${classroom.grade} - ${classroom.section}`;
        classroomSelect.appendChild(option);
    });
    classroomSelect.addEventListener('change', function() {
        const selectedValue = this.value;
        currentClassroom = classrooms.find(c => `${c.grade}-${c.section}` === selectedValue);
        if (currentClassroom) {
            // updateStudentList();
            displayClassInfo();
        } else {
            alert('Please select a valid classroom.');
        }
    });
}
populateClassroomList();

function populateTeacherSelect(){
    const teacherSelect = document.getElementById('teacherSelect');
    teachers.forEach(teacher => {
        const option = document.createElement('option');
        option.value = teacher.name;
        option.textContent = teacher.name;
        teacherSelect.appendChild(option);
    });
    teacherSelect.addEventListener('change', function() {
        const selectedTeacherName = this.value;
        const selectedTeacher = teachers.find(t => t.name === selectedTeacherName);
        if (selectedTeacher) {
            document.getElementById('teacherName').value = selectedTeacher.name;
        } else {
            alert('Please select a valid teacher.');
        }
    });
}
populateTeacherSelect();