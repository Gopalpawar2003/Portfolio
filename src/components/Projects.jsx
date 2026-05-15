import React from "react";

function ProjectCard({ p }) {
  return (
    <article className="group relative overflow-hidden rounded-[30px] bg-white/5 backdrop-blur-xl border border-white/10 shadow-2xl transition-all duration-500 hover:-translate-y-3 hover:border-indigo-500/40 hover:shadow-indigo-500/20">

      {/* Animated Glow */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 bg-gradient-to-br from-indigo-500/10 via-purple-500/10 to-cyan-500/10"></div>

      {/* Image */}
      <div className="relative overflow-hidden">
        <img
          src={p.img}
          alt={p.title}
          className="w-full h-56 object-cover transition-transform duration-700 group-hover:scale-110"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"></div>

        {/* Badge */}
        <div className="absolute top-4 left-4 px-4 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-xs font-semibold tracking-wide shadow-lg">
          ✨ Featured
        </div>
      </div>

      {/* Content */}
      <div className="relative p-6 z-10">

        {/* Title */}
        <h4 className="text-2xl font-bold text-white mb-3 group-hover:text-cyan-400 transition duration-300">
          {p.title}
        </h4>

        {/* Description */}
        <p className="text-gray-400 leading-7 mb-6">
          {p.desc}
        </p>

        {/* Buttons */}
        <div className="flex items-center gap-3 flex-wrap">

          <a
            href="#"
            className="px-5 py-2.5 rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-500 text-white text-sm font-medium shadow-lg hover:scale-105 transition duration-300"
          >
            Live Demo
          </a>

          <a
            href="#"
            className="px-5 py-2.5 rounded-full border border-white/20 text-gray-200 text-sm font-medium hover:bg-white/10 transition duration-300"
          >
            Source Code
          </a>

          {/* Tech Stack */}
          <span className="ml-auto text-xs px-3 py-1 rounded-full bg-white/10 border border-white/10 text-cyan-300 font-medium">
            {p.tech}
          </span>
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const projects = [
    {
      title: "E-Commerce App",
      desc: "Modern MERN stack e-commerce platform with authentication, payment integration, admin dashboard, and responsive UI.",
      img: "/img/ecommerce.png",
      tech: "React • Node • MongoDB",
    },

    {
      title: "Task Manager",
      desc: "Realtime productivity app with secure authentication, drag & drop task management, and cloud database support.",
      img: "/img/taskmanager.png",
      tech: "React • Firebase",
    },

    {
      title: "Analytics Dashboard",
      desc: "Interactive analytics dashboard with beautiful charts, reports, user statistics, and responsive admin layout.",
      img: "/img/analytics.png",
      tech: "React • Tailwind",
    },
  ];

  return (
    <section
      id="projects"
      className="relative overflow-hidden px-8 py-24 bg-[#050816]"
    >

      {/* Background Glow */}
      <div className="absolute top-[-120px] left-[-120px] w-[320px] h-[320px] bg-indigo-500 opacity-20 blur-[120px] rounded-full"></div>

      <div className="absolute bottom-[-120px] right-[-120px] w-[300px] h-[300px] bg-cyan-500 opacity-20 blur-[120px] rounded-full"></div>

      <div className="relative z-10 max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-16">

          <h3 className="text-4xl md:text-6xl font-extrabold bg-gradient-to-r from-indigo-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
            Featured Projects
          </h3>

          <p className="mt-5 text-gray-400 text-lg max-w-2xl mx-auto">
            A collection of modern web applications crafted with clean UI,
            smooth user experience, and scalable full stack architecture.
          </p>
        </div>

        {/* Project Grid */}
        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((p) => (
            <ProjectCard key={p.title} p={p} />
          ))}
        </div>
      </div>
    </section>
  );
}