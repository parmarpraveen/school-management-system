import AddEmployee from "../components/teachers/AddEmployee";
import TeachersMainDiv from "../components/teachers/TeachersMainDiv";
import useEmployee from "../hooks/useEmployee";
import { useState } from "react";

const Teachers = ({ schoolId }) => {
  const { data, removeEmployee, addNewEmployee ,updateEmployee } = useEmployee(schoolId);
  const [openAddEmployee, setOpenAddEmployee] = useState(false);
   const [selectedEmployee, setSelectedEmployee] = useState({});

  return (
    <>
      {openAddEmployee ? (
        <AddEmployee
          addEmployee={addNewEmployee}
          setOpenAddEmployee={setOpenAddEmployee}
          updateEmployee={updateEmployee}
          details={selectedEmployee}
          setSelectedEmployee={setSelectedEmployee}
          selectedEmployee={selectedEmployee}
        />
      ) : (
        <TeachersMainDiv
          schoolId={schoolId}
          data={data}
          removeEmployee={removeEmployee}
          setOpenAddEmployee={setOpenAddEmployee}
          selectedEmployee={selectedEmployee}
          setSelectedEmployee={setSelectedEmployee}
        />
      )}
    </>
  );
};

export default Teachers;
