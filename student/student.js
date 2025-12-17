class Student {
    static lastId = 0;
    constructor(name, grade, contact_number) {
        this.id = Student.generateId();
        this.name = name;
        this.grade = grade;
        this.contact_number = contact_number;
        this.examMarks = {};
        this.details = {DOB:"", fathersName: "", mothersName: "", address: "" , joiningDate: "" , parentContactNumber: "" ,caste: "", religion: "",occupation: "",aadhar:"",ssmid:""};

    }
    static generateId() {
        const date = new Date().getFullYear();
        Student.lastId++;
        return `${date}${Student.lastId}`;
    }
    addMarks(examName, subject, marks) {
        if (!this.examMarks[examName]) {
            this.examMarks[examName] = {};
        }
        this.examMarks[examName][subject] = marks;
    }
    // Get marks for a specific exam and subject
    getMarksByExamAndSubject(examName, subject) {
        return this.examMarks[examName]?.[subject] ?? null;
    }
    getMarksByExam(examName) {
        return this.examMarks[examName] ?? null;
    }
    getMarksBySubject(subject) {
        return Object.keys(this.examMarks).reduce((acc, examName) => {
            acc[examName] = this.examMarks[examName][subject] ?? null;
            return acc;
        }, {});
    }

}

