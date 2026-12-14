import React, { useState } from "react";
import { assessmentBreakdown, gradingScale } from "../java/scipt"; // Adjust the path as necessary

function Grading() {
  const [testScore, setTestScore] = useState("");

  const numericScore = Number(testScore);
  const matchedGrade =
    testScore !== "" && numericScore >= 0 && numericScore <= 100
      ? gradingScale.find(
          (item) => numericScore >= item.min && numericScore <= item.max
        )
      : null;

  return (
    <div className="bg-gray-50 text-gray-800 font-sans m-0 p-0 min-h-screen">
      <header className="bg-slate-900 text-white py-16 px-5 text-center">
        <h1 className="text-4xl md:text-5xl font-bold uppercase tracking-wider mb-3">
          Grading System & Assessment
        </h1>
        <p className="text-lg text-gray-300 max-w-2xl mx-auto">
          How student performance is evaluated, scored, and graded across all subjects.
        </p>
      </header>

      <main className="max-w-5xl mx-auto py-14 px-5 space-y-14">
        <section>
          <h2 className="text-2xl font-bold text-slate-900 mb-6">
            Termly Assessment Breakdown (100%)
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {assessmentBreakdown.map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
              >
                <span className="text-3xl font-extrabold text-blue-700 block mb-2">
                  {item.percentage}
                </span>
                <h3 className="text-base font-bold text-slate-900 mb-2">
                  {item.component}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-blue-900 text-white rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-xl font-bold mb-1">Quick Grade Checker</h2>
            <p className="text-sm text-blue-200">
              Enter a score between 0 and 100 to see the corresponding grade and remark.
            </p>
          </div>

          <div className="flex items-center gap-4 w-full md:w-auto">
            <input
              type="number"
              min="0"
              max="100"
              placeholder="e.g. 78"
              value={testScore}
              onChange={(e) => setTestScore(e.target.value)}
              className="w-32 px-4 py-3 rounded-lg bg-white text-slate-900 font-bold text-center focus:outline-none"
            />
            <div className="min-w-36 bg-blue-800 px-4 py-3 rounded-lg text-center">
              {matchedGrade ? (
                <span className="font-bold text-base">
                  {matchedGrade.grade} — {matchedGrade.remark}
                </span>
              ) : (
                <span className="text-sm text-blue-300">Enter valid score</span>
              )}
            </div>
          </div>
        </section>

        <section className="bg-white rounded-2xl shadow-md border border-gray-200 overflow-hidden">
          <div className="bg-slate-800 text-white px-6 py-4">
            <h2 className="text-xl font-bold">Official Grading Scale</h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-100 text-slate-700 text-xs uppercase tracking-wider border-b border-gray-200">
                  <th className="py-4 px-6 font-bold">Grade</th>
                  <th className="py-4 px-6 font-bold">Score Range</th>
                  <th className="py-4 px-6 font-bold">Interpretation / Remark</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 text-sm">
                {gradingScale.map((row, index) => (
                  <tr key={index} className="hover:bg-gray-50 transition">
                    <td className="py-4 px-6 font-extrabold text-slate-900">
                      {row.grade}
                    </td>
                    <td className="py-4 px-6 font-medium text-gray-700">
                      {row.range}%
                    </td>
                    <td className="py-4 px-6">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${
                          row.grade === "F9"
                            ? "bg-red-100 text-red-700"
                            : row.grade.startsWith("A") || row.grade.startsWith("B")
                            ? "bg-green-100 text-green-700"
                            : "bg-blue-100 text-blue-700"
                        }`}
                      >
                        {row.remark}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Grading;
