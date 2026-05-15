import React from "react";

import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
  FaJava,
} from "react-icons/fa";

import {
  SiTypescript,
  SiTailwindcss,
  SiSass,
  SiRedux,
  SiSpringboot,
  SiExpress,
  SiMongodb,
  SiMysql,
  SiPostman,
  SiIntellijidea,
  SiEclipseide,
} from "react-icons/si";

import { VscVscode } from "react-icons/vsc";

const groups = [
  {
    title: "Frontend Development",
    desc: "Building responsive, scalable, and modern UI experiences with advanced frontend technologies.",
    gradient: "from-cyan-500 via-blue-500 to-indigo-500",
    skills: [
      { name: "HTML", icon: <FaHtml5 className="text-orange-500" /> },
      { name: "CSS", icon: <FaCss3Alt className="text-blue-500" /> },
      { name: "JavaScript", icon: <FaJs className="text-yellow-400" /> },
      { name: "React", icon: <FaReact className="text-cyan-400" /> },
      {
        name: "TypeScript",
        icon: <SiTypescript className="text-blue-500" />,
      },
      {
        name: "Tailwind CSS",
        icon: <SiTailwindcss className="text-cyan-300" />,
      },
      { name: "Sass", icon: <SiSass className="text-pink-400" /> },
      { name: "Redux", icon: <SiRedux className="text-purple-500" /> },
    ],
  },

  {
    title: "Backend Development",
    desc: "Creating secure APIs, scalable servers, and efficient database architectures.",
    gradient: "from-purple-500 via-pink-500 to-rose-500",
    skills: [
      { name: "Java", icon: <FaJava className="text-red-500" /> },
      {
        name: "Spring Boot",
        icon: <SiSpringboot className="text-green-500" />,
      },
      { name: "MySQL", icon: <SiMysql className="text-blue-500" /> },
      { name: "MongoDB", icon: <SiMongodb className="text-green-500" /> },
      { name: "Express", icon: <SiExpress className="text-gray-200" /> },
      { name: "Node.js", icon: <FaNodeJs className="text-green-400" /> },
    ],
  },

  {
    title: "Developer Tools",
    desc: "Professional workflow tools for collaboration, deployment, and productivity.",
    gradient: "from-orange-500 via-yellow-500 to-red-500",
    skills: [
      { name: "Git", icon: <FaGitAlt className="text-orange-500" /> },
      { name: "GitHub", icon: <FaGithub className="text-white" /> },
      { name: "VS Code", icon: <VscVscode className="text-blue-500" /> },
      { name: "Postman", icon: <SiPostman className="text-orange-400" /> },
      {
        name: "IntelliJ",
        icon: <SiIntellijidea className="text-pink-500" />,
      },
      {
        name: "Eclipse",
        icon: <SiEclipseide className="text-indigo-400" />,
      },
    ],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative overflow-hidden px-6 py-28 bg-[#050816] text-white"
    >

      {/* Background Effects */}
      <div className="absolute top-[-120px] left-[-120px] w-[320px] h-[320px] bg-indigo-500 opacity-20 blur-[120px] rounded-full"></div>

      <div className="absolute bottom-[-120px] right-[-120px] w-[320px] h-[320px] bg-cyan-500 opacity-20 blur-[120px] rounded-full"></div>

      <div className="absolute inset-0 opacity-[0.04] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:70px_70px]"></div>

      <div className="relative z-10 max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-20">

          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-xl text-cyan-300 text-sm font-medium mb-6">
            🚀 Professional Tech Stack
          </div>

          <h2 className="text-5xl md:text-7xl font-black leading-tight mb-6">

            My{" "}

            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
              Skills
            </span>
          </h2>

          <p className="max-w-3xl mx-auto text-lg md:text-xl text-gray-400 leading-8">
            A modern collection of technologies and tools I use to build
            scalable, high-performance, and visually stunning web applications.
          </p>
        </div>

        {/* Cards */}
        <div className="grid lg:grid-cols-3 gap-10">

          {groups.map((group) => (
            <div
              key={group.title}
              className="group relative overflow-hidden rounded-[32px] border border-white/10 bg-white/5 backdrop-blur-2xl p-10 shadow-2xl hover:-translate-y-3 transition-all duration-500"
            >

              {/* Hover Glow */}
              <div
                className={`absolute inset-0 opacity-0 group-hover:opacity-20 transition duration-500 bg-gradient-to-br ${group.gradient}`}
              ></div>

              {/* Top Glow */}
              <div
                className={`absolute -top-20 -right-20 w-40 h-40 bg-gradient-to-r ${group.gradient} opacity-20 blur-[80px] rounded-full`}
              ></div>

              {/* Title */}
              <h3
                className={`text-3xl font-extrabold mb-5 bg-gradient-to-r ${group.gradient} bg-clip-text text-transparent`}
              >
                {group.title}
              </h3>

              {/* Description */}
              <p className="text-gray-400 leading-7 mb-10">
                {group.desc}
              </p>

              {/* Skills */}
              <div className="grid grid-cols-3 gap-5">

                {group.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="group/skill relative flex flex-col items-center justify-center gap-3 rounded-2xl border border-white/10 bg-[#0f172a]/70 backdrop-blur-xl p-5 hover:border-cyan-400/50 hover:scale-110 hover:shadow-cyan-500/20 hover:shadow-2xl transition-all duration-300 cursor-pointer"
                  >

                    {/* Icon */}
                    <div className="text-5xl transition duration-300 group-hover/skill:scale-125 group-hover/skill:rotate-6">
                      {skill.icon}
                    </div>

                    {/* Name */}
                    <span className="text-sm font-medium text-gray-300 text-center">
                      {skill.name}
                    </span>

                    {/* Tooltip */}
                    <div className="absolute -top-12 opacity-0 group-hover/skill:opacity-100 transition duration-300 px-3 py-1 rounded-lg bg-black text-white text-xs whitespace-nowrap shadow-xl border border-white/10">
                      {skill.name}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Glow */}
        <div className="mt-24 flex justify-center">
          <div className="w-40 h-1 rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-500"></div>
        </div>
      </div>
    </section>
  );
}