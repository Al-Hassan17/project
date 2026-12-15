import { useState } from "react";
import { Link } from "react-router-dom";
import PayNowDrawer from "../data/paynowdrawer";

export default function ParentPortal() {
  const [step, setStep] = useState(1); // 1: Pay Fee | 2: Pupil Form | 3: Assessment
  const [isPayOpen, setIsPayOpen] = useState(false);

  // Step 1 Form Data
  const [pupilName, setPupilName] = useState("");
  const [classApplying, setClassApplying] = useState("Primary 4");
  const [guardianName, setGuardianName] = useState("");
  const [parentEmail, setParentEmail] = useState("");
  const [parentPhone, setParentPhone] = useState("");

  // Step 2 Form Data
  const [dob, setDob] = useState("");
  const [gender, setGender] = useState("Female");
  const [previousSchool, setPreviousSchool] = useState("");
  const [address, setAddress] = useState("");

  const handleStep1Submit = (e) => {
    e.preventDefault();
    if (!pupilName.trim() || !guardianName.trim()) return;
    setIsPayOpen(true);
  };

  const handleDrawerClose = () => {
    setIsPayOpen(false);
    // Unlock Step 2 after paying/closing the drawer
    if (pupilName.trim() && guardianName.trim()) {
      setStep(2);
    }
  };

  const handleStep2Submit = (e) => {
    e.preventDefault();
    setStep(3);
  };

  return (
    <div className="mx-auto max-w-6xl rounded-3xl bg-white p-6 text-blue-600 shadow-2xl sm:p-10">
      {/* Top Bar */}
      <div className="flex items-center justify-between border-b border-blue-600/15 pb-5">
        <Link to="/" className="text-lg font-extrabold tracking-tight text-blue-600">
          School Desk
        </Link>
        <Link
          to="/signin"
          className="rounded-xl border-2 border-blue-600 px-4 py-2 text-xs font-bold text-blue-600 transition hover:bg-blue-600 hover:text-white"
        >
          Portal sign in
        </Link>
      </div>

      {/* Page Title */}
      <div className="mt-8">
        <h1 className="text-3xl font-extrabold tracking-tight text-blue-600 sm:text-4xl">
          Admission Application
        </h1>
        <p className="mt-2 text-sm text-blue-600/75">
          Official admissions for School Desk. Complete the online procedure below.
        </p>
      </div>

      {/* Horizontal 3-Step Progress Tracker */}
      <div className="mt-8 grid grid-cols-1 gap-4 rounded-2xl border border-blue-600/15 bg-blue-600/5 p-4 sm:grid-cols-3">
        {/* Step 1 Pill */}
        <div className="flex items-center gap-3">
          <div
            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-extrabold ${
              step >= 1
                ? "bg-blue-600 text-white"
                : "border border-blue-600/30 bg-white text-blue-600"
            }`}
          >
            {step > 1 ? "✓" : "1"}
          </div>
          <div>
            <p className="text-[10px] font-bold tracking-wider text-blue-600/60 uppercase">
              STEP 1
            </p>
            <p className="text-xs font-bold text-blue-600">
              Pay Application Fee (₦5,000)
            </p>
          </div>
        </div>

        {/* Step 2 Pill */}
        <div className="flex items-center gap-3">
          <div
            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-extrabold ${
              step >= 2
                ? "bg-blue-600 text-white"
                : "border border-blue-600/30 bg-white text-blue-600/60"
            }`}
          >
            {step > 2 ? "✓" : step === 2 ? "2" : "🔒"}
          </div>
          <div>
            <p className="text-[10px] font-bold tracking-wider text-blue-600/60 uppercase">
              STEP 2
            </p>
            <p
              className={`text-xs font-bold ${
                step >= 2 ? "text-blue-600" : "text-blue-600/60"
              }`}
            >
              Complete Pupil Form
            </p>
          </div>
        </div>

        {/* Step 3 Pill */}
        <div className="flex items-center gap-3">
          <div
            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-extrabold ${
              step === 3
                ? "bg-blue-600 text-white"
                : "border border-blue-600/30 bg-white text-blue-600/60"
            }`}
          >
            3
          </div>
          <div>
            <p className="text-[10px] font-bold tracking-wider text-blue-600/60 uppercase">
              STEP 3
            </p>
            <p
              className={`text-xs font-bold ${
                step === 3 ? "text-blue-600" : "text-blue-600/60"
              }`}
            >
              Entrance Assessment
            </p>
          </div>
        </div>
      </div>

      {/* Main 2-Column Layout */}
      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left Column: Admission Requirements */}
        <div className="space-y-4 lg:col-span-5">
          <div>
            <h2 className="text-xl font-extrabold text-blue-600">
              Admission Requirements
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-blue-600/75">
              In line with school policy, candidates must pay the ₦5,000
              application fee to unlock and submit the official form.
            </p>
          </div>

          <details
            className={`rounded-2xl border-l-4 p-4 transition ${
              step === 1
                ? "border-blue-600 bg-blue-600/5"
                : "border-blue-600/30 bg-white"
            }`}
          >
            <summary className="text-xs font-extrabold text-blue-600">
              Step 1: Application Fee (₦5,000)
            </summary>
            <p className="mt-1 text-xs leading-relaxed text-blue-600/75">
              Paid securely via card, bank transfer, or USSD. This confirms
              your intent to sit the entrance assessment.
            </p>
          </details>

          <details
            className={`rounded-2xl border-l-4 p-4 transition ${
              step === 2
                ? "border-blue-600 bg-blue-600/5"
                : "border-blue-600/30 bg-white"
            }`}
          >
            <summary className="text-xs font-extrabold text-blue-600">
              Step 2: Pupil & Guardian Biodata
            </summary>
            <p className="mt-1 text-xs leading-relaxed text-blue-600/75">
              Once payment is verified, fill in the pupil's date of birth,
              previous school record, and home address.
            </p>
          </details>

          <details
            className={`rounded-2xl border-l-4 p-4 transition ${
              step === 3
                ? "border-blue-600 bg-blue-600/5"
                : "border-blue-600/30 bg-white"
            }`}
          >
            <summary className="text-xs font-extrabold text-blue-600">
              Step 3: Entrance Assessment Slip
            </summary>
            <p className="mt-1 text-xs leading-relaxed text-blue-600/75">
              Print your examination slip and report to the School Desk campus
              on your scheduled screening date.
            </p>
          </details>
        </div>

        {/* Right Column: Interactive Step Card */}
        <div className="lg:col-span-7">
          {/* STEP 1 CARD */}
          {step === 1 && (
            <div className="rounded-2xl border-2 border-blue-600/15 bg-white p-6 shadow-sm sm:p-8">
              <div className="flex items-start gap-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-600 text-xs font-bold text-white">
                  1
                </span>
                <div>
                  <h3 className="text-base font-extrabold text-blue-600">
                    Step 1: Pay Application Fee (₦5,000)      +
                  </h3>
                  <p className="mt-0.5 text-xs text-blue-600/75">
                    Required first before applying. Pay online to unlock the
                    pupil form.
                  </p>
                </div>
              </div>

              <form onSubmit={handleStep1Submit} className="mt-6 space-y-4">
                <div>
                  <label className="block text-xs font-bold">
                    Pupil Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={pupilName}
                    onChange={(e) => setPupilName(e.target.value)}
                    placeholder="e.g. Abemola lukman"
                    className="mt-1 w-full rounded-xl border border-blue-600/25 px-3.5 py-2.5 text-sm text-blue-600 placeholder-blue-600/40 focus:border-blue-600 focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-bold">
                      Class Applying For *
                    </label>
                    <select
                      value={classApplying}
                      onChange={(e) => setClassApplying(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-blue-600/25 bg-white px-3.5 py-2.5 text-sm font-semibold text-blue-600 focus:border-blue-600 focus:outline-none"
                    >
                      <option>Primary 1</option>
                      <option>Primary 2</option>
                      <option>Primary 3</option>
                      <option>Primary 4</option>
                      <option>Primary 5</option>
                      <option>JSS 1</option>
                      <option>JSS 2</option>
                      <option>SS 1</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold">
                      Parent / Guardian Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={guardianName}
                      onChange={(e) => setGuardianName(e.target.value)}
                      placeholder="e.g. Mr. Hassan Hassan"
                      className="mt-1 w-full rounded-xl border border-blue-600/25 px-3.5 py-2.5 text-sm text-blue-600 placeholder-blue-600/40 focus:border-blue-600 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-bold">
                      Parent Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={parentEmail}
                      onChange={(e) => setParentEmail(e.target.value)}
                      placeholder="parent@example.com"
                      className="mt-1 w-full rounded-xl border border-blue-600/25 px-3.5 py-2.5 text-sm text-blue-600 placeholder-blue-600/40 focus:border-blue-600 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold">
                      Parent Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={parentPhone}
                      onChange={(e) => setParentPhone(e.target.value)}
                      placeholder="0803 000 0000"
                      className="mt-1 w-full rounded-xl border border-blue-600/25 px-3.5 py-2.5 text-sm text-blue-600 placeholder-blue-600/40 focus:border-blue-600 focus:outline-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="mt-2 w-full rounded-xl bg-blue-600 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-600/25 transition hover:bg-blue-700"
                >
                  Proceed to Pay ₦5,000 →
                </button>
              </form>
            </div>
          )}
          {/* STEP 2 CARD (Unlocked after payment) */}
          {step === 2 && (
            <div className="rounded-2xl border-2 border-blue-600/15 bg-white p-6 shadow-sm sm:p-8">
              <div className="flex items-start gap-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-600 text-xs font-bold text-white">
                  2
                </span>
                <div>
                  <h3 className="text-base font-extrabold text-blue-600">
                    Step 2: Complete Pupil Form
                  </h3>
                  <p className="mt-0.5 text-xs text-blue-600/75">
                    Application fee verified for{" "}
                    <span className="font-bold">{pupilName}</span> (
                    {classApplying}).
                  </p>
                </div>
              </div>

              <form onSubmit={handleStep2Submit} className="mt-6 space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-bold">
                      Date of Birth *
                    </label>
                    <input
                      type="date"
                      required
                      value={dob}
                      onChange={(e) => setDob(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-blue-600/25 px-3.5 py-2.5 text-sm text-blue-600 focus:border-blue-600 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold">Gender *</label>
                    <select
                      value={gender}
                      onChange={(e) => setGender(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-blue-600/25 bg-white px-3.5 py-2.5 text-sm font-semibold text-blue-600 focus:border-blue-600 focus:outline-none"
                    >
                      <option>Female</option>
                      <option>Male</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold">
                    Previous School Attended *
                  </label>
                  <input
                    type="text"
                    required
                    value={previousSchool}
                    onChange={(e) => setPreviousSchool(e.target.value)}
                    placeholder="e.g. St. Mary's Nursery & Primary School"
                    className="mt-1 w-full rounded-xl border border-blue-600/25 px-3.5 py-2.5 text-sm text-blue-600 placeholder-blue-600/40 focus:border-blue-600 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold">
                    Residential Address *
                  </label>
                  <input
                    type="text"
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Enter full home address"
                    className="mt-1 w-full rounded-xl border border-blue-600/25 px-3.5 py-2.5 text-sm text-blue-600 placeholder-blue-600/40 focus:border-blue-600 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="mt-2 w-full rounded-xl bg-blue-600 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-600/25 transition hover:bg-blue-700"
                >
                  Submit Application &amp; Get Assessment Slip →
                </button>
              </form>
            </div>
          )}

          {/* STEP 3 CARD (Assessment Slip) */}
          {step === 3 && (
            <div className="rounded-2xl border-2 border-blue-600/15 bg-white p-6 text-center shadow-sm sm:p-8">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 text-xl font-bold text-white">
                ✓
              </div>
              <h3 className="mt-4 text-xl font-extrabold text-blue-600">
                Application Submitted!
              </h3>
              <p className="mt-1 text-xs text-blue-600/75">
                Candidate <span className="font-bold">{pupilName}</span> is
                scheduled for the{" "}
                <span className="font-bold">{classApplying}</span> Entrance
                Assessment.
              </p>

              <div className="mx-auto mt-6 max-w-sm space-y-2 rounded-2xl border border-blue-600/20 bg-blue-600/5 p-4 text-left text-xs">
                <div className="flex justify-between">
                  <span className="text-blue-600/70">Exam ID:</span>
                  <span className="font-mono font-bold">SD-ADM-2026-409</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-blue-600/70">Guardian:</span>
                  <span className="font-bold">{guardianName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-blue-600/70">Venue:</span>
                  <span className="font-bold">School Desk Main Hall</span>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="rounded-xl bg-blue-600 px-6 py-3 text-xs font-bold text-white shadow hover:bg-blue-700"
                >
                  Print Assessment Slip
                </button>
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="rounded-xl border-2 border-blue-600 px-5 py-3 text-xs font-bold text-blue-600 hover:bg-blue-600/10"
                >
                  New Application
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Connected PayNowDrawer */}
      <PayNowDrawer
        isOpen={isPayOpen}
        onClose={handleDrawerClose}
        feeItem={{
          title: `Admission Fee (${classApplying})`,
          amount: 5000,
          studentName: pupilName || "New Applicant",
          studentId: "NEW-APP-2026",
        }}
      />
    </div>
  );
}
