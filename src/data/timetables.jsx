import React, { useState } from "react";
import { classTimetables } from "../java/scipt";

function Timetables() {
  const [selectedGrade, setSelectedGrade] = useState("JSS 1");

  const activeTimetable = classTimetables.find(
    (item) => item.grade === selectedGrade
  );

  return (
    <div className="bg-gray-50 text-gray-800 font-sans m-0 p-0 min-h-screen">
      <header className="bg-slate-900 text-white py-16 px-5 text-center">
        <h1 className="text-4xl md:text-5xl font-bold uppercase tracking-wider mb-3">
          Class Timetables
        </h1>
        <p className="text-lg text-gray-300 max-w-2xl mx-auto">
          Select a grade level below to view the weekly subject schedule.
        </p>
      </header>

      <main className="max-w-6xl mx-auto py-14 px-5">
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {classTimetables.map((item) => (
            <button
              key={item.grade}
              onClick={() => setSelectedGrade(item.grade)}
              className={`px-6 py-2.5 rounded-full text-sm font-bold transition cursor-pointer ${
                selectedGrade === item.grade
                  ? "bg-blue-700 text-white shadow"
                  : "bg-white text-slate-700 border border-gray-300 hover:bg-gray-100"
              }`}
            >
              {item.grade}
            </button>
          ))}
        </div>

        <div className="bg-white rounded-2xl shadow-md border border-gray-200 overflow-hidden">
          <div className="bg-slate-800 text-white px-6 py-4 flex justify-between items-center">
            <h2 className="text-xl font-bold">{activeTimetable.grade} Weekly Timetable</h2>
            <span className="text-xs uppercase tracking-wider text-gray-300">
              Monday - Friday
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-100 text-slate-700 text-xs uppercase tracking-wider border-b border-gray-200">
                  <th className="py-4 px-5 font-bold">Day</th>
                  <th className="py-4 px-5 font-bold">1st</th>
                  <th className="py-4 px-5 font-bold">2nd</th>
                  <th className="py-4 px-5 font-bold">3rd</th>
                  <th className="py-4 px-5 font-bold">4th</th>
                  <th className="py-4 px-5 font-bold">5th</th>
                  <th className="py-4 px-5 font-bold">6th</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 text-sm">
                {activeTimetable.schedule.map((row, index) => (
                  <tr key={index} className="hover:bg-gray-50 transition">
                    <td className="py-4 px-5 font-bold text-slate-900 whitespace-nowrap">
                      {row.day}
                    </td>
                    {row.periods.map((subject, subIndex) => (
                      <td
                        key={subIndex}
                        className="py-4 px-5 text-gray-700 whitespace-nowrap"
                      >
                        <span className="px-3 py-1 rounded-md bg-slate-100 text-slate-800 font-medium">
                          {subject}
                        </span>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Timetables;
