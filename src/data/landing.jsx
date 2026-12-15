import React from "react";
import { Link } from "react-router-dom";

export default function Landing() {
  return (
    <div className="min-h-screen rounded-3xl bg-white text-blue-600 shadow-xl">
      {/* Hero Section */}
      <section className="px-6 pt-16 pb-20 sm:px-12 lg:px-16">
        <div className="mx-auto max-w-5xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-600/20 bg-blue-600/5 px-4 py-1.5 text-xs font-semibold tracking-wider uppercase">
            <span className="h-2 w-2 rounded-full bg-blue-600"></span>
            Welcome to School Desk
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight text-blue-600 sm:text-6xl">
            Everything Your School Needs,{" "}
            <span className="underline decoration-blue-600/30 underline-offset-8">
              In One Place.
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-blue-600/80 sm:text-lg">
            School Desk connects students, parents, and faculty through a fast,
            organized digital workspace. Track grades, view class timetables,
            and stay updated with campus announcements effortlessly.
          </p>

          {/* Action Buttons linked to your routes */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/students"
              className="rounded-xl bg-blue-600 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition hover:-translate-y-0.5 hover:bg-blue-700"
            >
              Enter Student Portal
            </Link>
            <Link
              to="/parentportal"
              className="rounded-xl border-2 border-blue-600 bg-white px-7 py-3.5 text-sm font-semibold text-blue-600 transition hover:-translate-y-0.5 hover:bg-blue-600 hover:text-white"
            >
              Parent Portal
            </Link>
          </div>
        </div>

        {/* Clean Typographic Stats Banner (No images) */}
        <div className="mx-auto mt-16 grid max-w-4xl grid-cols-1 gap-4 rounded-2xl bg-blue-600 p-8 text-white shadow-xl sm:grid-cols-3">
          <div className="text-center sm:border-r sm:border-white/20">
            <p className="text-3xl font-extrabold tracking-tight">100%</p>
            <p className="mt-1 text-xs font-medium tracking-wider text-white/80 uppercase">
              Digital Timetables
            </p>
          </div>
          <div className="text-center sm:border-r sm:border-white/20">
            <p className="text-3xl font-extrabold tracking-tight">24/7</p>
            <p className="mt-1 text-xs font-medium tracking-wider text-white/80 uppercase">
              Parent & Student Access
            </p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-extrabold tracking-tight">Real-Time</p>
            <p className="mt-1 text-xs font-medium tracking-wider text-white/80 uppercase">
              Grading & Academic Calendar
            </p>
          </div>
        </div>
      </section>

      {/* Feature Cards Section */}
      <section className="border-t border-blue-600/10 px-6 py-16 sm:px-12 lg:px-16">
        <div className="mx-auto max-w-5xl">
          <div className="mb-12 text-center">
            <h2 className="text-2xl font-bold tracking-tight text-blue-600 sm:text-3xl">
              Explore School Desk Portals
            </h2>
            <p className="mt-2 text-sm text-blue-600/75">
              Jump directly into the tools built for your daily school routine.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {/* Card 1 */}
            <Link
              to="/students/classes"
              className="group flex flex-col justify-between rounded-2xl border-2 border-blue-600/15 bg-white p-7 transition hover:border-blue-600 hover:bg-blue-600 hover:text-white"
            >
              <div>
                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-lg font-bold text-white transition group-hover:bg-white group-hover:text-blue-600">
                  01
                </div>
                <h3 className="text-lg font-bold">Classes & Timetables</h3>
                <p className="mt-2 text-sm leading-relaxed opacity-80">
                  View daily class schedules, assigned subjects, and exact
                  timeperiods without missing a session.
                </p>
              </div>
              <span className="mt-6 inline-block text-xs font-bold tracking-wider uppercase">
                View Schedule →
              </span>
            </Link>

            {/* Card 2 */}
            <Link
              to="/students/grading"
              className="group flex flex-col justify-between rounded-2xl border-2 border-blue-600/15 bg-white p-7 transition hover:border-blue-600 hover:bg-blue-600 hover:text-white"
            >
              <div>
                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-lg font-bold text-white transition group-hover:bg-white group-hover:text-blue-600">
                  02
                </div>
                <h3 className="text-lg font-bold">Academic Grading</h3>
                <p className="mt-2 text-sm leading-relaxed opacity-80">
                  Monitor term results, assessment scores, and academic
                  progress in a clear, structured layout.
                </p>
              </div>
              <span className="mt-6 inline-block text-xs font-bold tracking-wider uppercase">
                Check Grades →
              </span>
            </Link>

            {/* Card 3 */}
            <Link
              to="/home/history"
              className="group flex flex-col justify-between rounded-2xl border-2 border-blue-600/15 bg-white p-7 transition hover:border-blue-600 hover:bg-blue-600 hover:text-white"
            >
              <div>
                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-lg font-bold text-white transition group-hover:bg-white group-hover:text-blue-600">
                  03
                </div>
                <h3 className="text-lg font-bold">Campus & History</h3>
                <p className="mt-2 text-sm leading-relaxed opacity-80">
                  Learn about our school heritage, faculty members, and the
                  official academic calendar.
                </p>
              </div>
              <span className="mt-6 inline-block text-xs font-bold tracking-wider uppercase">
                Explore Campus Information →
              </span>
            </Link>
          </div>
        </div>
      </section>

      <footer className="mt-16 rounded-t-3xl bg-blue-600 px-6 py-12 text-white shadow-xl sm:px-12">
           <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 border-b border-white/20 pb-8 sm:grid-cols-3">
             {/* Column 1: School Brand */}
             <div>
               <h3 className="text-lg font-extrabold tracking-wide">School Desk</h3>
               <p className="mt-2 text-xs leading-relaxed text-white/80">
                 Empowering students, parents, and educators with a clear, reliable
                 digital learning experience.
               </p>
             </div>
     
             {/* Column 2: Quick Links */}
             <div>
               <h4 className="text-xs font-bold tracking-wider uppercase text-white/90">
                 Quick Links
               </h4>
               <ul className="mt-3 space-y-2 text-xs text-white/80">
                 <li>
                   <Link to="/" className="hover:text-white hover:underline">
                     Home
                   </Link>
                 </li>
                 <li>
                   <Link
                     to="/home/history"
                     className="hover:text-white hover:underline"
                   >
                     School History
                   </Link>
                 </li>
                 <li>
                   <Link
                     to="/parentportal"
                     className="hover:text-white hover:underline"
                   >
                     Admissions &amp; Parent Portal
                   </Link>
                 </li>
                 <li>
                   <Link to="/signin" className="hover:text-white hover:underline">
                     Portal Sign In
                   </Link>
                 </li>
               </ul>
             </div>
     
             {/* Column 3: Contact & Address */}
             <div>
               <h4 className="text-xs font-bold tracking-wider uppercase text-white/90">
                 Contact &amp; Campus
               </h4>
               <ul className="mt-3 space-y-2 text-xs text-white/80">
                 <li>14 Admin road , Ilorin ,Kwara</li>
                 <li>+234 803 000 0000</li>
                 <li>info@schooldesk.edu.ng</li>
                 <li>Mon – Fri: 7:30 AM – 4:00 PM</li>
               </ul>
             </div>
           </div>
     
           {/* Bottom Copyright */}
           <div className="mx-auto mt-6 flex max-w-6xl flex-col items-center justify-between gap-2 text-xs text-white/75 sm:flex-row">
             <p>&copy; {new Date().getFullYear()} School Desk. All rights reserved.</p>
             <p>Building the leaders of tomorrow</p>
           </div>
         </footer>
    </div>
  );
}
