import React, { useState, useContext, } from "react";
import "./addstudent.css";
import Options from "./Options";
import Button from "@mui/material/Button";
import { CircularProgress, Snackbar } from "@mui/material";
import { grades, category, religion } from "./allstudents";
import { StudentContext } from "../../context/StudentContext";
function AddNewStudentForm({ setDisplay, details = {} }) {
  const [isLoading, setIsLoading] = useState(false);
  const [openSnackbar, setOpenSnackbar] = useState(false);

  const { addNewStudent , updateStudent} = useContext(StudentContext);

  const [studentDetails, setStudentDetails] = useState({
    grade: details.grade ||grades[0],
    category: details.category || category[0],
    religion: details.religion|| religion[0],
    name: details.name || "",
    dob: details.dob || "",
    gender: details.gender || "",
    contact: details.contact || "",
    aadhar: details.aadhar || "",
    sssmid: details.sssmid || "",
    enrollment_date: details.enrollment_date ||"",
    fathersname: details.fathersname  || "",
    mothersname: details.mothersname  || "",
    occupation: details.occupation  || "",
    parentcontactno: details.parentcontactno  || "",
    address: details.address  || "",
  });

  function setDetails(e, type) {
    setStudentDetails((prev) => ({ ...prev, [type]: e.target.value }));
  }

  async function handleSubmit() {
    setIsLoading(true);
    const error = await (details.id ? updateStudent(details.id, studentDetails) : addNewStudent(studentDetails));
    if (error) {
      alert(error.message);
    } else {
      setOpenSnackbar(true);
      setStudentDetails({
        grade: grades[0],
        category: category[0],
        religion: religion[0],
        name: "",
        dob: "",
        gender: "",
        contact: "",
        aadhar: "",
        sssmid: "",
        enrollment_date: "",
        fathersname: "",
        mothersname: "",
        occupation: "",
        parentcontactno: "",
        address: "",
      });
      // setDisplay(false);
    }
    setIsLoading(false);
  }
  return (
    <div
      id="modalWindow"
      className="fixed inset-0 flex ml-3 items-center justify-center bg-gray-400 bg-opacity-50 z-50 p-4"
    >
      <Snackbar
        open={openSnackbar}
        autoHideDuration={6000}
        message="Student added successfully!"
        onClose={() => setOpenSnackbar(false)}
      />
      <div className="modalWindow bg-white w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-lg shadow-lg p-8 ml-4">
        {/* <!-- Header --> */}
        <div className="header">
          <h1>Add Student</h1>
        </div>

        {/* <!-- Form Content --> */}
        <form action="" id="studentForm">
          <div className="form-container ">
            <div className="form-card">
              <div className="form-grid flex flex-row justify-between p-4">
                {/* <!-- Left Column - Student Details --> */}
                <div className="form-section">
                  <h3>Student Information</h3>

                  {/* <!-- Name Fields --> */}
                  <div className="form-group-row ">
                    <div className="form-group">
                      <label className="form-label">
                        Student Name <span className="required">*</span>
                      </label>
                      <input
                        type="text"
                        id="name"
                        className="form-input"
                        placeholder="Name"
                        required
                        value={studentDetails.name || ""}
                        onChange={(e) => setDetails(e, "name")}
                      />
                    </div>
                  </div>

                  {/* <!-- Date of Birth --> */}
                  <div className="form-group">
                    <label className="form-label">
                      Date of Birth <span className="required">*</span>
                    </label>
                    <input
                      type="date"
                      id="dateOfBirth"
                      className="form-input"
                      required
                      value={studentDetails.dob || ""}
                      onChange={(e) => setDetails(e, "dob")}
                    />
                  </div>
                  {/* <!-- Grade --> */}
                  <div className="form-group">
                    <label className="form-label">
                      Grade <span className="required">*</span>
                    </label>
                    <Options
                      array={grades}
                      id="grade"
                      classname="form-select"
                      name="Grade"
                      required
                      value={studentDetails.grade}
                      onChange={(e) => setDetails(e, "grade")}
                    />
                  </div>

                  {/* <!-- Gender --> */}
                  <div className="form-group">
                    <label className="form-label">Gender</label>
                    <div className="radio-group">
                      <div className="radio-item">
                        <input
                          type="radio"
                          id="male"
                          name="gender"
                          value="male"
                          checked={studentDetails.gender === "male"}
                          onChange={(e) => setDetails(e, "gender")}
                        />
                        <label htmlFor="male">Male</label>
                      </div>
                      <div className="radio-item">
                        <input
                          type="radio"
                          id="female"
                          name="gender"
                          value="female"
                          checked={studentDetails.gender === "female"}
                          onChange={(e) => setDetails(e, "gender")}
                        />
                        <label htmlFor="female">Female</label>
                      </div>
                    </div>
                  </div>

                  {/* <!-- Category --> */}
                  <div className="form-group">
                    <label className="form-label">Category</label>
                    <Options
                      array={category}
                      id="category"
                      classname="form-select"
                      name="Category"
                      required={false}
                      value={studentDetails.category}
                      onChange={(e) => setDetails(e, "category")}
                    />
                  </div>

                  {/* <!-- Religion --> */}
                  <div className="form-group">
                    <label className="form-label">Religion</label>
                    <Options
                      array={religion}
                      id="religion"
                      classname="form-select"
                      name="Religion"
                      required={false}
                      value={studentDetails.religion}
                      onChange={(e) => setDetails(e, "religion")}
                    />
                  </div>

                  {/* <!-- Contact Details --> */}
                  <div className="form-group">
                    <label className="form-label">Mobile No</label>
                    <input
                      type="tel"
                      id="contactNumber"
                      className="form-input"
                      value={studentDetails.contact || ""}
                      onChange={(e) => setDetails(e, "contact")}
                    />
                  </div>
                  {/* <!-- aadhar and ssmid details --> */}
                  <div className="form-group">
                    <label className="form-label">Aadhar No</label>
                    <input
                      type="number"
                      id="aadhar"
                      className="form-input"
                      value={studentDetails.aadhar || ""}
                      onChange={(e) => setDetails(e, "aadhar")}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">SSMID</label>
                    <input
                      type="number"
                      id="ssmid"
                      className="form-input"
                      value={studentDetails.sssmid || ""}
                      onChange={(e) => setDetails(e, "sssmid")}
                    />
                  </div>
                </div>

                {/* <!-- Right Column - Official & Parent Details --> */}
                <div className="form-section">
                  <h3>Official Details</h3>

                  <div className="form-group">
                    <label className="form-label">Joining Date</label>
                    <input
                      type="date"
                      id="joiningDate"
                      className="form-input"
                      value={studentDetails.enrollment_date || ""}
                      onChange={(e) => setDetails(e, "enrollment_date")}
                    />
                  </div>

                  {/* <!-- Parent Details --> */}
                  <h3>Parent Details</h3>

                  <div className="form-group-row">
                    <div>
                      <label className="form-label">
                        Father's Name <span className="required">*</span>
                      </label>
                      <input
                        type="text"
                        id="fathersName"
                        className="form-input"
                        placeholder="Name"
                        required
                        value={studentDetails.fathersname || ""}
                        onChange={(e) => setDetails(e, "fathersname")}
                      />
                    </div>

                    <div>
                      <label className="form-label">
                        Mother's Name <span className="required">*</span>
                      </label>
                      <input
                        type="text"
                        id="mothersName"
                        className="form-input"
                        placeholder="Name"
                        required
                        value={studentDetails.mothersname || ""}
                        onChange={(e) => setDetails(e, "mothersname")}
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Occupation</label>
                    <input
                      type="text"
                      id="occupation"
                      className="form-input"
                      value={studentDetails.occupation || ""}
                      onChange={(e) => setDetails(e, "occupation")}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Mobile No</label>
                    <input
                      type="tel"
                      id="parentContactNumber"
                      className="form-input"
                      value={studentDetails.parentcontactno || ""}
                      onChange={(e) => setDetails(e, "parentcontactno")}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Parent Address</label>
                    <textarea
                      id="address"
                      className="form-textarea"
                      placeholder="Enter parent address"
                      value={studentDetails.address || ""}
                      onChange={(e) => setDetails(e, "address")}
                    ></textarea>
                  </div>
                </div>
              </div>

              {/* <!-- Form Actions --> */}
              <div className="form-actions">
                <Button
                  variant="outlined"
                  color="error"
                  onClick={() => setDisplay(false)}
                >
                  Cancel
                </Button>
                <Button
                  variant="contained"
                  color="success"
                  id="saveButton"
                  onClick={handleSubmit}
                >
                  {isLoading ? (
                    <CircularProgress size={30} color="secondary" />
                  ) : (
                    ""
                  )}
                  Save Student
                </Button>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddNewStudentForm;
