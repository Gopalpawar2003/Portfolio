import React from "react";
import logo from "../logo.png";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#050816] px-6 pt-32">

      {/* Background Glow Effects */}
      <div className="absolute top-[-120px] left-[-120px] w-[350px] h-[350px] bg-indigo-500 opacity-25 blur-[120px] rounded-full"></div>

      <div className="absolute bottom-[-120px] right-[-120px] w-[320px] h-[320px] bg-cyan-500 opacity-20 blur-[120px] rounded-full"></div>

      <div className="absolute top-[40%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-purple-500 opacity-10 blur-[150px] rounded-full"></div>

      {/* Grid Background */}
      <div className="absolute inset-0 opacity-[0.04] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:70px_70px]"></div>

      <div className="relative z-10 max-w-6xl mx-auto text-center">

        {/* Profile Image */}
        <div className="relative inline-block mb-10 group">

          {/* Rotating Border */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-500 animate-spin-slow blur-sm"></div>

          {/* Outer Glow */}
          <div className="absolute inset-[-12px] rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-500 opacity-40 blur-2xl group-hover:scale-110 transition duration-700"></div>

          {/* Image */}
          <div className="relative w-44 h-44 md:w-56 md:h-56 rounded-full overflow-hidden border-[5px] border-white/10 backdrop-blur-xl shadow-2xl">
            <img
              src={logo}
              alt="Profile"
              className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
            />
          </div>

          {/* Floating Badge */}
          <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 px-5 py-2 rounded-full bg-white/10 backdrop-blur-xl border border-white/10 text-cyan-300 text-sm font-semibold shadow-xl">
            🚀 Full Stack Developer
          </div>
        </div>

        {/* Small Intro */}
        <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-xl text-gray-300 text-sm font-medium mb-8 shadow-lg">
          ✨ Building Modern & Scalable Web Experiences
        </div>

        {/* Main Heading */}
        <h1 className="text-5xl md:text-7xl xl:text-8xl font-black leading-tight text-white mb-8">

          Hi, I'm{" "}

          <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent animate-pulse">
            Gopal Pawar
          </span>

          <br />

          <span className="text-gray-300 text-3xl md:text-5xl font-bold">
            Full Stack Developer
          </span>
        </h1>

        {/* Description */}
        <p className="max-w-3xl mx-auto text-lg md:text-2xl text-gray-400 leading-9 mb-12">
          I craft premium web applications with modern UI/UX,
          smooth animations, scalable backend systems,
          and pixel-perfect frontend experiences using
          React, Node.js, MongoDB, Tailwind CSS, and modern technologies.
        </p>

        {/* Buttons */}
        <div className="flex flex-wrap justify-center gap-5">

          {/* Projects Button */}
          <a
            href="#projects"
            className="group relative px-8 py-4 rounded-full overflow-hidden bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-500 text-white font-semibold shadow-2xl hover:scale-105 transition duration-300"
          >
            <span className="relative z-10 flex items-center gap-2">
              View Projects
              <span className="group-hover:translate-x-1 transition duration-300">
                →
              </span>
            </span>
          </a>

          {/* Contact Button */}
          <a
            href="mailto:kp015770@gmail.com"
            className="px-8 py-4 rounded-full bg-white/5 backdrop-blur-xl border border-white/10 text-white font-semibold hover:bg-white/10 hover:scale-105 transition duration-300 shadow-xl"
          >
            Contact Me
          </a>

          {/* GitHub Button */}
          <a
            href="https://github.com/Gopalpawar2003"
            target="_blank"
            rel="noopener noreferrer"
            className="group px-8 py-4 rounded-full bg-black/30 backdrop-blur-xl border border-white/10 text-white font-semibold hover:border-cyan-400/40 hover:bg-white/10 hover:scale-105 transition duration-300 shadow-xl flex items-center gap-3"
          >

            {/* GitHub Icon */}
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="w-5 h-5 group-hover:rotate-12 transition duration-300"
            >
              <path
                fillRule="evenodd"
                d="M12 2C6.477 2 2 6.484 2 12.02c0 4.427 2.865 8.18 6.84 9.504.5.092.682-.217.682-.483 0-.237-.009-.868-.014-1.703-2.782.605-3.369-1.34-3.369-1.34-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.607.069-.607 1.004.07 1.532 1.034 1.532 1.034.892 1.53 2.341 1.088 2.91.833.091-.647.35-1.088.636-1.339-2.22-.254-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.03-2.688-.103-.253-.447-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.338 1.91-1.296 2.75-1.026 2.75-1.026.546 1.378.202 2.397.099 2.65.64.7 1.03 1.595 1.03 2.688 0 3.848-2.337 4.695-4.565 4.943.359.31.679.92.679 1.855 0 1.338-.012 2.419-.012 2.749 0 .268.18.58.688.481C19.137 20.196 22 16.447 22 12.02 22 6.484 17.523 2 12 2z"
                clipRule="evenodd"
              />
            </svg>

            GitHub
          </a>
        </div>

        {/* Bottom Scroll Indicator */}
        <div className="mt-20 flex justify-center">
          <div className="w-8 h-14 rounded-full border-2 border-white/20 flex justify-center p-2">
            <div className="w-2 h-2 rounded-full bg-cyan-400 animate-bounce"></div>
          </div>
        </div>
      </div>
    </section>
  );
}