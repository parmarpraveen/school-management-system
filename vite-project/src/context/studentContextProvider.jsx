import { useAuth } from "../hooks/useAuth";
import useSchoolId from "../hooks/useSchoolId";
import useStudent from "../hooks/useStudent";
import { StudentContext } from "./StudentContext";
// import { useEffect, useState } from "react";
export const StudentContextProvider = ({ children }) => {
  const { user } = useAuth();

  const schoolId = useSchoolId(user);

  const {
    data: studentData,
    loading: isLoading,
    removeStudent,
    updateStudent,
    addNewStudent,
  } = useStudent(schoolId);

  return (
    <StudentContext.Provider
      value={{
        studentData,
        removeStudent,
        updateStudent,
        isLoading,
        addNewStudent
      }}
    >
      {children}
    </StudentContext.Provider>
  );
};
