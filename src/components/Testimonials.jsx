import React from "react";

import {
  FaCode,
  FaLaptopCode,
  FaRocket,
  FaUsers,
  FaLightbulb,
  FaGithub,
} from "react-icons/fa";

const highlights = [
  {
    icon: <FaCode />,
    title: "Clean Code",
    desc: "Focused on writing scalable, maintainable, and well-structured code using modern development practices.",
  },

  {
    icon: <FaLaptopCode />,
    title: "Modern UI Design",
    desc: "Building responsive and visually appealing interfaces with React, Tailwind CSS, and smooth animations.",
  },

  {
    icon: <FaRocket />,
    title: "Fast Learner",
    desc: "Continuously learning new technologies and improving development skills through projects and practice.",
  },

  {
    icon: <FaUsers />,
    title: "Team Collaboration",
    desc: "Comfortable working in collaborative environments during academic and full stack development projects.",
  },

  {
    icon: <FaLightbulb />,
    title: "Problem Solving",
    desc: "Passionate about solving real-world problems and creating efficient web application solutions.",
  },

  {
    icon: <FaGithub />,
    title: "Project Building",
    desc: "Built multiple MERN stack and frontend projects with focus on performance, UI/UX, and functionality.",
  },
];

function HighlightCard({ item }) {
  return (
    <div className="group relative overflow-hidden rounded-[32px] border border-white/10 bg-white/5 backdrop-blur-2xl p-8 hover:-translate-y-3 transition-all duration-500 hover:shadow-2xl hover:shadow-cyan-500/10">

      {/* Glow */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 bg-gradient-to-br from-indigo-500/10 via-purple-500/10 to-cyan-500/10"></div>

      {/* Icon */}
      <div className="relative z-10 w-20 h-20 rounded-3xl flex items-center justify-center text-4xl text-cyan-300 bg-gradient-to-br from-indigo-500/20 to-cyan-500/20 border border-white/10 shadow-xl mb-8 group-hover:scale-110 transition duration-500">
        {item.icon}
      </div>

      {/* Title */}
      <h3 className="relative z-10 text-2xl font-bold text-white mb-4">
        {item.title}
      </h3>

      {/* Description */}
      <p className="relative z-10 text-gray-400 leading-8">
        {item.desc}
      </p>

      {/* Hover Border */}
      <div className="absolute inset-0 rounded-[32px] border border-transparent group-hover:border-cyan-400/30 transition duration-500"></div>
    </div>
  );
}

export default function WhyWorkWithMe() {
  return (
    <section
      id="highlights"
      className="relative overflow-hidden py-28 bg-[#050816]"
    >

      {/* Background Glow */}
      <div className="absolute top-[-120px] left-[-120px] w-[320px] h-[320px] bg-indigo-500 opacity-20 blur-[120px] rounded-full"></div>

      <div className="absolute bottom-[-120px] right-[-120px] w-[320px] h-[320px] bg-cyan-500 opacity-20 blur-[120px] rounded-full"></div>

      {/* Grid Background */}
      <div className="absolute inset-0 opacity-[0.04] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:70px_70px]"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-20">

          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-xl text-cyan-300 text-sm font-medium mb-6">
            🚀 Why Work With Me
          </div>

          <h2 className="text-5xl md:text-7xl font-black leading-tight text-white mb-6">

            Passionate About{" "}

            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
              Building
            </span>
          </h2>

          <p className="max-w-3xl mx-auto text-lg md:text-xl text-gray-400 leading-8">
            As a passionate fresher developer, I focus on creating modern,
            responsive, and user-friendly web applications while continuously
            improving my technical and problem-solving skills.
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">

          {highlights.map((item, index) => (
            <HighlightCard key={index} item={item} />
          ))}
        </div>

        {/* Bottom Stats */}
        <div className="grid md:grid-cols-3 gap-8 mt-24">

          <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-2xl p-8 text-center">
            <h3 className="text-5xl font-black bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
              10+
            </h3>

            <p className="mt-3 text-gray-400">
              Personal & Academic Projects
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-2xl p-8 text-center">
            <h3 className="text-5xl font-black bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              MERN
            </h3>

            <p className="mt-3 text-gray-400">
              Full Stack Development Focus
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-2xl p-8 text-center">
            <h3 className="text-5xl font-black bg-gradient-to-r from-cyan-400 to-indigo-400 bg-clip-text text-transparent">
              24/7
            </h3>

            <p className="mt-3 text-gray-400">
              Learning & Skill Improvement
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}