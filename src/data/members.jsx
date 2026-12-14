import React from "react";
import { leaders } from "../java/scipt";

function Members() {
  return (
    <div className="bg-black text-gray-800 font-sans m-0 p-0 min-h-screen">
      <header className="bg-slate-900 text-white py-16 px-5 text-center">
        <h1 className="text-4xl md:text-5xl font-bold uppercase tracking-wider mb-3">
          School Leadership & Administration
        </h1>
        <p className="text-lg text-gray-300 max-w-2xl mx-auto">
          Meet the visionary leaders and department heads guiding our institution from its founding to the present day.
        </p>
      </header>

      <main className="max-w-6xl mx-auto py-16 px-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {leaders.map((person, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-200 flex flex-col"
            >
              <img
                src={person.image}
                alt={person.name}
                className="w-full h-64 object-cover bg-gray-200"
              />
              <div className="p-6 flex-1 flex flex-col">
                <span className="text-xs font-bold uppercase tracking-wider text-blue-700 mb-1">
                  {person.role}
                </span>
                <h2 className="text-xl font-bold text-slate-900 mb-1">
                  {person.name}
                </h2>
                <p className="text-sm text-gray-500 mb-4">
                  {person.tenure}
                </p>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {person.bio}
                </p>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export default Members;
