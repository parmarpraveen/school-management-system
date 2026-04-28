import React from "react";
import Button from "@mui/material/Button";
import { Add, Search } from "@mui/icons-material";
import Table from "./EmployeeTable";
import { headers } from "./constants";

function TeachersMainDiv({
  schoolId,
  data,
  removeEmployee,
  setOpenAddEmployee,
  setSelectedEmployee,
  selectedEmployee,
}) {
  console.log("TeachersMainDiv - schoolId:", schoolId, "data:", data);

  return (
    <div className="bg-gray-100">
      <div className="flex gap-2 p-2 items-center justify-center ">
        {/* addbutton */}
        <Button
          size="large"
          variant="outlined"
          startIcon={<Add />}
          onClick={() => {
            setOpenAddEmployee(true);
            setSelectedEmployee({});
          }}
        >
          Add New Employee
        </Button>
        {/* searchbar */}
        <span className="flex items-center gap-2 border border-blue-500 rounded-2xl p-2">
          <Search />
          <input
            className="w-64! text-sm bg-white h-8 p-2 border-none rounded"
            type="text"
            id="searchInput"
            placeholder="Search Employee by Name"
            onChange={() => {}}
          />
        </span>
      </div>
      <Table
        data={data}
        header={headers}
        removeEmployee={removeEmployee}
        setOpenAddEmployee={setOpenAddEmployee}
        setSelectedEmployee={setSelectedEmployee}
        selectedEmployee={selectedEmployee}
      />
    </div>
  );
}

export default TeachersMainDiv;
