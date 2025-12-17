class Teacher{
    constructor(name , contact){
        this.name = name;
        this.contact = contact;
        this.subjects = [];
        this.classteacherOf = [];
    }

    addSubject(subject) {
        this.subjects.push(subject);
    }

    setClassTeacher(className) {
        this.classteacherOf.push(className);
    }
    removeSubject(subject) {
        const index = this.subjects.indexOf(subject);
        if (index !== -1) {
            this.subjects.splice(index, 1);
            return true;
        }
        return false;
    }
    removeClassTeacher(className) {
        const index = this.classteacherOf.indexOf(className);
        if (index !== -1) {
            this.classteacherOf.splice(index, 1);
            return true;
        }
        return false;
    }

    getDetails() {
        return `Name: ${this.name}, Contact: ${this.contact}, Subjects: ${this.subjects.join(", ")}`;
    }
}

const teachers = [];
load_teachers_from_json();
function load_teachers_from_json() {
    const data = localStorage.getItem('teachers');
    if (data) {
        const teachersArray = JSON.parse(data);
        // Clear current teachers
        teachers.length = 0;
        // Re-create Teacher instances from plain objects
        teachersArray.forEach(obj => {
            const teacher = new Teacher(
                obj.name,
                obj.contact
            );
            // Restore subjects if present
            if (obj.subjects) {
                obj.subjects.forEach(subject => teacher.addSubject(subject));
            }
            // Restore class teacher if present
            if (obj.classteacherOf) {
                obj.classteacherOf.forEach(className => teacher.setClassTeacher(className));
            }
            teachers.push(teacher);
        });
        console.log('Teacher data loaded!');
    } else {
        console.log('No saved teacher data found.');
    }
}

function saveTeacherToLocalStorage() {
    localStorage.setItem('teachers', JSON.stringify(teachers));
}

function createTeacher() {
    const name = document.getElementById('teacherName').value;
    const contact = document.getElementById('teacherContact').value;
    const subject = document.getElementById('subjectsteach').value;


    if (!name || !contact) {
        alert("Please fill in all fields.");
        return;
    }

    const teacher = new Teacher(name, contact);
    teachers.push(teacher);
    if (subject) {
        teacher.addSubject(subject);
    }
    localStorage.setItem('teachers', JSON.stringify(teachers));

    alert("Teacher created successfully!");
    document.getElementById('teacherName').value = '';
    document.getElementById('teacherContact').value = '';
    console.log("Teachers:", teachers);
}

function createdefaultteachers(){
    const defaultTeachers = [
        { name: "Jay Doe", contact: "123-456-7890", subjects: ["Math", "Science"], classteacherOf: ["Grade 1"] },
        { name: "John Smith", contact: "987-654-3210", subjects: ["English", "History"], classteacherOf: ["Grade 3"] },
        { name: "Bob Johnson", contact: "555-555-5555", subjects: ["Math", "Science"], classteacherOf: ["Grade 5"] },
        { name: "Alice Brown", contact: "444-444-4444", subjects: ["English", "History"], classteacherOf: ["Grade 2"] },
        { name: "Charlie White", contact: "333-333-3333", subjects: ["Math", "Science"], classteacherOf: ["Grade 4"] },
        { name: "Emily Green", contact: "222-222-2222", subjects: ["English", "History"], classteacherOf: ["Grade 6"] },
        { name: "David Black", contact: "111-111-1111", subjects: ["Math", "Science"], classteacherOf: ["Grade 7"] },
        { name: "Sophia Blue", contact: "666-666-6666", subjects: ["English", "History"], classteacherOf: ["Grade 8"] }
    ];
    defaultTeachers.forEach(data => {
        const teacher = new Teacher(data.name, data.contact);
        data.subjects.forEach(subject => teacher.addSubject(subject));
        data.classteacherOf.forEach(className => teacher.classteacherOf.push(className));
        teachers.push(teacher);
    });
}
// createdefaultteachers();
//populate teacher list
function renderTeachers() {
    const teacherList = document.getElementById('teacher-list');
    teacherList.innerHTML = '';
    teachers.forEach((teacher, index) => {
        const bgColor = index % 2 > 0 ? 'bg-green-100' : 'bg-green-200';
        teacherList.innerHTML += `
    <li class="teacher-item p-2 ${bgColor} rounded-lg mb-2 lg:flex flex-row gap-3 ">
        <strong>Name:</strong> ${teacher.name}<br>
        <strong>Contact:</strong> ${teacher.contact}<br>
        <strong>Subjects:</strong> ${teacher.subjects.join(", ")}<br>
        <strong>Class Teacher Of:</strong> ${teacher.classteacherOf.join(", ")}
        <button class="remove-teacher-btn hover:translate-x-3  bg-red-300 px-2 rounded-lg" onclick="removeTeacher(${index})"><i class="fas fa-trash"></i> Remove</button>
        <button class="edit-teacher-btn  bg-blue-300 px-2 rounded-lg" onclick="openEditModal(${index})"><i class="fas fa-edit"></i> Edit</button>
    </li>
    `;
});
}
renderTeachers();

function removeTeacher(index) {
    console.log("Removing teacher at index:", index);
    teachers.splice(index, 1);
    saveTeacherToLocalStorage();
    location.reload();
}

function openEditModal(index) {
  const teacher = teachers[index]; // Assuming you have a teachers array

  // Fill form with existing data
  document.getElementById("editName").value = teacher.name;
  document.getElementById("editContact").value = teacher.contact;
  document.getElementById("editSubjects").value = teacher.subjects.join(", ");
  document.getElementById("editClassTeacherOf").value = teacher.classteacherOf.join(", ");

  // Store index in a hidden input or global variable
  document.getElementById("editTeacherForm").dataset.index = index;

  // Show modal
  document.getElementById("editModal").classList.remove("hidden");
}

function closeModal() {
  document.getElementById("editModal").classList.add("hidden");
}

// Handle form submission
document.getElementById("editTeacherForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const index = this.dataset.index;
  teachers[index] = {
    name: document.getElementById("editName").value,
    contact: document.getElementById("editContact").value,
    subjects: document.getElementById("editSubjects").value.split(",").map(s => s.trim()),
    classteacherOf: document.getElementById("editClassTeacherOf").value.split(",").map(s => s.trim())
  };

  // Close modal and refresh UI
    saveTeacherToLocalStorage();
  closeModal();
  renderTeachers();
});
