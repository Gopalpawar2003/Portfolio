import React, { useState, useEffect } from "react";
import logo from "../logo.png";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [isDark, setIsDark] = useState(true);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);

    const stored = localStorage.getItem("theme");

    if (stored === "light") {
      document.documentElement.classList.remove("dark");
      setIsDark(false);
    } else {
      document.documentElement.classList.add("dark");
      setIsDark(true);
    }

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Theme Toggle
  const toggleTheme = () => {
    const next = !isDark;

    setIsDark(next);

    if (next) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  };

  // Navigation Scroll Function
  const handleNavigation = (href) => {
    setOpen(false);

    // Home Scroll Top
    if (href === "#") {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
      return;
    }

    // Section Scroll
    const section = document.querySelector(href);

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  const navLinks = [
    { name: "Home", href: "#" },
    { name: "About", href: "#about" },
    { name: "Projects", href: "#projects" },
    { name: "Skills", href: "#skills" },
    { name: "Education", href: "#education" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          scrolled
            ? "py-4 bg-[#050816]/80 backdrop-blur-2xl shadow-2xl border-b border-white/10"
            : "py-6 bg-transparent"
        }`}
      >
        {/* Glow Effects */}
        <div className="absolute top-[-80px] left-[-80px] w-[220px] h-[220px] bg-indigo-500 opacity-20 blur-[100px] rounded-full"></div>

        <div className="absolute right-[-80px] top-[-80px] w-[220px] h-[220px] bg-cyan-500 opacity-20 blur-[100px] rounded-full"></div>

        <div className="relative max-w-7xl mx-auto px-6 flex items-center justify-between">

          {/* Logo */}
          <div
            onClick={() => handleNavigation("#")}
            className="flex items-center gap-4 group cursor-pointer"
          >
            <div className="relative">

              {/* Glow */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-500 blur-lg opacity-70 group-hover:scale-125 transition duration-500"></div>

              <img
                src={logo}
                alt="Gopal"
                className="relative w-14 h-14 rounded-full object-cover border-2 border-white/20 shadow-2xl group-hover:rotate-6 transition duration-500"
              />
            </div>

            <div>
              <h1 className="text-2xl font-extrabold text-white tracking-wide">
                Gopal Pawar
              </h1>

              <p className="text-sm text-cyan-300 font-medium">
                Full Stack Developer
              </p>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-3">

            {/* Nav Links */}
            <div className="flex items-center gap-2 px-3 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-xl shadow-lg">

              {navLinks.map((link, index) => (
                <button
                  key={index}
                  onClick={() => handleNavigation(link.href)}
                  className="relative px-4 py-2 rounded-full text-sm font-medium text-gray-300 hover:text-white transition duration-300 group"
                >
                  {link.name}

                  {/* Hover Line */}
                  <span className="absolute left-1/2 -bottom-1 w-0 h-[2px] bg-gradient-to-r from-indigo-400 to-cyan-400 transition-all duration-300 group-hover:w-3/4 group-hover:left-[12%]"></span>
                </button>
              ))}
            </div>

            {/* Resume Button */}
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="ml-4 px-6 py-3 rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-500 text-white font-semibold shadow-lg hover:scale-105 hover:shadow-cyan-500/30 transition-all duration-300"
            >
              Resume
            </a>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="ml-3 w-12 h-12 rounded-full flex items-center justify-center bg-white/5 border border-white/10 text-white hover:rotate-180 transition duration-500"
            >
              {isDark ? "🌙" : "☀️"}
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden relative z-50 w-12 h-12 rounded-full bg-white/10 backdrop-blur-xl border border-white/10 text-white flex items-center justify-center"
          >
            <span className="text-2xl">
              {open ? "✕" : "☰"}
            </span>
          </button>
        </div>
      </header>

      {/* Mobile Sidebar */}
      <div
        className={`fixed top-0 right-0 h-screen w-[80%] max-w-sm bg-[#050816]/95 backdrop-blur-2xl border-l border-white/10 z-40 transform transition-transform duration-500 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Glow */}
        <div className="absolute top-20 right-[-60px] w-[180px] h-[180px] bg-indigo-500 opacity-20 blur-[100px] rounded-full"></div>

        {/* Links */}
        <div className="flex flex-col justify-center items-center h-full gap-8">

          {navLinks.map((link, index) => (
            <button
              key={index}
              onClick={() => handleNavigation(link.href)}
              className="relative text-2xl font-semibold text-gray-300 hover:text-cyan-400 transition duration-300 group"
            >
              {link.name}

              <span className="absolute left-1/2 -bottom-2 w-0 h-[2px] bg-cyan-400 transition-all duration-300 group-hover:w-full group-hover:left-0"></span>
            </button>
          ))}

          {/* Resume */}
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 px-8 py-3 rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-500 text-white font-semibold shadow-lg hover:scale-105 transition duration-300"
          >
            Download Resume
          </a>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="mt-4 px-6 py-3 rounded-full bg-white/10 border border-white/10 text-white text-lg hover:bg-white/20 transition duration-300"
          >
            {isDark ? "🌙 Dark Mode" : "☀️ Light Mode"}
          </button>
        </div>
      </div>
    </>
  );
}