function showPrintableResult(studentName, examType) {
    const student = student_manager.getStudentByName(studentName);
    const subjects = ['maths', 'science', 'social', 'english', 'hindi', 'sanskrit'];

    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
        <html>
            <head>
                <title>${student.name} - Result</title>
                <link rel="stylesheet" href="css/styles.css">
            </head>
            <body>
                <div class="result-card">
                    <h2>${student.name}</h2>
                    <p>Date of Birth: ${student.dob}</p>
                    <p>Grade: ${student.grade}</p>
                    <p>Contact Number: ${student.contact_number}</p>
                    <h3>Exam Marks:</h3>
                    <div class="marks-container" id="marks_container">
                        ${Object.keys(student.examMarks).map(exam =>
                        `<div class="exam-block">
                            <h4>${exam}</h4>
                            <ul class="marks-list" >
                                ${Object.entries(student.examMarks[exam]).map(([subject, marks]) => `<li>${subject}: ${marks}</li>`).join('')}
                            </ul>
                        </div>`
                            ).join('')}
                    </div>

                </div >
            </body >
        </html >
        `);
    printWindow.document.close();
    printWindow.print();
}