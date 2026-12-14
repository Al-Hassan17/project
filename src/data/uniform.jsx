import React from "react";
import { uniforms, dressCodeRules } from "../java/scipt";

function Uniform() {
  return (
    <div className="bg-black text-gray-800 font-sans m-0 p-0 min-h-screen">
      <header className="bg-slate-900 text-white py-16 px-5 text-center">
        <h1 className="text-4xl md:text-5xl font-bold uppercase tracking-wider mb-3">
          School Uniforms & Dress Code
        </h1>
        <p className="text-lg text-gray-300 max-w-2xl mx-auto">
          Guidelines on approved daily attire, sportswear, and appearance standards for all students.
        </p>
      </header>

      <main className="max-w-6xl mx-auto py-16 px-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {uniforms.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-200 flex flex-col"
            >
              <img
                src={item.image}
                alt={item.category}
                className="w-full h-full object-cover bg-gray-200"
              />
              <div className="p-6 flex-1 flex flex-col">
                <span className="text-xs font-bold uppercase tracking-wider text-blue-700 mb-1">
                  {item.days}
                </span>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">
                  {item.category}
                </h2>
                <div className="space-y-3 text-sm text-gray-600 leading-relaxed">
                  <p>
                    <strong className="text-slate-900">Boys:</strong> {item.boys}
                  </p>
                  <p>
                    <strong className="text-slate-900">Girls:</strong> {item.girls}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <section className="mt-16 bg-white rounded-xl shadow-md border border-gray-200 p-8">
          <h2 className="text-2xl font-bold text-slate-900 mb-5">
            General Grooming & Dress Code Guidelines
          </h2>
          <ul className="space-y-3 text-gray-600 list-disc pl-5">
            {dressCodeRules.map((rule, index) => (
              <li key={index} className="leading-relaxed">
                {rule}
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}

export default Uniform;
