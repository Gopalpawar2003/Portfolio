import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Projects from './components/Projects';
import About from './components/About';
import Testimonials from './components/Testimonials';
import Skills from './components/Skills';
import GetInTouch from './components/GetInTouch';
import Footer from './components/Footer';
import Contact from './components/Contact';
import Education from './components/Education';

export default function App() {
  return (
    <div className="min-h-screen w-full pt-32 pb-12">
      <Header />

      <main className="w-full">
        <Hero />
        <Projects />
        <About />
        <Education />
        <Testimonials />
        <Skills />
        <GetInTouch />
        <Contact />
        <Footer />
      </main>
    </div>
  );
}
