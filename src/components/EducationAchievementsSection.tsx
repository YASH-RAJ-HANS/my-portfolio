import React from "react";
import { Award, Calendar, GraduationCap, MapPin, Trophy } from "lucide-react";
import { PORTFOLIO_CONFIG } from "../data/portfolio";

const EducationAchievementsSection: React.FC = () => {
  const { education, achievements } = PORTFOLIO_CONFIG;

  return (
    <section
      id="education"
      className="border-b border-zinc-200 py-20 dark:border-zinc-800/80"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <div className="mb-2 inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
            <Trophy className="h-3.5 w-3.5" />
            Academic Foundation &amp; Recognition
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-4xl">
            Education &amp; Achievements
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Education Card */}
          <div className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/50 sm:p-7">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-200 bg-zinc-50 text-emerald-600 dark:border-zinc-700 dark:bg-zinc-800 dark:text-emerald-400">
                    <GraduationCap className="h-5 w-5" />
                  </span>
                  <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs font-bold text-emerald-700 dark:text-emerald-300">
                    CGPA: {education.cgpa}
                  </span>
                </div>

                <h3 className="mt-5 text-xl font-bold text-zinc-900 dark:text-zinc-50">
                  {education.institution}
                </h3>
                <p className="mt-1 text-sm font-semibold text-zinc-700 dark:text-zinc-300">
                  {education.degree}
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-4 font-mono text-xs text-zinc-500 dark:text-zinc-400">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5" />
                    {education.duration}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5" />
                    {education.location}
                  </span>
                </div>

                <ul className="mt-5 space-y-2 border-t border-zinc-200 pt-5 text-sm leading-relaxed text-zinc-600 dark:border-zinc-800 dark:text-zinc-400">
                  {education.highlights.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Achievements Grid */}
          <div className="space-y-4 lg:col-span-7">
            {achievements.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm transition-colors hover:border-emerald-500/40 dark:border-zinc-800 dark:bg-zinc-900/50"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-amber-500/30 bg-amber-500/10 text-amber-600 dark:text-amber-400">
                      <Award className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-50">
                          {item.title}
                        </h3>
                        <span className="rounded-md border border-zinc-200 bg-zinc-100 px-2 py-0.5 font-mono text-[11px] font-medium text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                          {item.year}
                        </span>
                      </div>
                      <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>

                  <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                    {item.highlight}
                  </span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default EducationAchievementsSection;
