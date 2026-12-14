import React, { useState } from "react";
import { quickActions } from "../java/scipt";

function Leaks() {
  const [copied, setCopied] = useState(false);

  const handleCopyNumber = () => {
    navigator.clipboard.writeText("+234 800 000 0000");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="bg-slate-900 text-white py-16 px-5">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold uppercase tracking-wider mb-3">
            Quick Connect & Campus Access
          </h2>
          <p className="text-gray-300 max-w-2xl mx-auto">
            Reach our admissions team, find our campus, or copy our official helpline in one click.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {quickActions.map((item, index) => (
            <a
              key={index}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-slate-800 hover:bg-blue-700 border border-slate-700 rounded-xl p-6 transition duration-300 flex flex-col justify-between"
            >
              <div>
                <span className="inline-block text-xs font-bold uppercase tracking-wider bg-slate-700 group-hover:bg-blue-800 text-blue-300 group-hover:text-white px-3 py-1 rounded-full mb-4">
                  {item.tag}
                </span>
                <h3 className="text-xl font-bold mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-300 group-hover:text-blue-100 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-700 group-hover:border-blue-500 flex items-center justify-between text-sm font-semibold">
                <span>{item.buttonText}</span>
                <span className="group-hover:translate-x-1 transition-transform">
                  →
                </span>
              </div>
            </a>
          ))}
        </div>

        <div className="mt-10 bg-slate-800 border border-slate-700 rounded-xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <p className="text-sm text-gray-400">Official School Helpline</p>
            <p className="text-lg font-bold tracking-wide">+234 800 000 0000</p>
          </div>
          <button
            onClick={handleCopyNumber}
            className="px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 font-semibold text-sm transition cursor-pointer"
          >
            {copied ? "Number Copied!" : "Copy Phone Number"}
          </button>
        </div>
      </div>
    </section>
  );
}

export default Leaks;
