import React, { useState } from "react";
import ManageClass from "./ManageClass";
import { Add } from "@mui/icons-material";
import ClassesList from "./ClassesList";
import {useEffect} from "react";
import { addClass, getClasses } from "../../db/classService";

function Classes({ school_id }) {
  const [classes, setClasses] = useState([
    {
      id: 1,
      name: "Grade 10-A",
      classTeacher: "Mr. Smith",
      students: 30,
      subjects: ["Math", "Science"],
    },
    {
      id: 2,
      name: "Grade 11-B",
      classTeacher: "Ms. Johnson",
      students: 25,
      subjects: ["Physics", "Chemistry"],
    },
  ]);
  const [selectedClass, setSelectedClass] = useState(null);

  const [newClassName, setNewClassName] = useState("");

  const handleAddClass = (e) => {
    e.preventDefault();
    if (!newClassName.trim()) return;
    addClass(
      { name: newClassName, class_teacher: null, subjects: [] },
      school_id,
    );
    setClasses([
      ...classes,
      {
        name: newClassName,
        classTeacher: "Not Assigned",
        students: 0,
        subjects: [],
      },
    ]);
    setNewClassName("");
  };

  useEffect(() => {
    const fetchClasses = async () => {
      const classes = await getClasses(school_id);
      setClasses(classes);
    };
    fetchClasses();
  }, [school_id]);

  if (selectedClass) {
    return (
      <ManageClass
        selectedClass={selectedClass}
        setSelectedClass={setSelectedClass}
      />
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-8 mt-4">
      {/* Create New Class Section */}
      <div className="bg-white/90 backdrop-blur-xl shadow-xl rounded-3xl p-6 md:p-10 mb-12 border border-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-50 rounded-full blur-3xl -z-10 opacity-60 translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-50 rounded-full blur-3xl -z-10 opacity-60 -translate-x-1/2 translate-y-1/2"></div>

        <div className="flex items-center mb-8">
          <div className="w-14 h-14 bg-linear-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg transform -rotate-6 mr-6">
            <Add className="text-white w-8 h-8" />
          </div>
          <div>
            <h2 className="text-3xl font-extrabold text-gray-800">
              Establish New Class
            </h2>
            <p className="text-gray-500 mt-1 font-medium">
              Create a new classroom environment to manage students
            </p>
          </div>
        </div>

        <form
          className="flex flex-col md:flex-row gap-5 items-end"
          onSubmit={handleAddClass}
        >
          <div className="flex-1 w-full relative">
            <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">
              Class Designation
            </label>
            <input
              type="text"
              value={newClassName}
              onChange={(e) => setNewClassName(e.target.value)}
              placeholder="e.g. Grade 10-A, Senior High Science"
              className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all shadow-inner text-gray-800 font-medium"
            />
          </div>
          <button
            type="submit"
            className="w-full md:w-auto px-10 py-4 bg-linear-to-r from-indigo-600 to-purple-600 text-white font-bold rounded-2xl shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all active:scale-95"
          >
            Create Class
          </button>
        </form>
      </div>

      {/* Present Classes List */}
      <ClassesList classes={classes} setSelectedClass={setSelectedClass} />
    </div>
  );
}

export default Classes;
