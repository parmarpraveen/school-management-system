import React from "react";
import { signOut } from "../db/authAPI";
import LeftSideMenu from "../components/LeftSideMenu";
import DashMain from "../components/dashboard/DashMain";
import Topbar from "../components/dashboard/Topbar";
import supabase from "../utils/supabase";
import Schoolprofile from "../components/dashboard/Schoolprofile";

function Dashboard({ user }) {
  const [school, setSchool] = React.useState(false);
  async function fetchSchool() {
    const { data, error } = await supabase
      .from("schools")
      .select()
      .eq("user", user.id);
    if (error) {
      console.log(error);
    } else {
      console.log("School data fetched", data);
      console.log("user", user.id);
      setSchool(data[0]);
    }
  }
  React.useEffect(() => {
    fetchSchool();
  }, []);
  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      <LeftSideMenu />
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        <Topbar signOut={signOut} name={school?.name || "School"} />
        {school ? null : <Schoolprofile user_id={user.id} />}
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-50 p-6">
          <DashMain />
        </main>
      </div>
    </div>
  );
}

export default Dashboard;
