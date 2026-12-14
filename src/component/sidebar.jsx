import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);

  // Close sidebar when pressing the Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <>
      {/* Fixed div button to open the sidebar (stays put while scrolling) */}
      <div
        onClick={() => setIsOpen(true)}
        className="fixed top-5 left-5 z-60 cursor-pointer select-none rounded-lg bg-blue-600 px-4 py-2.5 text-white shadow-md hover:bg-slate-800"
      >
        &#9776; Menu
      </div>

      {/* Dark backdrop overlay (clicking anywhere outside closes the sidebar) */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm transition-opacity"
        />
      )}

      {/* Fixed sidebar nav */}
      <nav
        className={`fixed top-0 left-0 z-50 flex h-screen w-64 flex-col bg-blue-600 text-white shadow-2xl transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Easy-to-click close div at the top */}
        <div
          onClick={() => setIsOpen(false)}
          className="flex cursor-pointer select-none items-center justify-end border-b border-slate-800 px-6 py-4 text-lg font-medium text-slate-300 hover:text-red-400"
        >
          &times; Close
        </div>

        {/* Navigation links */}
        <div className="flex flex-col space-y-1 p-4">
          <div className="mb-4 flex flex-row items-center gap-2">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQoAF3uy5KOmuqFEpAFpaR5WSAXPhX-lwM5JCV0xUDvLA&s=10" alt="School Desk"    className="h-7 w-7 rounded-full object-cover"/>
            <span className="text-lg font-semibold text-slate-200">School Desk</span>
          </div>
          <hr />
          <Link
            to="/"
             onClick={() => setIsOpen(false)}
            className="rounded-md px-4 py-3 text-base text-slate-200 hover:bg-slate-800 hover:text-white"
          >
            Home
          </Link>
          <Link
            to="/parentportal"
            onClick={() => setIsOpen(false)}
            className="rounded-md px-4 py-3 text-base text-slate-200 hover:bg-slate-800 hover:text-white"
          >
            Parent Portal
          </Link>
          <Link
            to="/collections"
            onClick={() => setIsOpen(false)}
            className="rounded-md px-4 py-3 text-base text-slate-200 hover:bg-slate-800 hover:text-white"
          >
            Collections
          </Link>
          <Link
            to="/students"
            onClick={() => setIsOpen(false)}
            className="rounded-md px-4 py-3 text-base text-slate-200 hover:bg-slate-800 hover:text-white"
          >
            Students
          </Link>
        </div>
      </nav>
    </>
  );
}
