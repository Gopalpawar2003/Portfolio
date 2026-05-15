import React from "react";

export default function Education() {
    return (
        <section
            id="education"
            className="relative overflow-hidden px-8 py-12 bg-[var(--bg-start)]"
        >
            {/* Background Glow Effects */}
            <div className="absolute top-[-100px] left-[-100px] w-[300px] h-[300px] bg-indigo-400 opacity-20 blur-[100px] rounded-full"></div>

            <div className="absolute bottom-[-100px] right-[-100px] w-[250px] h-[250px] bg-purple-400 opacity-20 blur-[100px] rounded-full"></div>

            <div className="max-w-5xl mx-auto relative z-10">

                {/* Heading */}
                <div className="text-center mb-20">
                    <h2 className="text-4xl md:text-6xl font-extrabold bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-500 bg-clip-text text-transparent">
                        Education
                    </h2>

                    <p className="mt-5 text-slate-600 text-lg">
                        My academic background and learning journey.
                    </p>
                </div>

                {/* Timeline Wrapper */}
<div className="relative pl-10 flex flex-col gap-12">

  {/* Vertical Line */}
  <div className="absolute left-3 top-0 w-1 h-full bg-gradient-to-b from-indigo-500 via-purple-500 to-cyan-500 rounded-full"></div>

  {/* Card 1 */}
  <div className="relative group">

    {/* Timeline Dot */}
    <div className="absolute -left-[38px] top-10 w-5 h-5 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 border-4 border-white shadow-lg shadow-indigo-400"></div>

    <div className="relative overflow-hidden rounded-[28px] border border-white/40 bg-white/70 backdrop-blur-xl p-8 shadow-xl transition-all duration-500 hover:-translate-y-3 hover:shadow-indigo-200/50 hover:shadow-2xl">

      <div className="absolute inset-0 rounded-[28px] border border-transparent group-hover:border-indigo-400/40 transition-all duration-500"></div>

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">

        <div>
          <h3 className="text-2xl font-bold text-slate-900">
            Bachelor of Technology (B.Tech) in Computer Science
          </h3>

          <p className="mt-2 text-slate-600">
            Scope College of Engineering, Bhopal
          </p>
        </div>

        <span className="px-5 py-2 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 text-white text-sm font-semibold shadow-lg shadow-indigo-300 w-fit">
          2022 - 2026
        </span>
      </div>

      <p className="mt-6 leading-8 text-slate-600">
        Studied web development, database management, programming,
        software engineering, and modern full stack technologies with
        hands-on project experience.
      </p>
    </div>
  </div>

  {/* Card 2 */}
  <div className="relative group">

    <div className="absolute -left-[38px] top-10 w-5 h-5 rounded-full bg-gradient-to-r from-cyan-500 to-indigo-500 border-4 border-white shadow-lg shadow-cyan-400"></div>

    <div className="relative overflow-hidden rounded-[28px] border border-white/40 bg-white/70 backdrop-blur-xl p-8 shadow-xl transition-all duration-500 hover:-translate-y-3 hover:shadow-cyan-200/50 hover:shadow-2xl">

      <div className="absolute inset-0 rounded-[28px] border border-transparent group-hover:border-cyan-400/40 transition-all duration-500"></div>

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">

        <div>
          <h3 className="text-2xl font-bold text-slate-900">
            Higher Secondary Education
          </h3>

          <p className="mt-2 text-slate-600">
            Kendriya Vidyalaya No.3, Bagmugaliya, Bhopal
          </p>
        </div>

        <span className="px-5 py-2 rounded-full bg-gradient-to-r from-cyan-500 to-indigo-500 text-white text-sm font-semibold shadow-lg shadow-cyan-300 w-fit">
          2021 - 2022
        </span>
      </div>

      <p className="mt-6 leading-8 text-slate-600">
        Completed higher secondary education with a focus on Physics,
        Chemistry, and Mathematics (PCM), developing strong analytical,
        problem-solving, and logical thinking skills.
      </p>
    </div>
  </div>

  {/* Card 3 */}
  <div className="relative group">

    <div className="absolute -left-[38px] top-10 w-5 h-5 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 border-4 border-white shadow-lg shadow-pink-400"></div>

    <div className="relative overflow-hidden rounded-[28px] border border-white/40 bg-white/70 backdrop-blur-xl p-8 shadow-xl transition-all duration-500 hover:-translate-y-3 hover:shadow-pink-200/50 hover:shadow-2xl">

      <div className="absolute inset-0 rounded-[28px] border border-transparent group-hover:border-pink-400/40 transition-all duration-500"></div>

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">

        <div>
          <h3 className="text-2xl font-bold text-slate-900">
            Secondary School Education
          </h3>

          <p className="mt-2 text-slate-600">
            Kendriya Vidyalaya No.3, Bagmugaliya, Bhopal
          </p>
        </div>

        <span className="px-5 py-2 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 text-white text-sm font-semibold shadow-lg shadow-pink-300 w-fit">
          2019 - 2020
        </span>
      </div>

      <p className="mt-6 leading-8 text-slate-600">
        Completed secondary school education with strong academic fundamentals,
        discipline, and problem-solving abilities while building interest in
        technology and computer science.
      </p>
    </div>
                    </div>

                </div>
            </div>
        </section>
    );
}