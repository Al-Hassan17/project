import React, { useState } from "react";
import { schoolTimeSlots } from "../java/scipt";

function Timeperiod() {
  const [selectedDayIndex, setSelectedDayIndex] = useState(0);

  const currentDay = schoolTimeSlots[selectedDayIndex];

  const getBadgeStyle = (type) => {
    switch (type) {
      case "Break Time":
        return "bg-amber-100 text-amber-800";
      case "Class Time":
        return "bg-blue-100 text-blue-800";
      default:
        return "bg-slate-200 text-slate-800";
    }
  };

  return (
    <div className="bg-black text-gray-800 font-sans m-0 p-0 min-h-screen">
      <header className="bg-slate-900 text-white py-16 px-5 text-center">
        <h1 className="text-4xl md:text-5xl font-bold uppercase tracking-wider mb-3">
          School & Break Times
        </h1>
        <p className="text-lg text-gray-300 max-w-2xl mx-auto">
          Daily hours for class blocks, short break, lunch break, and dismissal.
        </p>
      </header>

      <main className="max-w-4xl mx-auto py-14 px-5">
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {schoolTimeSlots.map((item, index) => (
            <button
              key={item.dayType}
              onClick={() => setSelectedDayIndex(index)}
              className={`px-6 py-3 rounded-full text-sm font-semibold transition cursor-pointer ${
                selectedDayIndex === index
                  ? "bg-blue-700 text-white shadow"
                  : "bg-white text-slate-700 border border-gray-300 hover:bg-gray-100"
              }`}
            >
              {item.dayType}
            </button>
          ))}
        </div>

        <div className="bg-white rounded-2xl shadow-md border border-gray-200 overflow-hidden">
          <div className="bg-slate-800 text-white px-6 py-4">
            <h2 className="text-xl font-bold">{currentDay.dayType}</h2>
          </div>

          <div className="divide-y divide-gray-200">
            {currentDay.slots.map((slot, index) => (
              <div
                key={index}
                className="px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-gray-50 transition"
              >
                <span className="text-lg font-bold text-slate-900">
                  {slot.time}
                </span>

                <span className="text-sm font-medium text-gray-600 flex-1 sm:ml-6">
                  {slot.label}
                </span>

                <span
                  className={`inline-block w-fit text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full ${getBadgeStyle(
                    slot.type
                  )}`}
                >
                  {slot.type}
                </span>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}

export default Timeperiod;
