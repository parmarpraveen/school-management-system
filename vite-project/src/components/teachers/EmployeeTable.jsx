import React, { useState } from "react";
import { IconButton } from "@mui/material";
import { Edit, Delete, Remove } from "@mui/icons-material";
import AlertDialog from "../student/AlertDialog";

function Table({
  data,
  header,
  removeEmployee,
  setOpenAddEmployee,
  setSelectedEmployee,
  selectedEmployee,
}) {
  const [tableHeader, setTableHeader] = useState(
    header.map((header, index) => ({
      ...header,
      visible: index % 2 === 0 ? true : false,
    })),
  );

  const toggleColumn = (value) => {
    setTableHeader((prev) =>
      prev.map((col) =>
        col.value === value ? { ...col, visible: !col.visible } : col,
      ),
    );
  };
  const [open, setOpen] = useState(false);
  const handleDelete = () => {
    removeEmployee(selectedEmployee.id);
  };

  return (
    <div className="m-2">
      {tableHeader.some((col) => !col.visible) && (
        <div className="m-2 flex gap-2 flex-wrap justify-center items-center bg-gray-100 p-2 border rounded border-blue-500">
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
                ),
            )}
          </tr>
        </thead>
        <tbody >
          {/* <!-- JS fills this --> */}
          {data.map((employee, i) => (
            <tr key={i} className={` ${i % 2 === 0 ? "bg-gray-300" :"bg-gray-200"}`}>
              {tableHeader.map((header, index) =>
                header.value !== "actions" ? (
                  header.visible && (
                    <td key={index}>{employee[header.value]}</td>
                  )
                ) : (
                  <td key={index}>
                    <IconButton
                      size="small"
                      variant="outlined"
                      key="edit"
                      onClick={() => {
                        employee.index = i;
                        setOpenAddEmployee(true);
                        setSelectedEmployee(employee);
                      }}
                    >
                      <Edit />
                    </IconButton>
                    <IconButton
                      size="small"
                      variant="outlined"
                      key="delete"
                      onClick={() => {
                        employee.index = i;
                        setSelectedEmployee(employee);
                        setOpen(true);
                      }}
                    >
                      <Delete />
                    </IconButton>
                  </td>
                ),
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
    </div>
  );
}

export default Table;
