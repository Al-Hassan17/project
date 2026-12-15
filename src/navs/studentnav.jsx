import React from "react";
import { NavLink } from "react-router-dom";

export default function Studentnav() {
  const linkClasses = ({ isActive }) =>
    `flex items-center rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
      isActive
        ? "bg-blue-900 text-white shadow-sm"
        : "text-blue-100 hover:bg-blue-700/80 hover:text-white"
    }`;

  return (
    <aside className="fixed top-0 left-0 z-40 flex h-screen w-64 flex-col justify-between border-r border-blue-900/60 bg-blue-600/95 px-4 py-6 text-white shadow-xl backdrop-blur-md ">
      <div>
        {/* Brand: Tiny Image + "School Desk" */}
        <NavLink
          to="/home/history"
          className="mb-8 flex items-center gap-3 px-2"
        >
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQoAF3uy5KOmuqFEpAFpaR5WSAXPhX-lwM5JCV0xUDvLA&s=10"
            alt="School Desk Logo"
            className="h-8 w-8 rounded-full object-cover"
          />
          <span className="text-base font-bold tracking-wide text-white">
            School Desk
          </span>
        </NavLink>

        {/* Navigation Links */}
        <nav className="flex flex-col gap-1.5 ">
          <NavLink to="/students/classes" className={linkClasses}>
            School Classes
          </NavLink>
          <NavLink to="/students/grading" className={linkClasses}>
            School Grading
          </NavLink>
          <NavLink to="/students/calendar" className={linkClasses}>
            School Calendar
          </NavLink>
          <NavLink to="/students/timetables" className={linkClasses}>
            School Timetables
          </NavLink>
          <NavLink to="/students/timeperiods" className={linkClasses}>
            School Timeperiods
          </NavLink>
        </nav>
      </div>
    </aside>
  );
}
