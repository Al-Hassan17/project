import React from "react";

function History() {
  return (
    <div className="font-sans text-gray-800 m-0 p-0 bg-gray-100">
      <header className="relative w-full h-screen overflow-hidden">
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS6pN_OVl13BB1CGR6oxLR3jBDeLx-UM7iHMOb31QFRiQ&s=10"
          alt="School Desk and Campus"
          className="w-full h-full object-cover block"
        />
        <div className="absolute inset-0 bg-black/45 flex flex-col justify-center items-center text-center text-white p-5">
          <h1 className="text-5xl md:text-6xl font-bold m-0 tracking-widest uppercase">
            School Desk
          </h1>
          <p className="text-lg md:text-xl mt-3 opacity-90">
            Our Legacy, Roots, and Journey
          </p>
        </div>
      </header>

      <main className="max-w-4xl mx-auto py-16 px-5">
        <section>
          <h2 className="text-3xl font-bold mb-5 text-slate-900">
            Our Story & Founding
          </h2>
          <p className="text-lg leading-relaxed mb-5 text-gray-600">
            Established in 1998, our school began with a simple mission: to
            provide a nurturing environment where curiosity, discipline, and
            academic excellence thrive side by side. What started as a modest
            learning center with just two classrooms has steadily grown into a
            vibrant educational community.
          </p>
          <p className="text-lg leading-relaxed mb-5 text-gray-600">
            Today, the school consists of over 400 dedicated students across
            various grade levels. Over the decades, we have expanded our
            facilities, introduced modern learning resources, and built a strong
            tradition of shaping future leaders while staying true to our
            foundational values.
          </p>
        </section>

        <section className="flex flex-wrap items-center gap-10 mt-16 pt-10 border-t border-gray-300">
          <div>
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTrlWuaczuPNd7G8-yDo0M4ceWn2X8dTrMgW8Jq8lLvrQ&s=10"
              alt="Founder of the School"
              className="w-64 h-72 object-cover rounded-lg bg-gray-200"
            />
          </div>
          <div className="flex-1 min-w-2xs">
            <h3 className="text-sm font-semibold uppercase text-gray-500 mb-1">
              Founded By
            </h3>
            <h2 className="text-3xl font-bold mb-4 text-slate-900">
              Dr. Samuel Adeyemi
            </h2>
            <p className="text-base leading-relaxed text-gray-600">
              Driven by a passion for accessible and quality education, Dr.
              Samuel Adeyemi laid the first cornerstone of the institution in
              1998. His vision of combining character development with strong
              academics continues to guide every student who walks through our
              doors today.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}

export default History;
