import supabase from "../utils/supabase";
async function deleteEmployee(employeeId) {
  const { data, error } = await supabase
    .from("employee")
    .delete()
    .eq("id", employeeId)
    .select();
  if (error) {
    console.error("error in deleting employee data", error);
    return null;
  }
  console.log("employee data deleted successfully", data);
  return data;
}
async function addEmployee(details, schoolId) {
  const { data, error } = await supabase
    .from("employee")
    .insert({ ...details, school: schoolId })
    .select();

  if (error) {
    console.log(error.message);
    return { error };
  } else {
    console.log("employee added successfully");
    return { data };
  }
}

async function updateEmployee(employeeId, data) {
  const { data: updatedData, error } = await supabase
    .from("employee")
    .update(data)
    .eq("id", employeeId)
    .select();
  if (error) {
    console.log("error in updating employee", error.message);
    return { error };
  } else {
    console.log("employee updated successfully");
    return { data: updatedData };
  }
}

async function fetchEmployee(schoolId) {
  const { data, error } = await supabase
    .from("employee")
    .select()
    .eq("school", schoolId);
  if (error) {
    console.error("error in fetching employee data", error);
    return [];
  }
  console.log("employee data fetched successfully", data);
  return data;
}
export { addEmployee, deleteEmployee, updateEmployee, fetchEmployee };
