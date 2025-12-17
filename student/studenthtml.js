let sId = "";
function display_all_students() {
    const students = student_manager.getAllStudents();
    const table = document.getElementById("student_list");
    table.innerHTML = ""; // Clear existing rows
    students.forEach(student => {
        let tr = document.createElement("tr");
        tr.innerHTML = `<td>${student.name}</td>
                        <td>${student.details.DOB}</td>
                        <td>${student.grade}</td>
                        <td>${student.contact_number}</td>`;
        table.appendChild(tr);
    });
}

function filter_students_by_grade() {
    const selectedGrade = document.getElementById("grade_filter").value;
    const selectedDetail = document.getElementById("selectDetails").value;
    const detailHeader = document.getElementById("detail_header");
    if (selectedDetail) {
        detailHeader.innerText = selectedDetail.charAt(0).toUpperCase() + selectedDetail.slice(1);
    } else {
        detailHeader.innerText = "Details";
    }
    const students = student_manager.getAllStudents();
    const table = document.getElementById("student_list");
    table.innerHTML = ""; // Clear existing rows
    students.forEach(student => {
        if (selectedGrade === "" || String(student.grade) === selectedGrade) {
            let tr = document.createElement("tr");
            tr.innerHTML = `<td>${student.name}</td>
                            <td>${student.details.DOB}</td>
                            <td>${student.grade}</td>
                            <td>${student.contact_number}</td>
                            <td>${student.details[selectedDetail]}</td>
                            <td><button onclick="editStudent(${student.id})">Edit</button>
                            <button onclick="deleteStudent(${student.id})">Delete</button></td>`;
            table.appendChild(tr);
        }
    });
}
function editStudent(id) {
    const student = student_manager.getStudentById(String(id));
    if (student) {
        const form = document.getElementById("studentForm");
        form.name.value = student.name;
        form.dateOfBirth.value = student.details.DOB;
        form.gender.value = student.details.gender;
        form.religion.value = student.details.religion;
        form.address.value = student.details.address;
        form.contactNumber.value = student.contact_number;
        form.fathersName.value = student.details.fathersName;
        form.mothersName.value = student.details.mothersName;
        form.occupation.value = student.details.occupation;
        form.joiningDate.value = student.details.joiningDate;
        form.parentContactNumber.value = student.details.parentContactNumber;
        form.caste.value = student.details.caste;
        form.aadhar.value = student.details.aadhar;
        form.ssmid.value = student.details.ssmid;
        form.grade.value = student.grade;
        form.style.display = "block";
        document.getElementById("modalWindow").classList.remove("hidden");
        document.getElementById("saveButton").style.display = "none"; // Hide save button
        sId = student.id; // Store the ID of the student being edited
        alert('Editing student: ' + student.name);
    } else {
        alert("Student not found.");
    }
}

function save_students_to_json() {
    const students = student_manager.getAllStudents();
    // Convert to JSON and save to localStorage
    localStorage.setItem('studentsdata', JSON.stringify(students));
    alert('Student data saved!');
}
// function to update existing student
function updateStudent() {
    const Name = document.getElementById("name").value;
    const dateOfBirth = document.getElementById("dateOfBirth").value;
    const gender = document.querySelector('input[name="gender"]:checked').value;
    const religion = document.getElementById("religion").value;
    const address = document.getElementById("address").value;
    const contactNumber = document.getElementById("contactNumber").value;
    const fathersName = document.getElementById("fathersName").value;
    const mothersName = document.getElementById("mothersName").value;
    const occupation = document.getElementById("occupation").value;
    const joiningDate = document.getElementById("joiningDate").value;
    const parentContactNumber = document.getElementById("parentContactNumber").value;
    const caste = document.getElementById("caste").value;
    const aadhar = document.getElementById("aadhar").value;
    const ssmid = document.getElementById("ssmid").value;
    const grade = document.getElementById("grade").value;
    // Validate required fields
    if (!Name || !dateOfBirth || !grade || !contactNumber || !fathersName || !mothersName || !joiningDate) {
        alert("Please fill all required fields.");
        return;
    }
    const student = student_manager.getStudentById(sId);
    if (student) {
        student.name = Name;
        student.details.DOB = dateOfBirth;
        student.details.gender = gender;
        student.details.religion = religion;
        student.details.address = address;
        student.contact_number = contactNumber;
        student.details.fathersName = fathersName;
        student.details.mothersName = mothersName;
        student.details.occupation = occupation;
        student.details.joiningDate = joiningDate;
        student.details.parentContactNumber = parentContactNumber;
        student.details.caste = caste;
        student.details.aadhar = aadhar;
        student.details.ssmid = ssmid;
        student.grade = grade;
        // student_manager.updateStudent(student);
        student_manager.save_students_to_json();
        alert('Student updated successfully!');
        document.getElementById("studentForm").reset();
        document.getElementById("modalWindow").classList.add("hidden");
        filter_students_by_grade();
    } else {
        alert("Student not found.");
    }
}
// Function to delete student Using delete button in table
function deleteStudent(id) {
    const student = student_manager.getStudentById(String(id));
    if (student) {
        student_manager.removeStudent(String(id));
        student_manager.save_students_to_json();
        alert('Student deleted successfully!');
        filter_students_by_grade(); // Refresh the student list
    } else {
        alert("Student not found.");
    }
}
// function to add student
function studentWindowSave() {
    const Name = document.getElementById("name").value;
    const dateOfBirth = document.getElementById("dateOfBirth").value;
    const gender = document.querySelector('input[name="gender"]:checked').value;
    const religion = document.getElementById("religion").value;
    const address = document.getElementById("address").value;
    const contactNumber = document.getElementById("contactNumber").value;
    const fathersName = document.getElementById("fathersName").value;
    const mothersName = document.getElementById("mothersName").value;
    const occupation = document.getElementById("occupation").value;
    const joiningDate = document.getElementById("joiningDate").value;
    const parentContactNumber = document.getElementById("parentContactNumber").value;
    const caste = document.getElementById("caste").value;
    const aadhar = document.getElementById("aadhar").value;
    const ssmid = document.getElementById("ssmid").value;
    const grade = document.getElementById("grade").value;
    // Validate required fields
    if (!Name || !dateOfBirth || !grade || !contactNumber || !fathersName || !mothersName || !joiningDate) {
        alert("Please fill all required fields.");
        return;
    }
    // check if student already exists
    const existingStudent = student_manager.getStudentByName(Name);
    if (existingStudent) {
        if (existingStudent.DOB === dateOfBirth && existingStudent.grade === grade && existingStudent.contact_number === contactNumber) {
            alert("Student with ID " + existingStudent.id + " already exists.");
            return;
        }
    }
    const student = new Student(
        Name,
        grade,
        contactNumber
    );
    student.details.DOB = dateOfBirth;
    student.details.fathersName = fathersName;
    student.details.mothersName = mothersName;
    student.details.address = address;
    student.details.joiningDate = joiningDate;
    student.details.parentContactNumber = parentContactNumber;
    student.details.caste = caste;
    student.details.religion = religion;
    student.details.occupation = occupation;
    student.details.aadhar = aadhar;
    student.details.ssmid = ssmid;
    student_manager.addStudent(student);
    student_manager.save_students_to_json();
    alert('Student added successfully!');
    document.getElementById("studentForm").reset();
    closeStudentWindow();
}
const divcontent = document.getElementById("content");
// add a new student
function openStudentWindow() {
    const saveButton = document.getElementById("saveButton");
    saveButton.style.display = "block"; // Show save button
    const modalWindow = document.getElementById("modalWindow");
    modalWindow.classList.remove("hidden");
    const updateButton = document.getElementById("updateButton");
    updateButton.style.display = "none"; // Hide update button
}
function closeStudentWindow() {
    const modalWindow = document.getElementById("modalWindow");
    document.getElementById("studentForm").reset();
    const updateButton = document.getElementById("updateButton");
    updateButton.style.display = "block"; // Show update button
    modalWindow.classList.add("hidden");
}

// Search Functionality
const input = document.getElementById('searchInput');
function closeForm() {
    divcontent.innerHTML = '';
    input.value = '';
}
input.addEventListener('input', (e) => {
    const searchResults = document.createElement("div");
    divcontent.innerHTML = '';
    divcontent.appendChild(searchResults);
    const searchTerm = e.target.value.toLowerCase();
    const students = student_manager.getAllStudents();
    const filteredStudents = students.filter(student => student.name.toLowerCase().includes(searchTerm));
    searchResults.innerHTML = '<button onclick="closeForm()">Clear</button>'; // Clear previous results
    filteredStudents.forEach(student => {
        const studentDiv = document.createElement("div");
        studentDiv.innerHTML = `Found: ${student.name}, Grade: ${student.grade}`;
        studentDiv.addEventListener('click', () => {
            searchResults.innerHTML = '<button onclick="closeForm()">Clear</button>'; // Clear results
            displayStudentInfo(student);
        });
        searchResults.appendChild(studentDiv);
    });


});

function displayStudentInfo(student) {
    const infoDiv = document.createElement("div");
    infoDiv.className = "student-info-card"; // Add main class

    infoDiv.innerHTML = `
        <div class="student-header">
            <button id="editStudentdetails" class="btn btn-edit" onclick="editStudent(${student.id})">Edit Details</button>
            <h2 class="student-name">${student.name}</h2>
            <p class="student-grade">Grade: ${student.grade}</p>
            <p class="student-details">Details: ${JSON.stringify(student.details)}</p>
            <button class="btn btn-view">View Marks</button>
        </div>
        <div class="marks-section">
            <h3 class="marks-title">Exam Marks:</h3>
            <div class="marks-container" id="marks_container">
                ${Object.keys(student.examMarks).map(exam =>
            `<div class="exam-block">
                    <h4 class="exam-name">${exam}</h4>
                    <ul class="marks-list">
                        ${Object.entries(student.examMarks[exam]).map(([subject, marks]) =>
                            `<li class="mark-item">${subject}: <span class="mark-score">${marks}</span></li>`
                        ).join('')}
                    </ul>
                    </div>`
        ).join('')
            }
            </div>
        </div>
    `;
    divcontent.appendChild(infoDiv);
}