import { useState } from "react";
import supabase from "../utils/supabase";
import { useEffect } from "react";
import { addStudent, deleteStudent, updatestudent } from "../db/studentService";

export default function useStudent(schoolId) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  const removeStudent = async (id) => {
    await deleteStudent(id);
    setData((prev) => prev.filter((student) => student.id !== id));
    console.log("removeStudent", data);
  };

  const updateStudent = async (id, data) => {
    await updatestudent(id, data);
    setData((prev) =>
      prev.map((student) => (student.id === id ? data : student))
    );
    console.log("updateStudent", data);
  };

  const addNewStudent = async (studentDetails) => {
    const error = await addStudent(studentDetails, schoolId);
    if (!error) {
      setData((prev) => [...prev, studentDetails]);
    }
    return error;
  };

  useEffect(() => {
    if (!schoolId) return;
    const loadData = async () => {
      setLoading(true);
      const data = await fetchStudents(schoolId);
      if (data) {
        setData(data);
      }
      setLoading(false);
    };
    loadData();
    console.log("useStudent usefect called");
  }, [schoolId]);

  return { data, loading, removeStudent, addNewStudent, updateStudent };
}
const fetchStudents = async (schoolId) => {
  const { data, error } = await supabase
    .from("students")
    .select()
    .eq("school", schoolId);
  if (error) {
    console.error("error in fetching student data", error);
    return [];
  }
  console.log("student data fetched successfully", data);
  return data;
};
