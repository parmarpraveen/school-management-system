import React from "react";
import Topbar from "../components/dashboard/Topbar";
import LeftSideMenu from "../components/LeftSideMenu";
import AllStudent from "../components/student/AllStudent";

function Students({user}) {
  return (
    <div className="flex m-0 p-0">
      <LeftSideMenu />
      <div className="flex flex-col w-full m-0 p-0">
        <Topbar />
        <AllStudent user={user} />
      </div>
    </div>
  );
}

export default Students;
