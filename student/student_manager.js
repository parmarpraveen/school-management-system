class StudentManager {
    constructor() {
        this.students = [];
    }

    addStudent(student) {
        if (student instanceof Student) {
            this.students.push(student);
        } else {
            throw new Error("Only Student instances can be added.");
        }
    }
    removeStudent(id) {
        this.students = this.students.filter(student => student.id !== id);
    }
    getStudentByName(name) {
        return this.students.find(student => student.name === name);
    }
    getStudentById(id) {
        return this.students.find(student => student.id === id);
    }
    getStudentsByClass(className) {
        return this.students.filter(student => String(student.grade) === className);
    }

    getAllStudents() {
        return this.students;
    }
    save_students_to_json() {
        const students = this.getAllStudents();
        // Convert to JSON and save to localStorage
        localStorage.setItem('studentsdata', JSON.stringify(students));
        alert('Student data saved!');
    }

    load_students_from_json() {
        const data = localStorage.getItem('studentsdata');
        if (data) {
            const studentsArray = JSON.parse(data);
            // Clear current students
            this.students = [];
            // Re-create Student instances from plain objects
            studentsArray.forEach(obj => {
                const student = new Student(
                    obj.name,
                    obj.grade,
                    obj.contact_number
                );
                // Restore examMarks if present
                if (obj.examMarks) {
                    student.examMarks = obj.examMarks;
                }
                student.details = obj.details; // Restore all other details
                this.addStudent(student);
            });
            alert('Student data loaded!');
        } else {
            alert('No saved student data found.');
        }
    }

}