import React from "react";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#050816] border-t border-white/10 px-6 py-10">

      {/* Glow Effects */}
      <div className="absolute top-[-100px] left-[-100px] w-[220px] h-[220px] bg-indigo-500/20 blur-[120px] rounded-full"></div>

      <div className="absolute bottom-[-100px] right-[-100px] w-[220px] h-[220px] bg-cyan-500/20 blur-[120px] rounded-full"></div>

      <div className="relative z-10 max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">

        {/* Left */}
        <div className="text-center md:text-left">
          <h2 className="text-2xl font-black bg-gradient-to-r from-cyan-400 via-indigo-400 to-purple-500 bg-clip-text text-transparent">
            Gopal Pawar
          </h2>

          <p className="mt-2 text-sm text-gray-400">
            Full Stack MERN Developer
          </p>
        </div>

        {/* Right Socials */}
        <div className="flex items-center gap-4">

          {/* GitHub */}
          <a
            href="https://github.com/Gopalpawar2003"
            target="_blank"
            rel="noopener noreferrer"
            className="w-11 h-11 rounded-full border border-white/10 bg-white/5 backdrop-blur-xl flex items-center justify-center text-gray-300 hover:text-cyan-400 hover:border-cyan-400/40 hover:scale-110 transition duration-300"
          >
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              className="w-5 h-5"
            >
              <path
                fillRule="evenodd"
                d="M12 2C6.477 2 2 6.484 2 12.02c0 4.427 2.865 8.18 
                6.84 9.504.5.092.682-.217.682-.483 
                0-.237-.009-.868-.014-1.703-2.782.605-3.369-1.34-3.369-1.34
                -.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.607.069-.607
                1.004.07 1.532 1.034 1.532 1.034.892 1.53 2.341 1.088 
                2.91.833.091-.647.35-1.088.636-1.339-2.22-.254-4.555-1.113
                -4.555-4.951 0-1.093.39-1.988 1.03-2.688-.103-.253-.447-1.272
                .098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844
                c.85.004 1.705.115 2.504.338 1.91-1.296 2.75-1.026 
                2.75-1.026.546 1.378.202 2.397.099 2.65.64.7 1.03 
                1.595 1.03 2.688 0 3.848-2.337 4.695-4.565 4.943.359.31.679.92
                .679 1.855 0 1.338-.012 2.419-.012 2.749 
                0 .268.18.58.688.481C19.137 20.196 22 16.447 
                22 12.02 22 6.484 17.523 2 12 2z"
                clipRule="evenodd"
              />
            </svg>
          </a>

          {/* Email */}
          <a
            href="mailto:kp015770@gmail.com"
            className="w-11 h-11 rounded-full border border-white/10 bg-white/5 backdrop-blur-xl flex items-center justify-center text-gray-300 hover:text-purple-400 hover:border-purple-400/40 hover:scale-110 transition duration-300"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              className="w-5 h-5"
            >
              <path d="M4 6h16v12H4z" />
              <path d="m4 7 8 6 8-6" />
            </svg>
          </a>
        </div>
      </div>

      {/* Bottom */}
      <div className="relative z-10 mt-8 pt-6 border-t border-white/10 text-center">
        <p className="text-sm text-gray-500">
          © {new Date().getFullYear()} Gopal Pawar • Built with React & Tailwind CSS
        </p>
      </div>
    </footer>
  );
}