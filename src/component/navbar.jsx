import React from "react";
import {Link} from "react-router-dom";
import { CreateContext } from "react";



export default function Navbar() {
  return (
    <header className="fixed top-7 left-0 right-0 z-50 flex justify-center px-4">
      <nav className="flex w-full max-w-3xl items-center justify-between rounded-full border border-blue-900/60 bg-blue-600/95 px-5 py-2.5 text-white shadow-xl backdrop-blur-md">
        {/* Brand: Tiny Image + "School Desk" */}
        <Link to="/" className="flex items-center gap-2.5">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQoAF3uy5KOmuqFEpAFpaR5WSAXPhX-lwM5JCV0xUDvLA&s=10"
            alt="School Desk Logo"
            className="h-7 w-7 rounded-full object-cover"
          />
          <span className="text-sm font-bold tracking-wide text-white sm:text-base">
            School Desk
          </span>
        </Link>

        {/* 4 Simple Links */}
        <div className="flex items-center gap-1 sm:gap-2">
     
          
          
         
          <Link
            to="/home"
            className="rounded-full px-3 py-1.5 text-xs font-medium text-blue-100 transition-colors hover:bg-blue-900 hover:text-white active:bg-blue-700 sm:text-sm"
          >
            About us
          </Link>
          <Link
            to="/parentportal"
            className="rounded-full px-3 py-1.5 text-xs font-medium text-blue-100 transition-colors hover:bg-blue-900 hover:text-white active:bg-blue-700 sm:text-sm"
          >
            Parent Portal
          </Link>
          <Link
            to="/students"
            className="rounded-full px-3 py-1.5 text-xs font-medium text-blue-100 transition-colors hover:bg-blue-900 hover:text-white active:bg-blue-700 sm:text-sm"
          >
            Students
          </Link>
          <Link
             to="/signin"
             className="inline-flex items-center justify-center rounded-xl bg-blue-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-blue-600/25 transition hover:-translate-y-0.5 hover:bg-blue-700"
            >
             Sign In →
            </Link>
        </div>
      </nav>
    </header>
  );
}
