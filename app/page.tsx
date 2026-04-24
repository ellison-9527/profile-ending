"use client";

import Navigation from "@/components/Navigation";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Experience from "@/components/sections/Experience";
import Projects from "@/components/sections/Projects";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/Footer";
import BackgroundSystem from "@/components/BackgroundSystem";
import CustomCursor from "@/components/CustomCursor";

export default function Home() {
  return (
    <>
      <BackgroundSystem />
      <CustomCursor />
      <Navigation />
      <main className="main-with-sidebar">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
