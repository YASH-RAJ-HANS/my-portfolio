import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Command,
  FileText,
  LayoutGrid,
  Moon,
  Sun,
} from "lucide-react";
import { PORTFOLIO_CONFIG, ProjectCaseStudy } from "../../data/portfolio";
import { useTheme } from "../../context/ThemeContext";
import HeroSection from "../../components/HeroSection";
import ExperienceSection from "../../components/ExperienceSection";
import ProjectsSection from "../../components/ProjectsSection";
import SkillsSection from "../../components/SkillsSection";
import EducationAchievementsSection from "../../components/EducationAchievementsSection";
import ContactSection from "../../components/ContactSection";
import ProjectModal from "../../components/ProjectModal";
import CommandPalette from "../../components/CommandPalette";

type ViewMode = "interactive" | "sheet";

const ResumePage: React.FC = () => {
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();
  const [viewMode, setViewMode] = useState<ViewMode>("interactive");
  const [selectedProject, setSelectedProject] =
    useState<ProjectCaseStudy | null>(null);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);

  const {
    personal,
    social,
    experiences,
    projects,
    skillCategories,
    education,
    achievements,
  } = PORTFOLIO_CONFIG;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 transition-colors duration-300 dark:bg-zinc-950 dark:text-zinc-100 pt-24 pb-16">
      {/* Sticky Resume Control Bar */}
      <div className="sticky top-[12vh] z-30 border-b border-zinc-200/80 bg-white/85 backdrop-blur-md dark:border-zinc-800/80 dark:bg-zinc-950/85 no-print">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => navigate("/")}
              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-3 py-1.5 text-xs font-semibold text-zinc-800 transition-colors hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Home
            </button>

            <div className="inline-flex rounded-lg border border-zinc-200 bg-zinc-100 p-0.5 dark:border-zinc-800 dark:bg-zinc-900">
              <button
                type="button"
                onClick={() => setViewMode("interactive")}
                className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1 text-xs font-semibold transition-all ${
                  viewMode === "interactive"
                    ? "bg-white text-zinc-900 shadow-sm dark:bg-zinc-800 dark:text-emerald-400"
                    : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200"
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" />
                Interactive View
              </button>
              <button
                type="button"
                onClick={() => setViewMode("sheet")}
                className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1 text-xs font-semibold transition-all ${
                  viewMode === "sheet"
                    ? "bg-white text-zinc-900 shadow-sm dark:bg-zinc-800 dark:text-emerald-400"
                    : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200"
                }`}
              >
                <FileText className="h-3.5 w-3.5" />
                ATS Print Sheet
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setCommandPaletteOpen(true)}
              className="hidden items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-2.5 py-1.5 font-mono text-xs text-zinc-600 transition-colors hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 sm:inline-flex"
              title="Command Palette (Cmd+K)"
            >
              <Command className="h-3.5 w-3.5" />K
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-3 py-1.5 text-xs font-semibold text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
            >
              {theme === "dark" ? (
                <>
                  <Sun className="h-3.5 w-3.5 text-amber-400" />
                  <span>Light</span>
                </>
              ) : (
                <>
                  <Moon className="h-3.5 w-3.5 text-indigo-500" />
                  <span>Dark</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Interactive Resume Visualization */}
      {viewMode === "interactive" ? (
        <main>
          <HeroSection />
          <ExperienceSection />
          <ProjectsSection onSelectProject={setSelectedProject} />
          <SkillsSection />
          <EducationAchievementsSection />
          <ContactSection />
        </main>
      ) : (
        /* ATS-Friendly Print Sheet */
        <main className="mx-auto mt-8 max-w-4xl rounded-xl border border-zinc-200 bg-white p-8 text-zinc-900 shadow-sm sm:p-12">
          <header className="border-b border-zinc-300 pb-4">
            <h1 className="text-3xl font-bold tracking-tight text-zinc-900">
              {personal.fullName}
            </h1>
            <p className="mt-1 text-sm font-semibold text-zinc-700">
              {personal.headline}
            </p>
            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-zinc-600">
              <span>{personal.location}</span>
              <span>{personal.email}</span>
              <a
                href={social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="underline"
              >
                LinkedIn
              </a>
              <a
                href={social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="underline"
              >
                GitHub
              </a>
              <a
                href={social.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="underline"
              >
                LeetCode ({social.leetcodeStats})
              </a>
            </div>
          </header>

          {/* Experience */}
          <section className="mt-6">
            <h2 className="border-b border-zinc-200 pb-1 text-sm font-bold uppercase tracking-wider text-zinc-900">
              Experience
            </h2>
            <div className="mt-3 space-y-4">
              {experiences.map((exp) => (
                <div key={exp.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <span className="font-bold text-zinc-900">{exp.role}</span>{" "}
                      —{" "}
                      <span className="font-semibold text-zinc-700">
                        {exp.company}
                        {exp.productOrUnit ? ` (${exp.productOrUnit})` : ""}
                      </span>
                    </div>
                    <span className="font-mono text-xs text-zinc-600">
                      {exp.duration} · {exp.location}
                    </span>
                  </div>
                  <ul className="mt-1.5 list-disc space-y-1 pl-5 text-xs leading-relaxed text-zinc-700">
                    {exp.highlights.map((h, i) => (
                      <li key={i}>{h.text}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Projects */}
          <section className="mt-6">
            <h2 className="border-b border-zinc-200 pb-1 text-sm font-bold uppercase tracking-wider text-zinc-900">
              Featured Projects
            </h2>
            <div className="mt-3 space-y-3">
              {projects.map((proj) => (
                <div key={proj.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="font-bold text-zinc-900">
                      {proj.title} — {proj.tagline}
                    </span>
                    <span className="font-mono text-xs text-zinc-600">
                      {proj.techStack.join(", ")}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-700">
                    {proj.summary}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Skills */}
          <section className="mt-6">
            <h2 className="border-b border-zinc-200 pb-1 text-sm font-bold uppercase tracking-wider text-zinc-900">
              Technical Skills
            </h2>
            <div className="mt-2.5 space-y-1.5 text-xs text-zinc-700">
              {skillCategories.map((cat) => (
                <div key={cat.id}>
                  <strong className="text-zinc-900">{cat.label}:</strong>{" "}
                  {cat.skills.join(", ")}
                </div>
              ))}
            </div>
          </section>

          {/* Education & Achievements */}
          <section className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div>
              <h2 className="border-b border-zinc-200 pb-1 text-sm font-bold uppercase tracking-wider text-zinc-900">
                Education
              </h2>
              <div className="mt-2 text-xs text-zinc-700">
                <div className="font-bold text-zinc-900">
                  {education.institution}
                </div>
                <div>{education.degree}</div>
                <div className="mt-0.5 font-mono text-zinc-600">
                  {education.duration} · CGPA: {education.cgpa}
                </div>
              </div>
            </div>

            <div>
              <h2 className="border-b border-zinc-200 pb-1 text-sm font-bold uppercase tracking-wider text-zinc-900">
                Achievements
              </h2>
              <ul className="mt-2 list-disc space-y-1 pl-4 text-xs text-zinc-700">
                {achievements.map((a) => (
                  <li key={a.id}>
                    <strong>{a.title}</strong> ({a.highlight})
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </main>
      )}

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
      <CommandPalette
        isOpen={commandPaletteOpen}
        onClose={() => setCommandPaletteOpen(false)}
        onSelectProject={setSelectedProject}
      />
    </div>
  );
};

export default ResumePage;
