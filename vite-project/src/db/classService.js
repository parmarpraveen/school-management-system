import supabase from "../utils/supabase";

export async function getClasses() {
    const { data, error } = await supabase.from("classes").select("*");
    if (error) throw error;
    return data;
}

export async function addClass(cls,school_id) {
    const { data, error } = await supabase.from("classes").insert({...cls,school_id});
    if (error) throw error;
    return data;
}

export async function updateClass(cls) {
    const { data, error } = await supabase.from("classes").update(cls).eq("id", cls.id);
    if (error) throw error;
    return data;
}

export async function deleteClass(id) {
    const { data, error } = await supabase.from("classes").delete().eq("id", id);
    if (error) throw error;
    return data;
}

export async function addClassTeacher(classId,teacherId,school_id){
    const {data,error} = await supabase.from("classes").update({class_teacher:teacherId}).eq("id",classId).eq("school_id",school_id);
    if(error) throw error;
    return data;
}
export async function getTeachersOnSearch(string, school_id) {
  const { data, error } = await supabase
    .from("employee")
    .select("*")
    .eq("school", school_id)
    .ilike("name", `%${string}%`);
  if (error) {
    console.log("teacher search error", error);
  }
  return data;
}