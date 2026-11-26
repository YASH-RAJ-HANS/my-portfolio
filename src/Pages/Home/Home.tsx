import React from "react";
import Hero from "../../Compo/HomeCompo/Hero";
import ProgressSection from "../../Compo/HomeCompo/ProgressSection";
import Name from "../../Compo/HomeCompo/Name";
import Projects from "../../Compo/HomeCompo/Projects";
import Achievements from "../../Compo/HomeCompo/Achievements";
import ContactMe from "../../Compo/HomeCompo/Contactme";
import FAQ from "../../Compo/HomeCompo/Faq";
import Skills from "../../Compo/HomeCompo/Skills";
import { RetroGridDemo } from "../../Compo/HomeCompo/Retro";
import Skillsvg from "../../app/Skill.svg";
import Milestone from "../../app/Milestone.svg";

const Home = () => {
  return (
    <>
      {/* Hero Section with 3D Card Carousel */}
      <div className="h-[100vh] text-white flex justify-center items-center w-full overflow-hidden">
        <Hero />
      </div>

      {/* Experience Timeline with RetroGrid + SVGs */}
      <section id="journey">
        <RetroGridDemo />
      </section>

      {/* Projects Section */}
      <section id="project">
        <div className="relative flex items-center justify-center flex-col w-full mb-16 pt-52 sm:pt-60">
          <img
            src={Skillsvg}
            alt=""
            className="absolute top-0 opacity-50 z-[1] w-full pointer-events-none"
          />
          <div className="text-4xl font-bold my-8 mt-16 z-[10]">
            Shipped Systems
          </div>
          <Projects />
        </div>
      </section>



      {/* Key Metrics with MagicCard + NumberTicker */}
      <div className="relative flex items-center justify-center flex-col w-full z-[0] mb-8 pt-20">
        <img
          src={Milestone}
          alt=""
          className="absolute top-0 opacity-50 w-full min-h-[300px] pointer-events-none"
        />
        <div className="text-4xl font-bold mt-48 sm:mt-56 z-[10]">
          Key Metrics
        </div>
        <ProgressSection />
      </div>

      {/* Skills Section (Bento grid + filter + search) */}
      <div
        id="skills"
        className="relative flex items-center justify-center flex-col w-full z-[0] mb-16 pt-28 sm:pt-36"
      >
        <img
          src={Skillsvg}
          alt=""
          className="absolute top-0 opacity-70 w-full min-h-[300px] pointer-events-none"
        />
        <div className="z-[10] p-4 text-4xl font-bold my-6 max-md:text-2xl mb-8 mt-24 sm:mt-32">
          Technical Skills Matrix
        </div>
        <Skills />
      </div>





      {/* Name Reveal (SVG crystal diff slider) */}
      <Name />

      {/* Education & Achievements */}
      <section id="achievements">
        <div className="flex items-center justify-center flex-col w-full z-[0] mt-12 mb-12">
          <Achievements />
        </div>
      </section>

      {/* FAQ */}
      <FAQ />

      {/* Contact Section (Bento grid with copy-to-clipboard) */}
      <section id="contact">
        <ContactMe />
      </section>
    </>
  );
};

export default Home;
