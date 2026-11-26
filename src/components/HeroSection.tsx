import React from "react";
import {
  ArrowDownRight,
  Code2,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Server,
} from "lucide-react";
import { PORTFOLIO_CONFIG } from "../data/portfolio";

const HeroSection: React.FC = () => {
  const { personal, social, heroMetrics } = PORTFOLIO_CONFIG;

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative overflow-hidden border-b border-zinc-200 bg-engineering-grid dark:border-zinc-800/80"
    >
      {/* Subtle radial accent */}
      <div className="pointer-events-none absolute -top-24 left-1/2 h-80 w-[44rem] -translate-x-1/2 rounded-full bg-emerald-500/10 blur-3xl dark:bg-emerald-500/10" />

      <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-16 sm:px-6 sm:pb-20 sm:pt-24 lg:px-8">
        {/* Status & Location Pill */}
        <div className="mb-6 flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs font-medium text-emerald-700 dark:text-emerald-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            {personal.shortRole}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-300 bg-white/80 px-3 py-1 font-mono text-xs text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-400">
            <MapPin className="h-3.5 w-3.5 text-zinc-400" />
            {personal.location}
          </span>
        </div>

        {/* Name & Headline */}
        <div className="max-w-4xl space-y-5">
          <h1 className="text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-5xl lg:text-6xl">
            {personal.fullName}
          </h1>
          <p className="text-xl font-semibold leading-snug text-zinc-800 dark:text-zinc-200 sm:text-2xl">
            {personal.headline}
          </p>
          <p className="max-w-3xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-lg">
            {personal.summary}
          </p>
        </div>

        {/* Primary CTAs */}
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => scrollTo("experience")}
            className="inline-flex items-center gap-2 rounded-lg bg-zinc-900 px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-zinc-800 dark:bg-emerald-500 dark:text-zinc-950 dark:hover:bg-emerald-400"
          >
            <Server className="h-4 w-4" />
            View Experience
          </button>

          <button
            type="button"
            onClick={() => scrollTo("projects")}
            className="inline-flex items-center gap-2 rounded-lg border border-zinc-300 bg-white px-5 py-2.5 text-sm font-semibold text-zinc-900 transition-colors hover:border-zinc-400 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:border-zinc-600 dark:hover:bg-zinc-800"
          >
            Explore Systems
            <ArrowDownRight className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => scrollTo("contact")}
            className="inline-flex items-center gap-2 rounded-lg border border-zinc-300 bg-white px-5 py-2.5 text-sm font-semibold text-zinc-900 transition-colors hover:border-zinc-400 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:border-zinc-600 dark:hover:bg-zinc-800"
          >
            <Mail className="h-4 w-4" />
            Get in Touch
          </button>
        </div>

        {/* Social Quick Links */}
        <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-zinc-600 dark:text-zinc-400">
          <a
            href={social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-zinc-900 dark:hover:text-zinc-100"
          >
            <Linkedin className="h-4 w-4" />
            <span>LinkedIn</span>
          </a>
          <span className="text-zinc-300 dark:text-zinc-700">•</span>
          <a
            href={social.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-zinc-900 dark:hover:text-zinc-100"
          >
            <Github className="h-4 w-4" />
            <span>GitHub</span>
          </a>
          <span className="text-zinc-300 dark:text-zinc-700">•</span>
          <a
            href={social.leetcode}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-zinc-900 dark:hover:text-zinc-100"
          >
            <Code2 className="h-4 w-4 text-amber-500" />
            <span>LeetCode ({social.leetcodeStats})</span>
          </a>
        </div>

        {/* Key Metrics Strip */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {heroMetrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-xl border border-zinc-200 bg-white/90 p-5 shadow-sm backdrop-blur-sm transition-colors hover:border-emerald-500/40 dark:border-zinc-800 dark:bg-zinc-900/70"
            >
              <div className="font-mono text-2xl font-bold tracking-tight text-zinc-900 dark:text-emerald-400 sm:text-3xl">
                {metric.value}
              </div>
              <div className="mt-1 text-sm font-semibold text-zinc-800 dark:text-zinc-100">
                {metric.label}
              </div>
              <div className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                {metric.detail}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
