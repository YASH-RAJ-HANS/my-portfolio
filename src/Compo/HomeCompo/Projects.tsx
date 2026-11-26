import React, { useState } from "react";
import {
  FaGithub,
  FaExternalLinkAlt,
  FaServer,
  FaCode,
  FaLayerGroup,
} from "react-icons/fa";
import { PORTFOLIO_CONFIG } from "../../data/portfolio";
import BlurFade from "../../@/components/magicui/blur-fade";
import { BorderBeam } from "../../@/components/magicui/border-beam";

const Projects: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>("all");
  const [expandedProject, setExpandedProject] = useState<string | null>(null);

  const { projects } = PORTFOLIO_CONFIG;

  const tabs = [
    { label: "All Systems", value: "all", icon: <FaLayerGroup className="mr-2" /> },
    {
      label: "Full-Stack Platform",
      value: "Distributed Full-Stack Platform",
      icon: <FaServer className="mr-2" />,
    },
    {
      label: "Developer Tooling",
      value: "Real-Time Developer Tooling",
      icon: <FaCode className="mr-2" />,
    },
  ];

  const filteredProjects =
    activeTab === "all"
      ? projects
      : projects.filter((p) => p.category === activeTab);

  return (
    <div className="container mx-auto p-4 sm:p-6 w-[84vw] max-md:w-full flex flex-col justify-center items-center z-[10]">
      {/* Tab Section */}
      <div className="flex flex-wrap gap-2 sm:gap-3 mb-10 justify-center p-2 px-4 bg-zinc-900/80 backdrop-blur-md rounded-xl items-center border border-zinc-800/70">
        {tabs.map((tab) => (
          <button
            key={tab.value}
            onClick={() => setActiveTab(tab.value)}
            className={`py-2 px-4 text-sm rounded-lg flex items-center transition-all duration-300 ${
              activeTab === tab.value
                ? "bg-[#5046e6] text-white shadow-lg shadow-indigo-500/25"
                : "bg-zinc-800/80 text-gray-300 hover:bg-zinc-700 hover:text-white"
            }`}
          >
            {tab.icon}
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Bento Project Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-2 w-full">
        {filteredProjects.map((project, idx) => {
          const isExpanded = expandedProject === project.id;
          return (
            <BlurFade key={project.id} delay={0.1 + idx * 0.12} inView>
              <div className="group bg-zinc-900/70 backdrop-blur-md border border-zinc-800/80 hover:border-indigo-500/40 shadow-xl overflow-hidden hover:shadow-2xl hover:shadow-indigo-500/10 transition-all duration-500 flex flex-col rounded-2xl relative h-full">
                <BorderBeam
                  size={250}
                  duration={12}
                  delay={idx * 4}
                  colorFrom="#5046e6"
                  colorTo="#10b981"
                />

                {/* Scale badge */}
                <div className="absolute top-5 right-5 z-10">
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 px-3 py-1 font-mono text-[11px] font-semibold text-emerald-300">
                    ✦ {project.scaleBadge}
                  </span>
                </div>

                {/* Gradient header */}
                <div className="h-1.5 w-full bg-gradient-to-r from-indigo-500 via-purple-500 to-emerald-500"></div>

                <div className="p-6 sm:p-7 flex flex-col flex-1">
                  <span className="font-mono text-xs text-zinc-500 mb-1">
                    {project.category}
                  </span>
                  <h3 className="text-2xl font-bold text-white group-hover:text-indigo-300 transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-sm text-indigo-300/85 font-medium mt-1">
                    {project.tagline}
                  </p>

                  <p className="text-sm text-zinc-400 mt-4 leading-relaxed">
                    {project.summary}
                  </p>

                  {/* Impact metrics */}
                  <div className="grid grid-cols-3 gap-3 mt-5 p-3.5 bg-zinc-950/70 rounded-xl border border-zinc-800/70">
                    {project.caseStudy.impact.map((metric) => (
                      <div key={metric.label} className="text-center">
                        <div className="font-mono text-base sm:text-lg font-bold text-emerald-400">
                          {metric.value}
                        </div>
                        <div className="text-[11px] text-zinc-500 mt-0.5">
                          {metric.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-1.5 mt-4">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-indigo-500/10 border border-indigo-500/20 px-2.5 py-1 font-mono text-xs text-indigo-300 hover:bg-indigo-500/20 transition-colors duration-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Expand toggle */}
                  <button
                    onClick={() =>
                      setExpandedProject(isExpanded ? null : project.id)
                    }
                    className="text-indigo-400 hover:text-indigo-300 text-sm font-semibold mt-5 self-start transition-colors duration-200"
                  >
                    {isExpanded
                      ? "← Hide Architecture"
                      : "→ Inspect Architecture Case Study"}
                  </button>

                  {/* Expandable case study */}
                  <div
                    className={`transition-all duration-500 overflow-hidden ${
                      isExpanded ? "max-h-[2000px] mt-4" : "max-h-0"
                    }`}
                  >
                    <div className="border-t border-zinc-800 pt-4 space-y-4">
                      <div>
                        <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-wider mb-2">
                          🎯 Problem Statement
                        </h4>
                        <p className="text-sm text-zinc-400 leading-relaxed">
                          {project.caseStudy.problem}
                        </p>
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-wider mb-2">
                          ⚙ Architecture &amp; Tech Choices
                        </h4>
                        <ul className="space-y-1.5">
                          {project.caseStudy.architecture.map((point, i) => (
                            <li
                              key={i}
                              className="flex items-start gap-2 text-sm text-zinc-400"
                            >
                              <span className="text-emerald-400 shrink-0">✓</span>
                              {point}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-wider mb-2">
                          🚀 Performance Optimizations
                        </h4>
                        <ul className="space-y-1.5">
                          {project.caseStudy.optimizations.map((opt, i) => (
                            <li
                              key={i}
                              className="flex items-start gap-2 text-sm text-zinc-400"
                            >
                              <span className="text-emerald-400 shrink-0">✓</span>
                              {opt}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Links */}
                  <div className="flex gap-3 mt-auto pt-4 border-t border-zinc-800/60">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm text-zinc-300 hover:text-white transition-colors bg-zinc-800 hover:bg-zinc-700 px-3.5 py-1.5 rounded-lg"
                      >
                        <FaExternalLinkAlt size={12} />
                        Live Site
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm text-zinc-300 hover:text-white transition-colors bg-zinc-800 hover:bg-zinc-700 px-3.5 py-1.5 rounded-lg"
                      >
                        <FaGithub size={14} />
                        Source
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </BlurFade>
          );
        })}
      </div>
    </div>
  );
};

export default Projects;
