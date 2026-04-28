import supabase from "../utils/supabase";
async function deleteStudent(studentId) {
  const { data, error } = await supabase
    .from("students")
    .delete()
    .eq("id", studentId)
    .select();
  if (error) {
    console.error("error in deleting student data", error);
    return null;
  }
  console.log("student data deleted successfully", data);
  return data;
}

async function addStudent(studentDetails, schoolId) {
  const { error } = await supabase
    .from("students")
    .insert({ ...studentDetails, school: schoolId });

  if (error) {
    console.log(error.message);
    return error;
  } else console.log("student added successfully");
}

async function updatestudent(studentId, data) {
  const { error } = await supabase
    .from("students")
    .update(data)
    .eq("id", studentId);
  if (error) {
    console.log(error.message);
    return error;
  } else console.log("student updated successfully");
}
export { deleteStudent, addStudent, updatestudent };
