import { useState, useEffect } from "react";
import {
  deleteEmployee,
  addEmployee,
  updateEmployee as updateEmployeeService,
  fetchEmployee,
} from "../db/employee";

export default function useEmployee(schoolId) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  const removeEmployee = async (id) => {
    await deleteEmployee(id);
    setData((prev) => prev.filter((employee) => employee.id !== id));
    console.log("removed Employee", data);
  };

  const updateEmployee = async (id, data) => {
    const { data: updatedData, error } = await updateEmployeeService(id, data);
    if (!error && updatedData && updatedData.length > 0) {
      setData((prev) =>
        prev.map((employee) =>
          employee.id === id ? updatedData[0] : employee,
        ),
      );
    }
    console.log("updateEmployee", updatedData);
  };

  const addNewEmployee = async (employeeDetails) => {
    const { data, error } = await addEmployee(employeeDetails, schoolId);
    if (!error && data && data.length > 0) {
      setData((prev) => [...prev, data[0]]);
    }
    return error;
  };

  useEffect(() => {
    if (!schoolId) return;
    const loadData = async () => {
      setLoading(true);
      const data = await fetchEmployee(schoolId);
      if (data) {
        setData(data);
      }
      setLoading(false);
    };
    loadData();
    console.log("useEmployee usefect called");
  }, [schoolId]);

  return { data, loading, removeEmployee, addNewEmployee, updateEmployee };
}
