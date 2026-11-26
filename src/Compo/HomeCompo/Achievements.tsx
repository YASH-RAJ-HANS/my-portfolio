import React, { useState } from "react";
import { PORTFOLIO_CONFIG } from "../../data/portfolio";
import BlurFade from "../../@/components/magicui/blur-fade";
import { BorderBeam } from "../../@/components/magicui/border-beam";

const Achievements: React.FC = () => {
  const [expandedIndices, setExpandedIndices] = useState<number[]>([0]);
  const { achievements, education } = PORTFOLIO_CONFIG;

  const toggleExpand = (index: number) => {
    setExpandedIndices((prev) =>
      prev.includes(index)
        ? prev.filter((i) => i !== index)
        : [...prev, index]
    );
  };

  return (
    <div className="container mx-auto px-4 py-6 sm:px-6 md:py-8 w-[82vw] max-md:w-full">
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 text-center">
        Education &amp; Achievements
      </h2>
      <p className="text-center text-zinc-400 text-sm mb-8 max-w-2xl mx-auto">
        Academic foundation and competitive engineering recognition
      </p>

      {/* Education Card with BorderBeam */}
      <BlurFade delay={0.1} inView>
        <div className="relative mb-8 border border-indigo-500/30 rounded-2xl p-6 bg-gradient-to-br from-indigo-950/40 to-zinc-900/70 hover:border-indigo-500/50 transition-all duration-500 overflow-hidden">
          <BorderBeam
            size={220}
            duration={14}
            colorFrom="#5046e6"
            colorTo="#10b981"
          />
          <div className="flex items-start justify-between flex-wrap gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-2xl">🎓</span>
                <h3 className="text-xl font-bold text-white">
                  {education.institution}
                </h3>
              </div>
              <p className="text-sm text-indigo-300 font-medium">
                {education.degree}
              </p>
              <div className="flex items-center gap-4 mt-2 text-xs text-zinc-400 font-mono">
                <span>📅 {education.duration}</span>
                <span>📍 {education.location}</span>
              </div>
            </div>
            <span className="inline-flex items-center rounded-full bg-emerald-500/15 border border-emerald-500/30 px-4 py-2 font-mono text-sm font-bold text-emerald-300">
              CGPA: {education.cgpa}
            </span>
          </div>
          <ul className="mt-4 space-y-1.5">
            {education.highlights.map((h, i) => (
              <li
                key={i}
                className="flex items-start gap-2 text-sm text-zinc-400"
              >
                <span className="text-emerald-400 mt-0.5">•</span>
                {h}
              </li>
            ))}
          </ul>
        </div>
      </BlurFade>

      {/* Achievement Cards */}
      <div className="space-y-4">
        {achievements.map((achievement, index) => (
          <BlurFade key={achievement.id} delay={0.12 + index * 0.08} inView>
            <div
              onClick={() => toggleExpand(index)}
              className={`border rounded-2xl p-5 md:p-6 shadow-sm hover:shadow-lg cursor-pointer transition-all duration-500 transform hover:scale-[1.01] ${
                expandedIndices.includes(index)
                  ? "bg-zinc-800/50 border-amber-500/30"
                  : "border-zinc-800 bg-zinc-900/40 hover:border-zinc-700"
              }`}
            >
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <span className="text-xl">🏆</span>
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-white">
                      {achievement.title}
                    </h3>
                    <span className="text-xs text-zinc-500 font-mono">
                      {achievement.subtitle}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="hidden sm:inline-flex items-center rounded-full bg-emerald-500/15 border border-emerald-500/30 px-3 py-1 font-mono text-xs font-semibold text-emerald-300">
                    {achievement.highlight}
                  </span>
                  <span className="text-2xl text-zinc-500">
                    {expandedIndices.includes(index) ? "−" : "+"}
                  </span>
                </div>
              </div>
              <div
                className={`transition-all duration-500 overflow-hidden ${
                  expandedIndices.includes(index) ? "max-h-[1000px]" : "max-h-0"
                }`}
              >
                <p className="mt-3 text-sm sm:text-base text-gray-400 pl-9">
                  {achievement.description}
                </p>
                <div className="sm:hidden mt-2 pl-9">
                  <span className="inline-flex items-center rounded-full bg-emerald-500/15 border border-emerald-500/30 px-3 py-1 font-mono text-xs font-semibold text-emerald-300">
                    {achievement.highlight}
                  </span>
                </div>
              </div>
            </div>
          </BlurFade>
        ))}
      </div>
    </div>
  );
};

export default Achievements;
