import { useState } from "react";
import supabase from "../utils/supabase";
import { useEffect } from "react";

export default function useSchoolId(user) {
  const [schoolId, setSchoolId] = useState(null);
  useEffect(() => {
    if (!user) return;
    const loadData = async () => {
      const { data, error } = await supabase
        .from("schools")
        .select("id")
        .eq("user", user.id);
      if (error) {
        console.error("error in fetching school id", error);
        return null;
      }
      if (data && data.length > 0) {
        setSchoolId(data[0].id);
      } else {
        setSchoolId(null);
      }
      return data;
    };
    loadData();
  }, [user]);
  console.log({schoolId});
  return schoolId;
}
