import React from "react";
import { schoolClasses } from "../java/scipt";

function Classes() {
  return (
    <div className="bg-gray-50 text-gray-800 font-sans m-0 p-0 min-h-screen">
      <header className="bg-slate-900 text-white py-16 px-5 text-center">
        <h1 className="text-4xl md:text-5xl font-bold uppercase tracking-wider mb-3">
          Our Classes
        </h1>
        <p className="text-lg text-gray-300 max-w-xl mx-auto">
          Structured learning arms across Junior and Senior Secondary levels.
        </p>
      </header>

      <main className="max-w-5xl mx-auto py-14 px-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {schoolClasses.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-sm hover:shadow-md border border-gray-200 p-6 transition"
            >
              <span className="text-xs font-bold uppercase tracking-wider text-blue-700">
                {item.level}
              </span>
              <h2 className="text-2xl font-bold text-slate-900 mt-1 mb-4">
                {item.grade}
              </h2>

              <div className="flex flex-wrap gap-2">
                {item.branches.map((branch, branchIndex) => (
                  <span
                    key={branchIndex}
                    className="px-3.5 py-1.5 rounded-lg bg-slate-100 text-slate-800 text-sm font-semibold"
                  >
                    {branch}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export default Classes;
