import React, { useState } from "react";
import { PORTFOLIO_CONFIG } from "../../data/portfolio";
import Skillsvg from "../../app/Skill.svg";
import BlurFade from "../../@/components/magicui/blur-fade";
import { MagicCard } from "../../@/components/magicui/magic-card";
import TagSphere from "./TagSphere";

const Skills = () => {
  const [filter, setFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const { skillCategories } = PORTFOLIO_CONFIG;

  const categoryStyles: Record<
    string,
    { gradient: string; border: string; span: string; magic: string }
  > = {
    languages: {
      gradient: "from-blue-950/60 to-zinc-900/90",
      border: "border-blue-500/30 hover:border-blue-400/60",
      span: "lg:col-span-1",
      magic: "#1d4ed8",
    },
    backend: {
      gradient: "from-emerald-950/60 to-zinc-900/90",
      border: "border-emerald-500/30 hover:border-emerald-400/60",
      span: "lg:col-span-2",
      magic: "#059669",
    },
    frontend: {
      gradient: "from-cyan-950/60 to-zinc-900/90",
      border: "border-cyan-500/30 hover:border-cyan-400/60",
      span: "lg:col-span-1",
      magic: "#0891b2",
    },
    cloud: {
      gradient: "from-orange-950/60 to-zinc-900/90",
      border: "border-orange-500/30 hover:border-orange-400/60",
      span: "lg:col-span-1",
      magic: "#ea580c",
    },
    databases: {
      gradient: "from-rose-950/60 to-zinc-900/90",
      border: "border-rose-500/30 hover:border-rose-400/60",
      span: "lg:col-span-1",
      magic: "#e11d48",
    },
    "testing-security": {
      gradient: "from-amber-950/60 to-zinc-900/90",
      border: "border-amber-500/30 hover:border-amber-400/60",
      span: "lg:col-span-1",
      magic: "#d97706",
    },
    "core-cs": {
      gradient: "from-purple-950/60 to-zinc-900/90",
      border: "border-purple-500/30 hover:border-purple-400/60",
      span: "lg:col-span-2",
      magic: "#7c3aed",
    },
  };

  const filteredCategories = skillCategories
    .filter((cat) => filter === "all" || cat.id === filter)
    .map((cat) => ({
      ...cat,
      skills: searchQuery
        ? cat.skills.filter((s) =>
            s.toLowerCase().includes(searchQuery.toLowerCase())
          )
        : cat.skills,
    }))
    .filter((cat) => cat.skills.length > 0);

  const totalSkillCount = skillCategories.reduce(
    (sum, c) => sum + c.skills.length,
    0
  );

  return (
    <div className="flex flex-col w-full items-center justify-center relative pt-24 sm:pt-32">
      <img
        src={Skillsvg}
        alt=""
        className="absolute top-0 opacity-35 z-[0] w-full pointer-events-none"
      />

      {/* Interactive 3D Tech Icon Globe + Summary */}
      <div className="z-[10] w-[82vw] max-md:w-[94vw] mb-12 rounded-3xl border border-zinc-800/80 bg-zinc-900/60 backdrop-blur-md p-8 sm:p-12 flex flex-col lg:flex-row items-center justify-between gap-10">
        <div className="lg:w-5/12 space-y-4 text-center lg:text-left">
          <span className="inline-block rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3.5 py-1.5 font-mono text-xs text-indigo-300">
            Interactive 3D Tech Sphere · {totalSkillCount}+ Production Skills
          </span>
          <h3 className="text-2xl sm:text-3xl font-bold text-white">
            Full-Spectrum Engineering Stack
          </h3>
          <p className="text-sm text-zinc-400 leading-relaxed max-w-xl">
            Move your cursor over the 3D tech globe to rotate through the tools,
            frameworks, databases, and cloud platforms I use to ship
            low-latency distributed systems.
          </p>
        </div>
        <div className="lg:w-7/12 flex items-center justify-center overflow-visible p-6 sm:p-10 min-h-[360px]">
          <TagSphere Size={1.2} />
        </div>
      </div>

      {/* Filter bar */}
      <div className="z-[10] flex flex-wrap items-center justify-center gap-2.5 mb-8 w-[82vw] max-md:w-full px-4">
        <div className="relative">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search 65+ skills..."
            className="bg-zinc-900/90 border border-zinc-700 rounded-lg px-3.5 py-2 text-sm text-white placeholder:text-zinc-500 focus:border-indigo-500 focus:outline-none w-52"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white text-xs"
            >
              ✕
            </button>
          )}
        </div>

        <button
          onClick={() => setFilter("all")}
          className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-all duration-300 ${
            filter === "all"
              ? "bg-[#5046e6] text-white shadow-md shadow-indigo-500/20"
              : "bg-zinc-800/90 text-zinc-400 hover:text-white hover:bg-zinc-700"
          }`}
        >
          All Domains ({totalSkillCount})
        </button>
        {skillCategories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setFilter(cat.id)}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-all duration-300 ${
              filter === cat.id
                ? "bg-[#5046e6] text-white shadow-md shadow-indigo-500/20"
                : "bg-zinc-800/90 text-zinc-400 hover:text-white hover:bg-zinc-700"
            }`}
          >
            {cat.shortLabel}
          </button>
        ))}
      </div>

      {/* Asymmetric Bento Grid */}
      <div className="z-[10] w-[82vw] max-md:w-full px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {filteredCategories.map((cat, idx) => {
          const style = categoryStyles[cat.id] || {
            gradient: "from-zinc-900 to-zinc-950",
            border: "border-zinc-700",
            span: "lg:col-span-1",
            magic: "#5046e6",
          };
          return (
            <BlurFade
              key={cat.id}
              delay={0.06 + idx * 0.06}
              inView
              className={filter === "all" ? style.span : "lg:col-span-1"}
            >
              <MagicCard
                gradientColor={style.magic}
                className={`h-full w-full items-start justify-start bg-gradient-to-br ${style.gradient} backdrop-blur-md border ${style.border} rounded-2xl p-6 transition-all duration-500 hover:scale-[1.015] hover:shadow-2xl`}
              >
                <div className="w-full text-left">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <h3 className="text-lg font-bold text-white">{cat.label}</h3>
                    <span className="font-mono text-[11px] text-zinc-300 bg-zinc-800/80 px-2 py-0.5 rounded-md">
                      {cat.skills.length}
                    </span>
                  </div>
                  <p className="text-xs text-zinc-400 mb-4">{cat.description}</p>

                  <div className="flex flex-wrap gap-2">
                    {cat.skills.map((skill) => (
                      <span
                        key={skill}
                        className="inline-block rounded-lg bg-zinc-900/80 border border-zinc-700/60 px-3 py-1.5 font-mono text-xs text-zinc-200 hover:text-white hover:bg-zinc-800 hover:border-indigo-400/50 transition-all duration-300 cursor-default"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </MagicCard>
            </BlurFade>
          );
        })}
      </div>

      {filteredCategories.length === 0 && (
        <div className="z-[10] text-zinc-500 text-sm py-12">
          No skills matched &ldquo;{searchQuery}&rdquo;
        </div>
      )}
    </div>
  );
};

export default Skills;
