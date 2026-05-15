import React from "react";

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden px-6 md:px-10 py-28 bg-[#050816]"
    >
      {/* Background Glow Effects */}
      <div className="absolute top-[-150px] left-[-120px] w-[320px] h-[320px] bg-cyan-500/20 blur-[120px] rounded-full"></div>

      <div className="absolute bottom-[-150px] right-[-120px] w-[320px] h-[320px] bg-indigo-500/20 blur-[120px] rounded-full"></div>

      <div className="absolute top-[40%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-purple-500/10 blur-[160px] rounded-full"></div>

      {/* Floating Grid */}
      <div className="absolute inset-0 opacity-[0.04] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:80px_80px]"></div>

      <div className="relative z-10 max-w-6xl mx-auto">

        {/* Main Card */}
        <div className="relative overflow-hidden rounded-[40px] border border-white/10 bg-white/5 backdrop-blur-2xl shadow-[0_0_80px_rgba(99,102,241,0.25)]">

          {/* Animated Gradient Border */}
          <div className="absolute inset-0 rounded-[40px] p-[1px] bg-gradient-to-r from-indigo-500 via-cyan-400 to-purple-500 opacity-40"></div>

          <div className="relative px-8 md:px-16 py-20">

            {/* Badge */}
            <div className="flex justify-center mb-8">
              <div className="px-5 py-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 text-cyan-300 text-sm font-medium tracking-widest uppercase backdrop-blur-xl shadow-lg">
                Available For Work
              </div>
            </div>

            {/* Heading */}
            <h2 className="text-center text-5xl md:text-7xl font-black leading-tight">

              <span className="text-white">
                Let’s Build
              </span>

              <br />

              <span className="bg-gradient-to-r from-cyan-400 via-indigo-400 to-purple-500 bg-clip-text text-transparent">
                Something Amazing
              </span>
            </h2>

            {/* Description */}
            <p className="mt-8 max-w-3xl mx-auto text-center text-lg md:text-xl leading-8 text-gray-300">
              I’m currently open to internships, freelance projects, and full-time opportunities.
              If you have an idea, startup, or exciting project — let’s turn it into a modern,
              high-performance digital experience.
            </p>

            {/* Buttons */}
            <div className="mt-12 flex flex-wrap justify-center gap-5">

              {/* Hire Me */}
              <a
                href="mailto:kp015770@gmail.com"
                className="group relative overflow-hidden px-8 py-4 rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-500 text-white font-semibold text-lg shadow-2xl hover:scale-105 transition-all duration-500"
              >

                <span className="relative z-10 flex items-center gap-3">
                  🚀 Hire Me
                </span>

                {/* Shine Effect */}
                <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition duration-1000 bg-gradient-to-r from-transparent via-white/30 to-transparent"></div>
              </a>

              {/* Github */}
              <a
                href="https://github.com/Gopalpawar2003"
                target="_blank"
                rel="noopener noreferrer"
                className="group px-8 py-4 rounded-full border border-white/10 bg-white/5 backdrop-blur-xl text-white font-semibold text-lg hover:bg-white/10 hover:border-cyan-400/30 hover:scale-105 transition-all duration-500"
              >
                <span className="flex items-center gap-3">
                  💻 GitHub
                </span>
              </a>
            </div>

            </div>
          </div>
        </div>
    </section>
  );
}