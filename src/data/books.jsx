import React, { useState } from "react";
import { schoolBooks } from "../java/scipt";

function Books() {
  const [selectedLevel, setSelectedLevel] = useState("All");

  const levels = ["All", "Junior Secondary", "Senior Secondary", "Literature & Novels"];

  const filteredBooks =
    selectedLevel === "All"
      ? schoolBooks
      : schoolBooks.filter((book) => book.level === selectedLevel);

  return (
    <div className="bg-gray-50 text-gray-800 font-sans m-0 p-0 min-h-screen">
      <header className="bg-slate-900 text-white py-16 px-5 text-center">
        <h1 className="text-4xl md:text-5xl font-bold uppercase tracking-wider mb-3">
          Recommended Textbooks & Reading List
        </h1>
        <p className="text-lg text-gray-300 max-w-2xl mx-auto">
          Browse the official textbooks, workbooks, and literature titles available through the school bookshop.
        </p>
      </header>

      <main className="max-w-6xl mx-auto py-14 px-5">
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {levels.map((level) => (
            <button
              key={level}
              onClick={() => setSelectedLevel(level)}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold transition cursor-pointer ${
                selectedLevel === level
                  ? "bg-blue-700 text-white shadow"
                  : "bg-white text-slate-700 border border-gray-300 hover:bg-gray-100"
              }`}
            >
              {level}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredBooks.map((book, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-sm hover:shadow-md border border-gray-200 overflow-hidden flex flex-col transition"
            >
              <img
                src={book.image}
                alt={book.title}
                className="w-full h-56 object-cover bg-gray-200"
              />
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <span className="inline-block text-xs font-bold uppercase tracking-wider text-blue-700 mb-1">
                    {book.subject}
                  </span>
                  <h2 className="text-lg font-bold text-slate-900 leading-snug mb-1">
                    {book.title}
                  </h2>
                  <p className="text-xs text-gray-500 mb-3">
                    By {book.author}
                  </p>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {book.description}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-gray-100">
                  <span className="text-xs font-semibold px-2.5 py-1 rounded bg-slate-100 text-slate-700">
                    {book.level}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export default Books;
