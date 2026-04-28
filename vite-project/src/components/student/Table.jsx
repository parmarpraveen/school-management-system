import React, { useContext , useState } from "react";
import { IconButton } from "@mui/material";
import { Edit, Delete, Remove } from "@mui/icons-material";
import AlertDialog from "./AlertDialog";
import { StudentContext } from "../../context/StudentContext";
import AddNewStudentForm from "./AddNewStudentForm";

function Table({ data, header }) {
  const [tableHeader, setTableHeader] = useState(
    header.map((header, index) => ({
      ...header,
      visible: index % 2 === 0 ? true : false,
    }))
  );

  const toggleColumn = (value) => {
    setTableHeader((prev) =>
      prev.map((col) =>
        col.value === value ? { ...col, visible: !col.visible } : col
      )
    );
  };
  const [open, setOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [openStudentForm,setOpenStudentForm] = useState();

  const {removeStudent} = useContext(StudentContext);
  const handleDelete = () => {
    console.log("id", selectedStudent.id);
    removeStudent(selectedStudent.id);
  };

  return (
    <div className="">
      {tableHeader.some((col) => !col.visible) && (
        <div className="mb-2 flex gap-2 flex-wrap">
          <span className="text-sm font-semibold">Hidden Columns:</span>

          {tableHeader
            .filter((col) => !col.visible)
            .map((col) => (
              <button
                key={col.value}
                onClick={() => toggleColumn(col.value)}
                className="px-2 py-1 border rounded text-sm bg-gray-100 hover:bg-gray-200"
              >
                + {col.name}
              </button>
            ))}
        </div>
      )}

      <table
        id="students_table"
        className="w-full border border-gray-300 h-full"
      >
        <thead>
          <tr>
            {tableHeader.map(
              (header) =>
                header.visible && (
                  <th key={header.value}>
                    {header.name}{" "}
                    <IconButton
                      size="small"
                      variant="outlined"
                      key="edit"
                      onClick={() => {
                        toggleColumn(header.value);
                      }}
                    >
                      <Remove />
                    </IconButton>
                  </th>
                )
            )}
          </tr>
        </thead>
        <tbody id="student_list">
          {/* <!-- JS fills this --> */}
          {data.map((student , i) => (
            <tr key={i}>
              {tableHeader.map((header, index) =>
                header.value !== "actions" ? (
                  header.visible && <td key={index}>{student[header.value]}</td>
                ) : (
                  <td key={index}>
                    <IconButton size="small" variant="outlined" key="edit" onClick={()=>{
                      student.index = i;
                      setSelectedStudent(student);
                      setOpenStudentForm(true);
                    }}>
                      <Edit />
                    </IconButton>
                    <IconButton
                      size="small"
                      variant="outlined"
                      key="delete"
                      onClick={() => {
                        student.index = i;
                        setSelectedStudent(student);
                        setOpen(true);
                      }}
                    >
                      <Delete />
                    </IconButton>
                  </td>
                )
              )}
            </tr>
          ))}
        </tbody>
      </table>
      <AlertDialog
        open={open}
        setOpen={setOpen}
        callback={() => {
          handleDelete();
        }}
      />
      {openStudentForm && <AddNewStudentForm setDisplay={setOpenStudentForm} details={selectedStudent}/>}
    </div>
  );
}

export default Table;
