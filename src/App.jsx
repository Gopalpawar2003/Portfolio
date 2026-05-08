import logo from './logo.png';
export default function App() {
  return (
    <main className="min-h-screen bg-[#e8ece8] flex items-center justify-center p-6">
      <div className="w-full max-w-6xl rounded-[40px] bg-[#f7f7f5] shadow-2xl overflow-hidden">

        <header className="flex items-center justify-between px-10 py-8">
          <h1 className="text-3xl font-bold">Gopal Pawar</h1>

          <nav className="hidden md:flex gap-8 text-black/70">
            <a href="#">Home</a>
            <a href="#">Projects</a>
            <a href="#">Skills</a>
            <a href="#">Contact</a>
          </nav>

          <button className="px-5 py-2 rounded-full bg-black text-white">
            Resume
          </button>
        </header>

        <section className="px-10 py-24 text-center">
          <div className="w-[300px] h-[400px] mx-auto rounded-t-[180px] rounded-b-[40px] overflow-hidden bg-gray-300 mb-10">
            <img
              src={logo}
              className="w-full h-full object-cover grayscale"
            />
          </div>

          <h2 className="text-6xl font-black text-black mb-6">
            Gopal Pawar
          </h2>

          <p className="text-xl text-black/60 uppercase tracking-[0.3em] mb-10">
            Full Stack Developer // MERN Stack Developer
          </p>

          <div className="flex justify-center gap-4">
            <button className="px-8 py-4 rounded-full bg-black text-white">
              View Projects
            </button>

            <button className="px-8 py-4 rounded-full border border-black/10 bg-white">
              Contact Me
            </button>
          </div>
        </section>

        <section className="px-10 py-20 bg-white">
          <h3 className="text-5xl font-black mb-14 text-center">
            Featured Projects
          </h3>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              'E-Commerce App',
              'Task Manager',
              'Analytics Dashboard'
            ].map((project) => (
              <div
                key={project}
                className="rounded-[30px] border border-black/5 p-8 shadow-lg"
              >
                <div className="h-52 rounded-2xl bg-gradient-to-br from-blue-200 to-purple-200 mb-6" />

                <h4 className="text-2xl font-bold mb-4">
                  {project}
                </h4>

                <p className="text-black/60 mb-6">
                  Modern MERN stack application built with scalable architecture.
                </p>

                <div className="flex gap-3">
                  <button className="px-4 py-2 rounded-full bg-black text-white text-sm">
                    GitHub
                  </button>

                  <button className="px-4 py-2 rounded-full border border-black/10 text-sm">
                    Live Demo
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        <footer className="px-10 py-8 text-center text-black/50">
          © 2026 Gopal Pawar • MERN Stack Developer
        </footer>
      </div>
    </main>
  );
}
