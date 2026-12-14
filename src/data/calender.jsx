import React, { useState } from "react";
import { calendarTerms } from "../java/scipt";

function Calendar() {
  const [activeTermIndex, setActiveTermIndex] = useState(0);

  const currentTerm = calendarTerms[activeTermIndex];

  const getBadgeStyle = (category) => {
    switch (category) {
      case "Exams":
        return "bg-red-100 text-red-700";
      case "Holiday":
        return "bg-green-100 text-green-700";
      case "Event":
        return "bg-purple-100 text-purple-700";
      default:
        return "bg-blue-100 text-blue-700";
    }
  };

  return (
    <div className="bg-black text-gray-800 font-sans m-0 p-0 min-h-screen">
      <header className="bg-slate-900 text-white py-16 px-5 text-center">
        <h1 className="text-4xl md:text-5xl font-bold uppercase tracking-wider mb-3">
          Academic Calendar
        </h1>
        <p className="text-lg text-gray-300 max-w-2xl mx-auto">
          Stay informed on resumption dates, mid-term breaks, examination schedules, and key school events.
        </p>
      </header>

      <main className="max-w-5xl mx-auto py-14 px-5">
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {calendarTerms.map((item, index) => (
            <button
              key={item.term}
              onClick={() => setActiveTermIndex(index)}
              className={`px-6 py-3 rounded-full text-sm font-semibold transition cursor-pointer ${
                activeTermIndex === index
                  ? "bg-blue-700 text-white shadow"
                  : "bg-white text-slate-700 border border-gray-300 hover:bg-gray-100"
              }`}
            >
              {item.term}
            </button>
          ))}
        </div>

        <div className="bg-white rounded-2xl shadow-md border border-gray-200 overflow-hidden">
          <div className="bg-slate-800 text-white px-6 py-5 flex flex-wrap justify-between items-center gap-2">
            <h2 className="text-2xl font-bold">{currentTerm.term} Schedule</h2>
            <span className="text-sm text-gray-300 font-medium">
              {currentTerm.session}
            </span>
          </div>

          <div className="divide-y divide-gray-200">
            {currentTerm.events.map((event, index) => (
              <div
                key={index}
                className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-gray-50 transition"
              >
                <div className="md:w-56 shrink-0">
                  <p className="text-base font-bold text-slate-900">
                    {event.date}
                  </p>
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 mt-0.5">
                    {event.day}
                  </p>
                </div>

                <div className="flex-1">
                  <h3 className="text-lg font-bold text-slate-900 mb-1">
                    {event.title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {event.description}
                  </p>
                </div>

                <div className="shrink-0">
                  <span
                    className={`inline-block text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-full ${getBadgeStyle(
                      event.category
                    )}`}
                  >
                    {event.category}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}

export default Calendar;
