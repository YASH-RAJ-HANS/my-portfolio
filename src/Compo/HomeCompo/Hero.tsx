import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { cards } from "./Data";
import Loader from "../Loader";
import { PORTFOLIO_CONFIG } from "../../data/portfolio";

const Hero = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const navigate = useNavigate();

  const nextCard = () => {
    setActiveIndex((prevIndex) => (prevIndex + 1) % cards.length);
  };

  useEffect(() => {
    const intervalId = setInterval(nextCard, 5000);
    return () => clearInterval(intervalId);
  }, [activeIndex]);

  const { personal, heroMetrics } = PORTFOLIO_CONFIG;

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div
      className="h-screen w-[98vw] max-xl:w-[100vw] max-md:h-[85vh] max-sm:h-[78vh] bg-cover flex items-center bg-center transition-all duration-1000 ease-out relative"
      style={{
        position: "relative",
        overflow: "hidden",
        opacity: "92%",
        backgroundImage: `url(${cards[activeIndex].imageUrl})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div
        className="absolute inset-0 bg-gradient-to-b from-black/40 via-zinc-950/60 to-zinc-950"
        style={{ zIndex: 5 }}
      ></div>

      {/* Info Panel (no text animations) */}
      <div
        style={{ zIndex: 5 }}
        className="absolute h-[100vh] w-[34vw] max-xl:w-[44vw] max-md:w-[75vw] max-sm:w-[92vw] flex flex-col bg-opacity-80 justify-center overflow-hidden pt-16 py-10 bg-zinc-950/90 backdrop-blur-md px-10 max-sm:px-6 border-r border-zinc-800/60 gap-5 max-xl:gap-4 max-lg:gap-3"
      >
        {/* Status badge */}
        <div className="flex items-center gap-2 mb-1">
          <span className="inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500"></span>
          <span className="text-emerald-400 font-mono text-xs tracking-wider uppercase">
            {personal.shortRole}
          </span>
        </div>

        <p className="text-5xl font-extrabold tracking-tight opacity-100 max-lg:text-3xl max-xl:text-4xl leading-tight">
          YASH RAJ <span className="text-[#5046e6]">HANS</span>
        </p>

        <h2 className="text-[1.05rem] max-lg:text-[0.85rem] text-zinc-200 leading-relaxed font-medium">
          Backend &amp; Full-Stack Software Engineer 🚀 | Distributed Systems 🔥
          | Microservices 💻 | Real-Time Architectures ⚡
        </h2>

        <div className="text-[0.85rem] max-lg:text-[0.75rem] text-zinc-400 leading-relaxed">
          <p>
            → Engineering{" "}
            <span className="font-semibold text-indigo-400">
              low-latency Java/Spring Boot
            </span>{" "}
            microservices for Octro&apos;s Lucky Time Slots (
            <span className="font-semibold text-emerald-400">
              5M+ downloads
            </span>
            )
            <br />→ Scaling with{" "}
            <span className="font-semibold text-indigo-400">
              Redis, WebSockets, AWS, Docker
            </span>{" "}
            &amp; Jenkins CI/CD
            <br />→ Former Full Stack Lead @ Neugence · 99.9% Live-Ops Uptime
          </p>
        </div>

        {/* Metric pills */}
        <div className="flex flex-wrap gap-2 mt-1 max-md:hidden">
          {heroMetrics.map((m) => (
            <span
              key={m.label}
              className="inline-flex items-center gap-1.5 rounded-full border border-zinc-700/80 bg-zinc-900/90 px-3 py-1 font-mono text-[11px] text-zinc-300"
            >
              <span className="font-bold text-emerald-400">{m.value}</span>
              <span className="text-zinc-500">{m.label}</span>
            </span>
          ))}
        </div>

        <div className="flex gap-3 mt-2 flex-wrap">
          <button
            onClick={() => scrollTo("project")}
            className="px-5 py-2.5 rounded-lg bg-[#5046e6] text-white text-sm font-semibold hover:bg-[#4338ca] transition-colors duration-200 shadow-lg shadow-indigo-500/25"
          >
            Explore Systems
          </button>
          <button
            onClick={() => navigate("/resume")}
            className="px-5 py-2.5 rounded-lg border border-emerald-500/40 bg-emerald-500/10 text-emerald-300 text-sm font-semibold hover:bg-emerald-500/20 transition-colors duration-200"
          >
            Interactive Resume
          </button>
          <button
            onClick={() => scrollTo("journey")}
            className="px-4 py-2.5 rounded-lg border border-zinc-700 bg-zinc-900/60 text-zinc-300 text-sm font-semibold hover:border-zinc-500 hover:text-white transition-colors duration-200"
          >
            Experience
          </button>
        </div>
      </div>

      {/* Loader bar */}
      <div className="absolute top-16 left-[34vw] z-[6] max-xl:left-[44vw] max-lg:opacity-0">
        <Loader key={activeIndex} />
      </div>

      {/* 3D Card Carousel */}
      <div className="flex items-center justify-between mx-auto">
        <div className="absolute w-[40vw] bottom-4 max-md:bottom-0 right-0 max-2xl:right-0 h-[30vh] sm:right-[180px] lg:right-0 max-sm:right-[115px] px-4">
          {cards.map((card, index) => {
            const angle =
              ((index - activeIndex + cards.length) % cards.length) * 45;
            const isActive = index === activeIndex;
            return (
              <div
                key={index}
                className={`absolute bottom-14 w-[300px] h-[200px] max-lg:w-[270px] max-lg:h-[180px] max-md:w-[210px] max-md:h-[150px]
                  max-sm:w-[170px] max-sm:h-[116px] bg-gradient-to-r from-purple-500 to-pink-500 shadow-2xl flex items-center justify-center text-xl text-white font-semibold cursor-pointer
                  transition-transform duration-700 ease-in-out transform origin-center ${
                    isActive
                      ? "z-20 scale-150 max-sm:scale-95 shadow-2xl border-spacing-1 border-2 border-gray-200"
                      : "z-10 scale-90 opacity-80 max-sm:scale-125 border-purple-900"
                  }`}
                style={{
                  backgroundImage: `url(${cards[index]?.imageUrl})`,
                  backgroundSize: "cover",
                  backgroundRepeat: "no-repeat",
                  transform: isActive
                    ? `translateZ(16vw) scale(1.2)`
                    : `rotateY(${
                        angle - 30
                      }deg) translate(15vw) scale(1) rotateY(${20}deg) skewX(0deg)`,
                  borderRadius: isActive ? "12px" : "6px",
                }}
                onClick={() => setActiveIndex(index)}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Hero;
