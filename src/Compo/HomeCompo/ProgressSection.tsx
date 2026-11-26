import React, { useState } from "react";
import { MagicCard } from "../../@/components/magicui/magic-card";
import NumberTicker from "../../@/components/magicui/number-ticker";
import BlurFade from "../../@/components/magicui/blur-fade";

interface MetricCardItem {
  id: string;
  tickerValue: number;
  prefix?: string;
  suffix: string;
  title: string;
  subtitle: string;
  detail: string;
  tag: string;
  gradientColor: string;
  borderColor: string;
  color: string;
}

const ProgressSection = () => {
  const [selectedId, setSelectedId] = useState<string>("downloads");

  const cardData: MetricCardItem[] = [
    {
      id: "downloads",
      tickerValue: 5,
      suffix: "M+",
      title: "Game Scale @ Octro 🎮",
      subtitle: "Backend for Lucky Time Slots",
      detail:
        "Engineering low-latency Java & Spring Boot microservices with WebSockets and Redis for Octro Inc.'s Lucky Time Slots & Teen Patti live-ops (5M+ downloads).",
      tag: "Octro Inc. · MTS",
      gradientColor: "from-emerald-900/70 to-zinc-950",
      borderColor: "border-emerald-500/30",
      color: "#10b981",
    },
    {
      id: "uptime",
      tickerValue: 99,
      suffix: ".9%",
      title: "Live-Ops Uptime ⚡",
      subtitle: "Peak concurrent traffic reliability",
      detail:
        "Maintained 99.9% production availability during peak concurrent multiplayer traffic via proactive monitoring and rapid hotfixing.",
      tag: "Production Reliability",
      gradientColor: "from-purple-900/70 to-zinc-950",
      borderColor: "border-purple-500/30",
      color: "#9333ea",
    },
    {
      id: "scalability",
      tickerValue: 40,
      suffix: "%",
      title: "Scalability Gain 📈",
      subtitle: "Monolith → Microservices",
      detail:
        "Spearheaded migration from monolithic prototypes to containerized AWS Lambda, Docker, and Jenkins microservices.",
      tag: "Cloud & DevOps",
      gradientColor: "from-blue-900/70 to-zinc-950",
      borderColor: "border-blue-500/30",
      color: "#3b82f6",
    },
    {
      id: "leetcode",
      tickerValue: 850,
      suffix: "+",
      title: "LeetCode Solved 🧠",
      subtitle: "1800+ Contest Rating",
      detail:
        "Solved 850+ algorithmic challenges across graphs, DP, trees, and concurrency with an 1800+ competitive contest rating.",
      tag: "DSA Mastery",
      gradientColor: "from-amber-900/70 to-zinc-950",
      borderColor: "border-amber-500/30",
      color: "#d97706",
    },
    {
      id: "efficiency",
      tickerValue: 35,
      suffix: "%",
      title: "Efficiency Boost 🚀",
      subtitle: "Distributed caching & queries",
      detail:
        "Boosted backend request-handling efficiency by 35% using distributed Redis caching strategies and optimized query management.",
      tag: "Performance",
      gradientColor: "from-cyan-900/70 to-zinc-950",
      borderColor: "border-cyan-500/30",
      color: "#06b6d4",
    },
    {
      id: "coverage",
      tickerValue: 85,
      suffix: "%+",
      title: "Test Coverage 🛡️",
      subtitle: "JUnit, Mockito & Spring Security",
      detail:
        "Enforced enterprise security with Spring Security + RBAC and achieved 85%+ unit and integration test coverage.",
      tag: "Quality & Auth",
      gradientColor: "from-indigo-900/70 to-zinc-950",
      borderColor: "border-indigo-500/30",
      color: "#5046e6",
    },
    {
      id: "users",
      tickerValue: 1000,
      suffix: "+",
      title: "Active Users Led 🌐",
      subtitle: "Acehub.ai real-time platform",
      detail:
        "Architected Python FastAPI + Redis Pub/Sub real-time feed engine driving a 40% jump in content engagement at Neugence.",
      tag: "Neugence · Lead",
      gradientColor: "from-rose-900/70 to-zinc-950",
      borderColor: "border-rose-500/30",
      color: "#e11d48",
    },
    {
      id: "hackathons",
      tickerValue: 55,
      prefix: "₹",
      suffix: "K+",
      title: "Hackathon Prizes 🏆",
      subtitle: "Rajasthan Police & HackOverflow",
      detail:
        "2nd Runner-Up at Rajasthan Police Hackathon 1.0 (₹25,000) & 3rd Rank / 600 teams at HackOverflow 4.0 (₹30,000).",
      tag: "Competitive Wins",
      gradientColor: "from-teal-900/70 to-zinc-950",
      borderColor: "border-teal-500/30",
      color: "#14b8a6",
    },
  ];

  const activeMetric =
    cardData.find((c) => c.id === selectedId) || cardData[0];

  return (
    <div className="z-[10] w-[84vw] max-md:w-[94vw] py-16 flex flex-col items-center gap-8">
      {/* Interactive Selected Metric Inspector Banner */}
      <div className="w-full rounded-2xl border border-zinc-800 bg-zinc-900/80 backdrop-blur-md p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xl">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="inline-block h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-mono text-xs uppercase tracking-wider text-emerald-400">
              {activeMetric.tag}
            </span>
          </div>
          <h3 className="text-lg sm:text-xl font-bold text-white">
            {activeMetric.title} —{" "}
            <span className="font-mono text-indigo-400">
              {activeMetric.prefix || ""}
              {activeMetric.tickerValue}
              {activeMetric.suffix}
            </span>
          </h3>
          <p className="text-sm text-zinc-400 max-w-3xl">
            {activeMetric.detail}
          </p>
        </div>
        <span className="shrink-0 font-mono text-[11px] text-zinc-500 border border-zinc-800 rounded-lg px-3 py-1.5 bg-zinc-950/60">
          Click any metric card to inspect
        </span>
      </div>

      {/* 8-Card Interactive Bento Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 w-full">
        {cardData.map((card, index) => {
          const isSelected = card.id === selectedId;
          return (
            <BlurFade key={card.id} delay={0.05 + index * 0.05} inView>
              <div
                onClick={() => setSelectedId(card.id)}
                className="relative cursor-pointer h-full"
              >
                <MagicCard
                  className={`relative bg-gradient-to-br ${
                    card.gradientColor
                  } flex-col items-center justify-center shadow-xl border ${
                    isSelected
                      ? "border-emerald-400/80 ring-2 ring-emerald-500/30 scale-[1.03]"
                      : card.borderColor
                  } transition-all duration-300 hover:scale-[1.03] rounded-2xl min-h-[210px] p-6 text-center`}
                  gradientColor={card.color}
                >
                  <p className="whitespace-pre-wrap text-4xl sm:text-5xl font-extrabold tracking-tight text-white font-mono">
                    {card.prefix || ""}
                    <NumberTicker
                      className="text-white"
                      value={card.tickerValue}
                    />
                    {card.suffix}
                  </p>
                  <p className="mt-2 text-base font-bold tracking-tight text-zinc-100">
                    {card.title}
                  </p>
                  <hr className="border-t border-zinc-600/40 w-8/12 my-2.5" />
                  <p className="text-xs text-zinc-400">{card.subtitle}</p>
                </MagicCard>
              </div>
            </BlurFade>
          );
        })}
      </div>
    </div>
  );
};

export default ProgressSection;
