import React from "react";

import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaGithub,
  FaLinkedin,
  FaPaperPlane,
} from "react-icons/fa";

function ContactItem({ label, value, icon }) {
  return (
    <div className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-2xl p-6 transition-all duration-500 hover:-translate-y-2 hover:border-cyan-400/30 hover:shadow-2xl hover:shadow-cyan-500/10">

      {/* Glow */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-gradient-to-br from-indigo-500/10 via-purple-500/10 to-cyan-500/10 transition duration-500"></div>

      <div className="relative z-10 flex items-start gap-5">

        {/* Icon */}
        <div className="relative">

          <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-indigo-500 to-cyan-500 blur-lg opacity-60"></div>

          <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500/20 to-cyan-500/20 border border-white/10 text-cyan-300 text-2xl">
            {icon}
          </div>
        </div>

        {/* Content */}
        <div>
          <p className="text-sm uppercase tracking-[3px] text-gray-500 mb-2">
            {label}
          </p>

          <h3 className="text-lg md:text-xl font-semibold text-white">
            {value}
          </h3>
        </div>
      </div>
    </div>
  );
}

export default function GetInTouch() {
  return (
    <section
      id="contact"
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
            🚀 Let’s Connect
          </div>

          <h2 className="text-5xl md:text-7xl font-black leading-tight text-white mb-6">

            Get In{" "}

            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
              Touch
            </span>
          </h2>

          <p className="max-w-3xl mx-auto text-lg md:text-xl text-gray-400 leading-8">
            Have a project idea, internship opportunity, or just want to connect?
            I’m always open to discussing development, design, and technology.
          </p>
        </div>

        {/* Main Grid */}
        <div className="grid lg:grid-cols-2 gap-10 items-start">

          {/* Left Side */}
          <div className="space-y-8">

            {/* Contact Cards */}
            <ContactItem
              label="Email"
              value="kp015770@gmail.com"
              icon={<FaEnvelope />}
            />

            <ContactItem
              label="Phone"
              value="+91 9131838695"
              icon={<FaPhoneAlt />}
            />

            <ContactItem
              label="Location"
              value="Bhopal, Madhya Pradesh"
              icon={<FaMapMarkerAlt />}
            />

            {/* Social Links */}
            <div className="rounded-[32px] border border-white/10 bg-white/5 backdrop-blur-2xl p-8">

              <h3 className="text-2xl font-bold text-white mb-6">
                Follow Me
              </h3>

              <div className="flex gap-5">

                <a
                  href="https://github.com/Gopalpawar2003"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative w-16 h-16 rounded-2xl flex items-center justify-center bg-white/5 border border-white/10 text-2xl text-white hover:scale-110 transition duration-500"
                >

                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-indigo-500 to-cyan-500 opacity-0 group-hover:opacity-100 blur-lg transition duration-500"></div>

                  <FaGithub className="relative z-10" />
                </a>

                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative w-16 h-16 rounded-2xl flex items-center justify-center bg-white/5 border border-white/10 text-2xl text-white hover:scale-110 transition duration-500"
                >

                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-cyan-500 to-indigo-500 opacity-0 group-hover:opacity-100 blur-lg transition duration-500"></div>

                  <FaLinkedin className="relative z-10" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Side Form */}
          <div className="relative overflow-hidden rounded-[36px] border border-white/10 bg-white/5 backdrop-blur-2xl p-8 md:p-10 shadow-2xl">

            {/* Glow */}
            <div className="absolute top-[-100px] right-[-100px] w-[220px] h-[220px] bg-cyan-500 opacity-20 blur-[120px] rounded-full"></div>

            <div className="relative z-10">

              <h3 className="text-3xl font-bold text-white mb-3">
                Send Message
              </h3>

              <p className="text-gray-400 mb-8">
                Fill out the form and I’ll get back to you soon.
              </p>

              <form
                className="grid gap-6"
                onSubmit={(e) => e.preventDefault()}
              >

                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-white outline-none transition duration-300 focus:border-cyan-400 focus:bg-white/10"
                />

                <input
                  type="email"
                  placeholder="Your Email"
                  className="w-full rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-white outline-none transition duration-300 focus:border-cyan-400 focus:bg-white/10"
                />

                <input
                  type="text"
                  placeholder="Subject"
                  className="w-full rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-white outline-none transition duration-300 focus:border-cyan-400 focus:bg-white/10"
                />

                <textarea
                  rows="6"
                  placeholder="Your Message"
                  className="w-full rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-white outline-none transition duration-300 focus:border-cyan-400 focus:bg-white/10 resize-none"
                />

                {/* Button */}
                <button
                  type="submit"
                  className="group relative overflow-hidden rounded-2xl bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-500 px-8 py-5 text-lg font-semibold text-white shadow-2xl transition-all duration-500 hover:scale-[1.02]"
                >

                  <span className="relative z-10 flex items-center justify-center gap-3">
                    Send Message
                    <FaPaperPlane className="group-hover:translate-x-1 group-hover:-translate-y-1 transition duration-300" />
                  </span>

                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-white/10 transition duration-500"></div>
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Map */}
        <div className="mt-12 overflow-hidden rounded-[36px] border border-white/10 bg-white/5 backdrop-blur-2xl shadow-2xl">

          <iframe
            title="Location map"
            src="https://www.google.com/maps?q=Bhopal%2C%20Madhya%20Pradesh&output=embed"
            className="h-[400px] w-full grayscale hover:grayscale-0 transition duration-700"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}