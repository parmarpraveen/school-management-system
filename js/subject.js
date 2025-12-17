class Subject {
    constructor(name, code) {
        this.name = name;
        this.code = code;
        this.teachers = [];
        this.grades = []; // which grades this subject is taught in
    }

    addTeacher(teacher) {
        if (!this.teachers.includes(teacher)) {
            this.teachers.push(teacher);
            return true;
        }
        return false;
    }

    removeTeacher(teacher) {
        const index = this.teachers.indexOf(teacher);
        if (index !== -1) {
            this.teachers.splice(index, 1);
            return true;
        }
        return false;
    }

    addGrade(grade) {
        if (!this.grades.includes(grade)) {
            this.grades.push(grade);
            return true;
        }
        return false;
    }

    toJSON() {
        return {
            name: this.name,
            code: this.code,
            teachers: this.teachers.map(teacher => teacher.name),
            grades: this.grades
        };
    }
}

const subjects = [];

function loadSubjects() {
    const data = localStorage.getItem('subjects');
    if (data) {
        const subjectsArray = JSON.parse(data);
        subjects.length = 0;
        subjectsArray.forEach(obj => {
            const subject = new Subject(obj.name, obj.code);
            if (obj.grades) {
                obj.grades.forEach(grade => subject.addGrade(grade));
            }
            subjects.push(subject);
        });
        console.log('Subjects loaded:', subjects);
    }
}

function saveSubjects() {
    localStorage.setItem('subjects', JSON.stringify(subjects));
}

function createdefaultSubjects() {
    const math = new Subject('Mathematics', 'MATH101');
    const science = new Subject('Science', 'SCI101');
    const english = new Subject('English', 'ENG101');

    subjects.push(math, science, english);
    saveSubjects();
}