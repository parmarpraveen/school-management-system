import React, { useState } from "react";
import Button from "@mui/material/Button";
import "./AddEmployee.css";

function AddEmployee({
  addEmployee,
  setOpenAddEmployee,
  details = {},
  updateEmployee,
  setSelectedEmployee,
}) {
  const [employee, setEmployee] = useState({
    name: details.name || "",
    email: details.email || "",
    contact: details.contact || 0,
    gender: details.gender || "",
    joining_date:
      details.joining_date || new Date().toISOString().split("T")[0],
    salary: details.salary || 0,
    department: details.department || "",
    designation: details.designation || "",
    qualification: details.qualification || "",
    experience: details.experience || 0,
    address: details.address || "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEmployee((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!employee.name || !employee.email) {
      alert("Please fill all the required fields");
      return;
    }
    addEmployee(employee);
  };

  const updateEmployeeById = (id) => {
    updateEmployee(id, employee);
    // setSelectedEmployee({});
  };

  return (
    <div className="employee-form-card">
      <div className="employee-form-header flex justify-between items-center">
        <h1>{details.id ? "Update Employee" : "Add New Employee"}</h1>
        <Button
          variant="contained"
          size="large"
          color="error"
          onClick={() => {
            setOpenAddEmployee(false);
            setSelectedEmployee({});
          }}
        >
          Close
        </Button>
      </div>

      <form className="employee-form-grid">
        <div className="employee-form-group">
          <label className="employee-form-label">Name</label>
          <input
            type="text"
            name="name"
            value={employee.name}
            onChange={handleChange}
            className="employee-form-input"
            placeholder="Full Name"
            required
          />
        </div>

        <div className="employee-form-group">
          <label className="employee-form-label">Email</label>
          <input
            type="email"
            name="email"
            value={employee.email}
            onChange={handleChange}
            className="employee-form-input"
            placeholder="Email Address"
            required
          />
        </div>

        <div className="employee-form-group">
          <label className="employee-form-label">Phone</label>
          <input
            type="number"
            name="contact"
            value={employee.contact}
            onChange={handleChange}
            className="employee-form-input"
            placeholder="Phone Number"
          />
        </div>

        <div className="employee-form-group">
          <label className="employee-form-label">Gender</label>
          <select
            name="gender"
            value={employee.gender}
            onChange={handleChange}
            className="employee-form-input"
          >
            <option value="">Select Gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </select>
        </div>

        {/* <div className="employee-form-group">
          <label className="employee-form-label">Date of Birth</label>
          <input
            type="date"
            name="dob"
            value={employee.dob}
            onChange={handleChange}
            className="employee-form-input "
          />
        </div> */}

        <div className="employee-form-group">
          <label className="employee-form-label">Joining Date</label>
          <input
            type="date"
            name="joining_date"
            value={employee.joining_date}
            onChange={handleChange}
            className="employee-form-input"
          />
        </div>

        <div className="employee-form-group">
          <label className="employee-form-label">Salary</label>
          <input
            type="number"
            name="salary"
            value={employee.salary}
            onChange={handleChange}
            className="employee-form-input"
            placeholder="Monthly Salary"
          />
        </div>

        <div className="employee-form-group">
          <label className="employee-form-label">Department</label>
          <input
            type="text"
            name="department"
            value={employee.department}
            onChange={handleChange}
            className="employee-form-input"
            placeholder="Department Name"
          />
        </div>

        <div className="employee-form-group">
          <label className="employee-form-label">Designation</label>
          <input
            type="text"
            name="designation"
            value={employee.designation}
            onChange={handleChange}
            className="employee-form-input"
            placeholder="Job Title"
          />
        </div>

        <div className="employee-form-group">
          <label className="employee-form-label">Qualification</label>
          <input
            type="text"
            name="qualification"
            value={employee.qualification}
            onChange={handleChange}
            className="employee-form-input"
            placeholder="Highest Qualification"
          />
        </div>

        <div className="employee-form-group">
          <label className="employee-form-label">Experience (Years)</label>
          <input
            type="number"
            name="experience"
            value={employee.experience}
            onChange={handleChange}
            className="employee-form-input"
            placeholder="Total Experience"
          />
        </div>

        <div className="employee-form-group full-width">
          <label className="employee-form-label">Address</label>
          <textarea
            name="address"
            value={employee.address}
            onChange={handleChange}
            className="employee-form-input"
            placeholder="Current Address"
            rows="3"
          ></textarea>
        </div>

        <div className="employee-form-actions full-width">
          <Button
            variant="contained"
            type="submit"
            size="large"
            onClick={(e) => {
              e.preventDefault();
              details.id ? updateEmployeeById(details.id) : handleSubmit(e);
            }}
          >
            {details.id ? "Update Employee" : "Add Employee"}
          </Button>
          <Button
            variant="contained"
            size="large"
            color="error"
            onClick={() => {
              setOpenAddEmployee(false);
              setSelectedEmployee({});
            }}
          >
            Close
          </Button>
        </div>
      </form>
    </div>
  );
}

export default AddEmployee;
