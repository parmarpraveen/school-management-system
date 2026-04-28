import { useLocation, useNavigate } from "react-router-dom";
import SchoolIcon from "@mui/icons-material/School";
import SupervisorAccountIcon from "@mui/icons-material/SupervisorAccount";
import AssessmentIcon from "@mui/icons-material/Assessment";
import ClassIcon from "@mui/icons-material/Class";
import EventAvailableIcon from "@mui/icons-material/EventAvailable";
import DashboardIcon from "@mui/icons-material/Dashboard";
import Accordion from '@mui/material/Accordion';
import AccordionActions from '@mui/material/AccordionActions';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import ArrowDropDown  from "@mui/icons-material/ArrowDropDown";
function LeftSideNavBar() {
  const navigate = useNavigate();
  const location = useLocation();

  const Button = ({ item, isActive }) => {
    return (
      <button
        onClick={() => navigate(item.path)}
        className={`w-full flex items-center gap-4 px-6 py-3 text-sm font-medium transition-colors duration-200
                    ${
                      isActive
                        ? "bg-indigo-50 text-indigo-600 border-r-4 border-indigo-600"
                        : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                    }`}
      >
        <span
          className={`${
            isActive
              ? "text-indigo-600"
              : "text-gray-400 group-hover:text-gray-500"
          }`}
        >
          {item.icon}
        </span>
        {item.text}
      </button>
    );
  };
  const menuItems = [
    { text: "Dashboard", icon: <DashboardIcon />, path: "/dashboard" },
    { text: "Students", icon: <SchoolIcon />, path: "/students", subitems:[] },
    { text: "Teachers", icon: <SupervisorAccountIcon />, path: "/teachers" },
    { text: "Classes", icon: <ClassIcon />, path: "/classes" },
    { text: "Attendance", icon: <EventAvailableIcon />, path: "/attendance" },
    { text: "Reports", icon: <AssessmentIcon />, path: "/reports" },
  ];
  return (
    <nav className="flex-1 overflow-y-auto py-4">
      <ul className="space-y-1">
        {menuItems.map((item, index) => {
          const isActive = location.pathname === item.path;
          return (
            item.text === "Dashboard" ? (
              <li key={index}>
                <Button item={item} isActive={isActive} />
              </li>
            ) : (
              <Accordion key={index}>
                <AccordionSummary expandIcon={<ArrowDropDown/>}>
                    <div className="flex items-center gap-4 text-sm font-medium">
                        {item.icon}
                        {item.text}
                    </div>
                </AccordionSummary>
                <AccordionDetails>
                    <Button item={item} isActive={isActive} />
                </AccordionDetails>
              </Accordion>
            )
          );
        })}
      </ul>
    </nav>
  );
}

export default LeftSideNavBar;
