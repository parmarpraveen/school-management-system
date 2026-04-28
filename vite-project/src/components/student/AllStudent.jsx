import React, { useState , useContext, useEffect } from "react";
import "./students.css";
import AddNewStudentForm from "./AddNewStudentForm";
import Options from "./Options";
import Button from "@mui/material/Button";
import LinearProgress from "@mui/material/LinearProgress";
import { Add } from "@mui/icons-material";
import Table from "./Table";
import { grades ,  tableHeader } from "./allstudents";
import { StudentContext } from "../../context/StudentContext";
function AllStudent() {
  const [display, setDisplay] = useState(false);
  const [grade , setGrade] = useState('All');
  const [filteredData , setFilteredData] = useState([]);

  const {studentData , isLoading , } = useContext(StudentContext);


  useEffect(()=>{
    function filter_students_by_grade() {
    console.log(typeof(studentData));
    const filtered_data = studentData.filter(
      (student) => (grade === 'All')?true: student.grade.toString() === grade
    );
    console.log(filtered_data);
    setFilteredData(filtered_data);
    }
    filter_students_by_grade();
  },[grade , studentData])


  return (
    <div className="p-1 m-0 bg-white max-h-dvh overflow-hidden ">
      <div className="gap-2 flex items-center">
        <Button
          size="small"
          variant="outlined"
          startIcon={<Add />}
          onClick={() => setDisplay(true)}
        >
          Add New Student
        </Button>
        <span className="flex items-center gap-2">
          <input
            className="w-64! text-sm bg-white h-8 p-2  b border-black rounded"
            type="text"
            id="searchInput"
            placeholder="Search Student by Name"
            onChange={(e)=>{
              const searchValue = e.target.value;
              const filtered_data = studentData.filter(
                (student) => student.name.toLowerCase().includes(searchValue.toLowerCase())
              );
              setFilteredData(filtered_data);
            }}
          />
          <Button size="small" variant="outlined">
            Search Student
          </Button>
        </span>

      </div>
      <div className="bg-gray-100 h-100vh " id="content"></div>

      <div className=" overflow-y-auto h-full scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-200 ">
        <Options
          array={grades}
          id="grade_filter"
          classname="bg-white border p-3 m-4 border-gray-300 rounded"
          name="Grade"
          required
          onChange={(e)=>{setGrade(e.target.value);}}
        />

        {isLoading ? (
          <LinearProgress
            color="secondary"
            variant="indeterminate"
            sx={{ height: 10 }}
          />
        ) : (
          <Table data={filteredData} header={tableHeader} />
        )}
      </div>
      {display && <AddNewStudentForm setDisplay={setDisplay}  />}
    </div>
  );
}

export default AllStudent;
