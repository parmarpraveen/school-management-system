import React from "react";
import CountChart from "./CountChart";
import FinanceChart from "./FinanceChart";
import AttendanceChart from "./AttendanceChart";
import Calendar from "./Calendar";
import Events from "./Events";
import Annoucements from "./Annoucements";
import { Card } from "./Card";

const DashMain = () => {
  return (
    <div className="p-4 flex gap-6 flex-col xl:flex-row">
      {/* Left Column */}
      <div className="w-full xl:w-2/3 flex flex-col gap-6">
        <div className="flex gap-4 justify-between flex-wrap">
          <Card
            title="Students"
            body={"100"}
            footer={"10 New"}
            color="bg-indigo-50"
          />
          <Card
            title="Teachers"
            body={"12"}
            footer={"2 New"}
            color="bg-orange-50"
          />
          <Card
            title="Classes"
            body={"6"}
            footer={"1 New"}
            color="bg-yellow-50"
          />
        </div>

        {/* Charts Grid */}
        <div className="flex flex-col gap-6">
          <div className="h-[400px] bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <CountChart />
          </div>
          <div className="h-[400px] bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <FinanceChart />
          </div>
          <div className="h-[400px] bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <AttendanceChart />
          </div>
        </div>
      </div>

      {/* Right Column (Calendar/Events) */}
      <div className="w-full xl:w-1/3 flex flex-col gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <Calendar />
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <Events />
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <Annoucements />
        </div>
      </div>
    </div>
  );
};

export default DashMain;
