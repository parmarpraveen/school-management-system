import React from 'react'
import {
  School,
  Subject,
  Groups,
  AssignmentInd,
} from "@mui/icons-material";

function ClassesList({classes,setSelectedClass}) {
  return (
    <div>
        <div className="flex items-center justify-between mb-8">
        <h2 className="text-3xl font-extrabold text-gray-800">
          Active Classes Overview
        </h2>
        <span className="bg-indigo-100 text-indigo-800 px-4 py-1.5 rounded-full font-bold text-sm shadow-sm">
          {classes.length} Total
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {classes.map((cls,i) => (
          <div
            key={i}
            className="group bg-white rounded-3xl p-8 border border-gray-100 shadow-md hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-linear-to-br from-indigo-50 to-purple-50 rounded-bl-full -z-10 group-hover:scale-110 transition-transform"></div>

            <div className="flex justify-between items-start mb-6">
              <h3 className="text-2xl font-bold text-gray-800 group-hover:text-indigo-600 transition-colors">
                {cls.name}
              </h3>
              <span className="bg-emerald-100 text-emerald-700 text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                Active
              </span>
            </div>

            <div className="space-y-4 mb-8">
              <div className="flex items-center text-gray-600">
                <AssignmentInd
                  className="mr-3 text-indigo-400"
                  fontSize="small"
                />
                <span className="font-medium text-gray-900 mr-2">Teacher:</span>{" "}
                {cls.classTeacher}
              </div>
              <div className="flex items-center text-gray-600">
                <Groups className="mr-3 text-green-400" fontSize="small" />
                <span className="font-medium text-gray-900 mr-2">
                  Students:
                </span>{" "}
                {cls.students}
              </div>
              <div className="flex items-center text-gray-600">
                <Subject className="mr-3 text-purple-400" fontSize="small" />
                <span className="font-medium text-gray-900 mr-2">
                  Subjects:
                </span>{" "}
                {cls.subjects.length}
              </div>
            </div>

            <button
              onClick={() => setSelectedClass(cls)}
              className="w-full text-center px-4 py-3 bg-gray-50 text-indigo-600 border border-indigo-100 font-bold rounded-xl group-hover:bg-indigo-600 group-hover:text-white transition-all shadow-sm"
            >
              Manage Environment
            </button>
          </div>
        ))}

        {classes.length === 0 && (
          <div className="col-span-full text-center py-20 bg-white rounded-3xl border-2 border-dashed border-gray-200 text-gray-500 flex flex-col items-center shadow-sm">
            <School className="w-16 h-16 text-gray-300 mb-4" />
            <p className="text-xl font-semibold text-gray-600">
              No classes found
            </p>
            <p className="mt-2 text-gray-400">
              Create a new class above to get started!
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export default ClassesList