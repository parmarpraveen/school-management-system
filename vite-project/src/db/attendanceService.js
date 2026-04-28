import supabase from "../utils/supabase";

export async function addAttendance(details, schoolId) {
  const { data, error } = await supabase.from("attendance").insert({
    student_id: details.id,
    school_id: schoolId,
    date: details.date,
    status: details.status,
    note: details.note,
  });
  if (error) {
    console.log(error);
  }
  if (data) {
    console.log("attendance added successfully", data);
  }
  return data;
}
//array consist of objects like this
//      {
//         student_id: details.id,
//         school_id: schoolId,
//         date: details.date,
//         status: details.status,
//         note: details.note,
//     }
export async function addManyAttendance(array) {
  const { data, error } = await supabase.from("attendance").insert(array);
  if (error) {
    throw new Error(error.details);
  }
  if (data) {
    console.log("attendance added successfully", data);
  }
  return data;
}

export async function getAttendanceByDateAndGrade(
  startdate,
  enddate,
  schoolId,
  grade,
) {
  if (isNaN(grade)) {
    const { data, error } = await supabase
      .from("attendance")
      .select(
        `
    *,
    students!inner(name)
  `,
      )
      .eq("school_id", schoolId)
      .gte("date", startdate)
      .lte("date", enddate);
    if (error) {
      console.log(error);
    }
    if (data) {
      console.log("attendance data fetched successfully", data);
    }
    return data;
  }
  const { data, error } = await supabase
    .from("attendance")
    .select(
      `
    *,
    students!inner(name)
  `,
    )
    .eq("school_id", schoolId)
    .eq("students.grade", grade)
    .gte("date", startdate)
    .lte("date", enddate);
  if (error) {
    console.log(error);
  }
  if (data) {
    console.log("attendance data fetched successfully", data);
  }
  return data;
}

export async function updateAttendance(id, details) {
  const { data, error } = await supabase
    .from("attendance")
    .update({
      date: details.date,
      status: details.status,
      note: details.note,
    })
    .eq("id", id);
  if (error) {
    console.log(error);
  }
  if (data) {
    console.log("attendance updated successfully", data);
  }
  return data;
}
export async function deleteAttendance(id) {
  const { data, error } = await supabase
    .from("attendance")
    .delete()
    .eq("id", id);
  if (error) {
    console.log(error);
  }
  if (data) {
    console.log("attendance deleted successfully", data);
  }
  return data;
}
export async function getAttendance(schoolId) {
  const { data, error } = await supabase
    .from("attendance")
    .select("*")
    .eq("school_id", schoolId);
  if (error) {
    console.log(error);
  }
  if (data) {
    console.log("attendance data fetched successfully", data);
  }
  return data;
}

export async function loadStudents(school_id, grade) {
  const { data, error } = await supabase
    .from("students")
    .select("*")
    .eq("grade", grade);
  if (error) {
    throw new Error(error);
  }
  if (data) {
    console.log("students data fetched successfully", data);
  }
  return data;
}

export async function getStudentsOnSearch(string, school_id) {
  const { data, error } = await supabase
    .from("students")
    .select("*")
    .eq("school", school_id)
    .ilike("name", `%${string}%`);
  if (error) {
    console.log("student search error", error);
  }
  if (data) {
    console.log("students data on search", data);
  }
  return data;
}

export async function getStudentHistory(student_id) {
  const { data, error } = await supabase
    .from("attendance")
    .select("*")
    .eq("student_id", student_id);
  if (error) {
    console.log("student history error", error);
  }
  if (data) {
    console.log("student history", data);
  }
  return data;
}

export async function getStudentCount(schoolId, date) {
  if (!schoolId) return { totalCount: 0, presentCount: 0, absentCount: 0 };
  const { count: totalCount, error: totalCountError } = await supabase
    .from("students")
    .select("*", { count: "exact", head: true })
    .eq("school", schoolId);

  const { count: presentCount, error: presentCountError } = await supabase
    .from("attendance")
    .select("*", { count: "exact", head: true })
    .eq("school_id", schoolId)
    .eq("status", "present")
    .eq("date", date);

  const { count: absentCount, error: absentCountError } = await supabase
    .from("attendance")
    .select("*", { count: "exact", head: true })
    .eq("school_id", schoolId)
    .eq("status", "absent")
    .eq("date", date);
  if (totalCountError || presentCountError || absentCountError) {
    console.log(
      "student count error",
      totalCountError,
      presentCountError,
      absentCountError,
    );
  }

  if (totalCount) {
    console.log("student count", totalCount, presentCount, absentCount);
  }
  return { totalCount, presentCount, absentCount };
}

