import React, { useState } from "react";
import { teachers } from "../java/scipt";

function Teachers() {
  const [selectedDept, setSelectedDept] = useState("All");

  const departments = [
    "All",
    "Sciences",
    "Mathematics",
    "Languages",
    "Arts & Humanities",
    "Commercial"
  ];

  const filteredTeachers =
    selectedDept === "All"
      ? teachers
      : teachers.filter((teacher) => teacher.department === selectedDept);

  return (
    <div className="bg-gray-50 text-gray-800 font-sans m-0 p-0 min-h-screen">
      <header className="bg-slate-900 text-white py-16 px-5 text-center">
        <h1 className="text-4xl md:text-5xl font-bold uppercase tracking-wider mb-3">
          Our Teaching Faculty
        </h1>
        <p className="text-lg text-gray-300 max-w-2xl mx-auto">
          Meet the dedicated educators inspiring academic excellence across every subject and classroom.
        </p>
      </header>

      <main className="max-w-6xl mx-auto py-14 px-5">
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {departments.map((dept) => (
            <button
              key={dept}
              onClick={() => setSelectedDept(dept)}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold transition cursor-pointer ${
                selectedDept === dept
                  ? "bg-blue-700 text-white shadow"
                  : "bg-white text-slate-700 border border-gray-300 hover:bg-gray-100"
              }`}
            >
              {dept}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredTeachers.map((teacher, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-sm hover:shadow-md border border-gray-200 overflow-hidden flex flex-col transition"
            >
              <img
                src={teacher.image}
                alt={teacher.name}
                className="w-full h-56 object-cover bg-gray-200"
              />
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <span className="inline-block text-xs font-bold uppercase tracking-wider text-blue-700 mb-1">
                    {teacher.department}
                  </span>
                  <h2 className="text-lg font-bold text-slate-900 mb-1">
                    {teacher.name}
                  </h2>
                  <p className="text-sm text-gray-600">
                    {teacher.subject}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export default Teachers;
