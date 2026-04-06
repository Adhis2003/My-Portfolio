import { useState } from 'react'
import './App.css'
import Cursor from "./component/Cursor";
import Navbar from "./component/Navbar";
import Footer from "./component/Footer";
import Hero from "./sections/Hero";
import Skills from "./sections/Skills";
import Experience from "./sections/Experience";
import Projects from "./sections/Projects";
import Education from "./sections/Education";
import Contact from "./sections/Contact";
import "./index.css";

export default function App() {
  return (
    <>
      <Cursor />
      <Navbar />
      <Hero />
      <Skills />
      <Experience />
      <Projects />
      <Education />
      <Contact />
      <Footer />
    </>
  );
}