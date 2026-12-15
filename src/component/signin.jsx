import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function SignIn() {
  const [isSignUp, setIsSignUp] = useState(false); // false = Sign In, true = Create Account
  const [role, setRole] = useState("student"); // "student" or "parent"
  const [fullName, setFullName] = useState("");
  const [idOrEmail, setIdOrEmail] = useState("");
  const [schoolCode, setSchoolCode] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!idOrEmail.trim() || !password.trim()) {
      setError("Please fill in all required fields.");
      return;
    }

    if (isSignUp && (!fullName.trim() || !schoolCode.trim())) {
      setError("Please enter your full name and School Registration Code.");
      return;
    }

    setError("");

    // Redirect based on selected portal
    if (role === "student") {
      navigate("/students/classes");
    } else {
      navigate("/parentportal");
    }
  };

  return (
    <div className="flex min-h-[85vh] items-center justify-center px-4 py-10">
      <div className="w-full max-w-md rounded-3xl border border-blue-600/15 bg-white p-8 text-blue-600 shadow-2xl sm:p-10">
        {/* Header */}
        <div className="text-center">
          <Link
            to="/"
            className="inline-block rounded-full bg-blue-600 px-4 py-1 text-xs font-bold tracking-wider text-white uppercase"
          >
            School Desk
          </Link>
          <h1 className="mt-4 text-2xl font-extrabold tracking-tight text-blue-600 sm:text-3xl">
            {isSignUp ? "Create Portal Account" : "Portal Sign In"}
          </h1>
          <p className="mt-1.5 text-sm text-blue-600/75">
            {isSignUp
              ? "Register your Student or Parent account with your school code."
              : "Select your portal and enter your credentials to continue."}
          </p>
        </div>

        {/* Role Switcher Tabs (Student vs Parent) */}
        <div className="mt-7 grid grid-cols-2 rounded-xl border border-blue-600/20 bg-blue-600/5 p-1">
          <button
            type="button"
            onClick={() => setRole("student")}
            className={`rounded-lg py-2 text-xs font-bold tracking-wide uppercase transition ${
              role === "student"
                ? "bg-blue-600 text-white shadow-sm"
                : "text-blue-600 hover:bg-blue-600/10"
            }`}
          >
            Student
          </button>
          <button
            type="button"
            onClick={() => setRole("parent")}
            className={`rounded-lg py-2 text-xs font-bold tracking-wide uppercase transition ${
              role === "parent"
                ? "bg-blue-600 text-white shadow-sm"
                : "text-blue-600 hover:bg-blue-600/10"
            }`}
          >
            Parent
          </button>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="mt-5 rounded-xl border border-blue-600 bg-blue-600/10 px-4 py-3 text-xs font-semibold text-blue-600">
            {error}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          {/* Extra Fields for New Accounts */}
          {isSignUp && (
            <>
              <div>
                <label className="mb-1.5 block text-xs font-bold tracking-wider uppercase">
                  Full Name
                </label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g. Chinedu Okafor"
                  className="w-full rounded-xl border-2 border-blue-600/20 bg-white px-4 py-3 text-sm text-blue-600 placeholder-blue-600/40 transition focus:border-blue-600 focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold tracking-wider uppercase">
                  {role === "student"
                    ? "Admission / Registration Code"
                    : "Student Linkage ID"}
                </label>
                <input
                  type="text"
                  value={schoolCode}
                  onChange={(e) => setSchoolCode(e.target.value)}
                  placeholder={
                    role === "student"
                      ? "Issued by school admin (e.g. SD-9921)"
                      : "Enter your child's Student ID"
                  }
                  className="w-full rounded-xl border-2 border-blue-600/20 bg-white px-4 py-3 text-sm text-blue-600 placeholder-blue-600/40 transition focus:border-blue-600 focus:outline-none"
                />
              </div>
            </>
          )}

          <div>
            <label className="mb-1.5 block text-xs font-bold tracking-wider uppercase">
              {role === "student" ? "Student ID or Email" : "Parent Email"}
            </label>
            <input
              type="text"
              value={idOrEmail}
              onChange={(e) => setIdOrEmail(e.target.value)}
              placeholder={
                role === "student"
                  ? "e.g. STD-2026-041 or student@schooldesk.edu"
                  : "e.g. parent@example.com"
              }
              className="w-full rounded-xl border-2 border-blue-600/20 bg-white px-4 py-3 text-sm text-blue-600 placeholder-blue-600/40 transition focus:border-blue-600 focus:outline-none"
            />
          </div>

          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <label className="text-xs font-bold tracking-wider uppercase">
                Password
              </label>
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="text-xs font-semibold text-blue-600/75 underline hover:text-blue-600"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full rounded-xl border-2 border-blue-600/20 bg-white px-4 py-3 text-sm text-blue-600 placeholder-blue-600/40 transition focus:border-blue-600 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-blue-600 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-600/25 transition hover:-translate-y-0.5 hover:bg-blue-700"
          >
            {isSignUp
              ? `Create ${role === "student" ? "Student" : "Parent"} Account →`
              : `Sign In to ${role === "student" ? "Student" : "Parent"} Portal →`}
          </button>
        </form>

        {/* Toggle Between Sign In & Create Account */}
        <div className="mt-6 border-t border-blue-600/10 pt-5 text-center">
          <p className="text-xs text-blue-600/80">
            {isSignUp ? "Already have an account?" : "Don't have an account?"}{" "}
            <button
              type="button"
              onClick={() => {
                setIsSignUp(!isSignUp);
                setError("");
              }}
              className="font-bold text-blue-600 underline hover:text-blue-800"
            >
              {isSignUp ? "Sign In" : "Create Account"}
            </button>
          </p>

          <Link
            to="/"
            className="mt-4 inline-block text-xs font-semibold text-blue-600/70 hover:text-blue-600 hover:underline"
          >
            ← Back to School Desk Home
          </Link>
        </div>
      </div>
    </div>
  );
}
