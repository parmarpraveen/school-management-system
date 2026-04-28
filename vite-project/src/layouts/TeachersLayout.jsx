import React from "react";
import { Outlet } from "react-router-dom";
import LeftSideMenu from "../components/LeftSideMenu";
import Topbar from "../components/dashboard/Topbar";
function TeachersLayout() {
  return (
    <div>
      <div className="flex m-0 p-0">
        <LeftSideMenu />
        <div className="flex flex-col w-full m-0 p-0">
          {/* <Topbar /> */}
          <Outlet />
        </div>
      </div>
    </div>
  );
}

export default TeachersLayout;
