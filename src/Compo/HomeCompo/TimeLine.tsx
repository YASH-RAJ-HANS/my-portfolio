import React from "react";
import { PORTFOLIO_CONFIG } from "../../data/portfolio";
import BlurFade from "../../@/components/magicui/blur-fade";

const TimeLine = () => {
  const { experiences } = PORTFOLIO_CONFIG;

  return (
    <div style={{ zIndex: 10 }} className="w-[82vw] max-xl:w-[90vw] max-md:w-full">
      <ul className="timeline timeline-snap-icon max-md:timeline-compact timeline-vertical">
        {experiences.map((exp, index) => (
          <li key={exp.id} className="w-full mb-2">
            <div className="timeline-middle flex flex-col justify-center items-center">
              <div
                className={`h-5 w-5 rounded-full flex items-center justify-center ${
                  exp.isCurrent
                    ? "bg-emerald-500 ring-4 ring-emerald-500/20"
                    : exp.category === "full-time"
                    ? "bg-indigo-500 ring-2 ring-indigo-500/20"
                    : "bg-zinc-500"
                }`}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                  fill="white"
                  className="h-3 w-3"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <div className="border-l-2 min-h-[200px] mt-4 border-indigo-500/40"></div>
            </div>

            <div
              className={`w-full min-h-[160px] rounded-xl p-5 pl-6 ${
                index % 2 === 0
                  ? "md:timeline-start timeline-end"
                  : "timeline-end"
              } mb-10 group`}
            >
              <BlurFade delay={0.1 + index * 0.08} inView>
                <div className="rounded-2xl border border-zinc-800/80 bg-zinc-900/60 backdrop-blur-md p-5 hover:border-indigo-500/40 transition-all duration-300">
                  {/* Duration + badges */}
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <time className="font-mono text-sm text-indigo-300">
                      {exp.duration}
                    </time>
                    {exp.badge && (
                      <span
                        className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                          exp.isCurrent
                            ? "bg-emerald-500/15 text-emerald-300 border border-emerald-500/30"
                            : "bg-indigo-500/15 text-indigo-300 border border-indigo-500/30"
                        }`}
                      >
                        {exp.badge}
                      </span>
                    )}
                    <span className="text-zinc-500 font-mono text-xs">
                      {exp.typeLabel}
                    </span>
                  </div>

                  {/* Title */}
                  <div className="text-lg font-bold mb-1 text-indigo-100 group-hover:text-white transition-colors duration-300">
                    {exp.role},{" "}
                    <span className="text-zinc-300">{exp.company}</span>
                    {exp.productOrUnit && (
                      <span className="text-zinc-500 font-normal text-sm ml-1">
                        ({exp.productOrUnit})
                      </span>
                    )}
                  </div>

                  {/* Location */}
                  <div className="text-xs text-zinc-500 mb-3 font-mono">
                    📍 {exp.location}
                  </div>

                  {/* Architecture highlight */}
                  <div className="bg-zinc-950/60 border border-zinc-800 rounded-lg px-3 py-2 mb-3 text-xs text-zinc-400">
                    <span className="text-emerald-400 font-semibold">
                      ⚙ Architecture:
                    </span>{" "}
                    {exp.architectureHighlight}
                  </div>

                  {/* Bullet points */}
                  <ul className="space-y-2">
                    {exp.highlights.map((h, hIdx) => (
                      <li
                        key={hIdx}
                        className="flex items-start gap-2 text-sm text-zinc-300 hover:text-white transition-colors duration-300"
                      >
                        <span className="text-emerald-400 mt-0.5 shrink-0">
                          →
                        </span>
                        <span>{h.text}</span>
                        {h.metric && (
                          <span className="shrink-0 ml-auto font-mono text-[11px] text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 rounded-full px-2 py-0.5 hidden sm:inline-block">
                            {h.metric}
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>

                  {/* Tech stack */}
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {exp.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="inline-block rounded-md bg-zinc-800/80 border border-zinc-700/50 px-2 py-0.5 font-mono text-[11px] text-zinc-400 hover:text-white hover:border-indigo-500/40 transition-all duration-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </BlurFade>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TimeLine;
