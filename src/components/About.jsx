import React from "react";

export default function About() {
  const services = [
    "💻 Full Stack Development",
    "🎨 Frontend Development",
    "⚙️ Backend Development",
    "🗄️ Database Management",
    "🚀 Website Optimization",
    "🛠️ Deployment & Git",
  ];

  return (
    <section
      id="about"
      className="relative overflow-hidden px-8 py-24 bg-slate-50 dark:bg-[#050816]"
    >

      {/* Background Glow Effects */}
      <div className="absolute top-[-120px] left-[-120px] w-[320px] h-[320px] bg-indigo-500 opacity-20 blur-[120px] rounded-full"></div>

      <div className="absolute bottom-[-120px] right-[-120px] w-[300px] h-[300px] bg-cyan-500 opacity-20 blur-[120px] rounded-full"></div>

      <div className="relative z-10 max-w-7xl mx-auto grid lg:grid-cols-2 gap-14 items-center">

        {/* Left Side */}
        <div>

          {/* Section Tag */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900/5 border border-slate-200 text-cyan-700 dark:bg-white/5 dark:border-white/10 dark:text-cyan-300 backdrop-blur-md text-sm font-medium mb-6">
            ✨ About Me
          </div>

          {/* Heading */}
          <h2 className="text-4xl md:text-6xl font-extrabold leading-tight text-slate-900 dark:text-white mb-8">
            Crafting Modern &
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
              {" "}Scalable{" "}
            </span>
            Digital Experiences
          </h2>

          {/* Paragraphs */}
          <p className="text-slate-600 dark:text-gray-400 leading-8 mb-6 text-lg">
            I’m a passionate Full Stack Developer skilled in building
            responsive and scalable web applications using React, Node.js,
            Express.js, MongoDB, Tailwind CSS, and Python.
          </p>

          <p className="text-slate-600 dark:text-gray-400 leading-8 mb-6 text-lg">
            I love creating smooth user experiences, modern UI designs,
            and high-performance applications that are both visually
            appealing and functional.
          </p>

          {/* Feature List */}
          <div className="grid sm:grid-cols-2 gap-4 mt-10">

            <div className="flex items-start gap-3 p-4 rounded-2xl bg-white/80 border border-slate-200/80 backdrop-blur-lg hover:border-indigo-400/40 dark:bg-white/5 dark:border-white/10 transition duration-300">
              <span className="text-cyan-400 text-xl">⚡</span>
              <div>
                <h4 className="text-slate-900 dark:text-white font-semibold">
                  Fast Performance
                </h4>
                <p className="text-sm text-slate-600 dark:text-gray-400 mt-1">
                  Optimized and scalable applications.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-4 rounded-2xl bg-white/80 border border-slate-200/80 backdrop-blur-lg hover:border-purple-400/40 dark:bg-white/5 dark:border-white/10 transition duration-300">
              <span className="text-pink-400 text-xl">🎨</span>
              <div>
                <h4 className="text-slate-900 dark:text-white font-semibold">
                  Creative UI/UX
                </h4>
                <p className="text-sm text-slate-600 dark:text-gray-400 mt-1">
                  Modern, clean, and engaging interfaces.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-4 rounded-2xl bg-white/80 border border-slate-200/80 backdrop-blur-lg hover:border-cyan-400/40 dark:bg-white/5 dark:border-white/10 transition duration-300">
              <span className="text-cyan-400 text-xl">📱</span>
              <div>
                <h4 className="text-slate-900 dark:text-white font-semibold">
                  Responsive Design
                </h4>
                <p className="text-sm text-slate-600 dark:text-gray-400 mt-1">
                  Smooth experience across all devices.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-4 rounded-2xl bg-white/80 border border-slate-200/80 backdrop-blur-lg hover:border-indigo-400/40 dark:bg-white/5 dark:border-white/10 transition duration-300">
              <span className="text-indigo-400 text-xl">🚀</span>
              <div>
                <h4 className="text-slate-900 dark:text-white font-semibold">
                  Full Stack Solutions
                </h4>
                <p className="text-sm text-slate-600 dark:text-gray-400 mt-1">
                  Frontend, backend, and database expertise.
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* Right Side */}
        <div className="relative">

          {/* Main Card */}
          <div className="relative rounded-[35px] border border-slate-200/80 bg-white/85 backdrop-blur-2xl p-8 shadow-2xl overflow-hidden dark:border-white/10 dark:bg-white/5">

            {/* Card Glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 via-purple-500/10 to-cyan-500/10"></div>

            {/* Heading */}
            <div className="relative z-10 mb-8">
              <h3 className="text-3xl font-bold text-slate-900 dark:text-white mb-3">
                Services
              </h3>

              <p className="text-slate-600 dark:text-gray-400">
                Delivering modern web solutions with clean design,
                smooth functionality, and scalable architecture.
              </p>
            </div>

            {/* Services Grid */}
            <div className="relative z-10 grid gap-5">

              {services.map((service, index) => (
                <div
                  key={index}
                  className="group flex items-center justify-between p-5 rounded-2xl bg-slate-50 border border-slate-200/80 hover:border-cyan-400/40 hover:bg-white dark:bg-white/5 dark:border-white/10 dark:hover:bg-white/10 transition-all duration-300"
                >

                  <span className="text-slate-800 dark:text-gray-200 font-medium text-lg">
                    {service}
                  </span>

                  <div className="w-10 h-10 rounded-full flex items-center justify-center bg-gradient-to-r from-indigo-500 to-cyan-500 text-white group-hover:rotate-12 transition duration-300">
                    →
                  </div>
                </div>
              ))}

            </div>

            {/* Bottom Glow */}
            <div className="absolute bottom-[-50px] right-[-50px] w-[180px] h-[180px] bg-cyan-500 opacity-20 blur-[100px] rounded-full"></div>
          </div>
        </div>

      </div>
    </section>
  );
}