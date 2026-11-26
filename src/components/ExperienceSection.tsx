import React, { useMemo, useState } from "react";
import {
  ArrowUpRight,
  Briefcase,
  Building2,
  Calendar,
  Cpu,
  MapPin,
  TrendingUp,
} from "lucide-react";
import {
  ExperienceCategory,
  ExperienceRole,
  PORTFOLIO_CONFIG,
} from "../data/portfolio";

type FilterType = "all" | ExperienceCategory;

const ExperienceSection: React.FC = () => {
  const [filter, setFilter] = useState<FilterType>("all");

  const filteredExperiences = useMemo(() => {
    if (filter === "all") return PORTFOLIO_CONFIG.experiences;
    return PORTFOLIO_CONFIG.experiences.filter((exp) => exp.category === filter);
  }, [filter]);

  // Group consecutive roles at the same company (e.g., Octro Inc. promotion)
  const groupedCompanies = useMemo(() => {
    const groups: {
      groupId: string;
      company: string;
      productOrUnit?: string;
      location: string;
      roles: ExperienceRole[];
    }[] = [];

    filteredExperiences.forEach((role) => {
      const existing = groups.find((g) => g.groupId === role.companyGroupId);
      if (existing) {
        existing.roles.push(role);
      } else {
        groups.push({
          groupId: role.companyGroupId,
          company: role.company,
          productOrUnit: role.productOrUnit,
          location: role.location,
          roles: [role],
        });
      }
    });

    return groups;
  }, [filteredExperiences]);

  return (
    <section
      id="experience"
      className="border-b border-zinc-200 py-20 dark:border-zinc-800/80"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header + Filter */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="mb-2 inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
              <Briefcase className="h-3.5 w-3.5" />
              Career Progression
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-4xl">
              Engineering Experience
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-zinc-600 dark:text-zinc-400 sm:text-base">
              Reverse-chronological track record across high-scale multiplayer
              gaming microservices, full-stack product leadership, and
              production backend delivery.
            </p>
          </div>

          {/* Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter experience by role type"
            className="inline-flex self-start rounded-xl border border-zinc-200 bg-zinc-100 p-1 dark:border-zinc-800 dark:bg-zinc-900"
          >
            {(
              [
                { id: "all", label: "All Roles" },
                { id: "full-time", label: "Full-Time" },
                { id: "internship", label: "Internships" },
              ] as { id: FilterType; label: string }[]
            ).map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all sm:text-sm ${
                    active
                      ? "bg-white text-zinc-900 shadow-sm dark:bg-zinc-800 dark:text-emerald-400"
                      : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Timeline */}
        <div className="mt-12 space-y-8">
          {groupedCompanies.map((group) => {
            const hasPromotion = group.roles.length > 1;
            return (
              <div
                key={group.groupId}
                className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/50 sm:p-8"
              >
                {/* Company Header */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 pb-5 dark:border-zinc-800">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-zinc-200 bg-zinc-50 text-zinc-900 dark:border-zinc-700 dark:bg-zinc-800 dark:text-emerald-400">
                      <Building2 className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-xl font-bold text-zinc-900 dark:text-zinc-50">
                          {group.company}
                        </h3>
                        {group.productOrUnit && (
                          <span className="rounded-md border border-zinc-200 bg-zinc-100 px-2 py-0.5 font-mono text-xs text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                            {group.productOrUnit}
                          </span>
                        )}
                        {hasPromotion && (
                          <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                            <TrendingUp className="h-3 w-3" />
                            Internal Promotion
                          </span>
                        )}
                      </div>
                      <div className="mt-1 flex items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400">
                        <MapPin className="h-3.5 w-3.5" />
                        <span>{group.location}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Roles within Company */}
                <div className="mt-6 space-y-8">
                  {group.roles.map((role, idx) => (
                    <div
                      key={role.id}
                      className={`relative ${
                        hasPromotion ? "pl-6 before:absolute before:bottom-0 before:left-2 before:top-2 before:w-px before:bg-zinc-200 dark:before:bg-zinc-800" : ""
                      }`}
                    >
                      {hasPromotion && (
                        <span
                          className={`absolute left-0.5 top-2 h-3.5 w-3.5 rounded-full border-2 ${
                            idx === 0
                              ? "border-emerald-500 bg-emerald-500/20"
                              : "border-zinc-400 bg-white dark:border-zinc-600 dark:bg-zinc-900"
                          }`}
                        />
                      )}

                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div>
                          <div className="flex flex-wrap items-center gap-2.5">
                            <h4 className="text-lg font-bold text-zinc-900 dark:text-zinc-100">
                              {role.role}
                            </h4>
                            <span
                              className={`rounded-md px-2 py-0.5 font-mono text-[11px] font-semibold ${
                                role.isCurrent
                                  ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                                  : "bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                              }`}
                            >
                              {role.typeLabel}
                            </span>
                          </div>
                        </div>

                        <div className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-500 dark:text-zinc-400">
                          <Calendar className="h-3.5 w-3.5" />
                          <span>{role.duration}</span>
                        </div>
                      </div>

                      {/* System Architecture Highlight */}
                      <div className="mt-3 flex items-start gap-2 rounded-lg border border-zinc-200/80 bg-zinc-50 px-3.5 py-2.5 text-xs text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950/60 dark:text-zinc-300">
                        <Cpu className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                        <span>
                          <strong className="font-semibold text-zinc-900 dark:text-zinc-100">
                            Architecture Focus:
                          </strong>{" "}
                          {role.architectureHighlight}
                        </span>
                      </div>

                      {/* Impact Bullets */}
                      <ul className="mt-4 space-y-2.5">
                        {role.highlights.map((item, hIdx) => (
                          <li
                            key={hIdx}
                            className="flex items-start justify-between gap-3 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300"
                          >
                            <div className="flex items-start gap-2.5">
                              <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-emerald-500" />
                              <span>{item.text}</span>
                            </div>
                            {item.metric && (
                              <span className="hidden shrink-0 rounded-md border border-emerald-500/25 bg-emerald-500/10 px-2 py-0.5 font-mono text-[11px] font-semibold text-emerald-700 dark:text-emerald-300 sm:inline-block">
                                {item.metric}
                              </span>
                            )}
                          </li>
                        ))}
                      </ul>

                      {/* Tech Tags */}
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {role.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-zinc-200 bg-zinc-100/80 px-2.5 py-1 font-mono text-xs text-zinc-700 dark:border-zinc-800 dark:bg-zinc-800/70 dark:text-zinc-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
