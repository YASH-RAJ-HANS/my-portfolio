import React from "react";
import {
  Code2,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from "lucide-react";
import { PORTFOLIO_CONFIG } from "../data/portfolio";
import { useToast } from "../context/ToastContext";

const ContactSection: React.FC = () => {
  const { copyToClipboard } = useToast();
  const { personal, social } = PORTFOLIO_CONFIG;

  return (
    <section id="contact" className="py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/50 sm:p-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="mb-2 inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                <Send className="h-3.5 w-3.5" />
                Get in Touch
              </div>
              <h2 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-4xl">
                Let&apos;s build scalable systems together.
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-base">
                Open to discussing backend architecture, distributed systems,
                real-time infrastructure, and high-impact engineering
                opportunities.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${personal.email}`}
                  className="inline-flex items-center gap-2 rounded-lg bg-zinc-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-emerald-500 dark:text-zinc-950 dark:hover:bg-emerald-400"
                >
                  <Mail className="h-4 w-4" />
                  Send Email
                </a>
              </div>
            </div>

            {/* One-click Copy Utilities & Socials */}
            <div className="space-y-3 lg:col-span-5">
              <div className="flex items-center justify-between rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 dark:border-zinc-800 dark:bg-zinc-950/60">
                <div className="flex items-center gap-3 overflow-hidden">
                  <Mail className="h-4 w-4 shrink-0 text-emerald-500" />
                  <div className="truncate">
                    <div className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                      Email
                    </div>
                    <div className="truncate font-mono text-sm font-medium text-zinc-900 dark:text-zinc-100">
                      {personal.email}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => copyToClipboard(personal.email, "Email")}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-2.5 py-1.5 font-mono text-xs font-medium text-zinc-700 transition-colors hover:border-emerald-500/40 hover:text-emerald-600 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:text-emerald-400"
                  aria-label="Copy email address"
                >
                  <Copy className="h-3.5 w-3.5" />
                  Copy
                </button>
              </div>

              <div className="flex items-center gap-3 rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 dark:border-zinc-800 dark:bg-zinc-950/60">
                <MapPin className="h-4 w-4 shrink-0 text-emerald-500" />
                <div>
                  <div className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                    Location
                  </div>
                  <div className="font-mono text-sm font-medium text-zinc-900 dark:text-zinc-100">
                    {personal.location}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 pt-1">
                <a
                  href={social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1.5 rounded-xl border border-zinc-200 bg-zinc-50 py-2.5 text-xs font-semibold text-zinc-700 transition-colors hover:border-emerald-500/40 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950/60 dark:text-zinc-300 dark:hover:text-white"
                >
                  <Linkedin className="h-4 w-4" />
                  LinkedIn
                </a>
                <a
                  href={social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1.5 rounded-xl border border-zinc-200 bg-zinc-50 py-2.5 text-xs font-semibold text-zinc-700 transition-colors hover:border-emerald-500/40 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950/60 dark:text-zinc-300 dark:hover:text-white"
                >
                  <Github className="h-4 w-4" />
                  GitHub
                </a>
                <a
                  href={social.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1.5 rounded-xl border border-zinc-200 bg-zinc-50 py-2.5 text-xs font-semibold text-zinc-700 transition-colors hover:border-emerald-500/40 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950/60 dark:text-zinc-300 dark:hover:text-white"
                >
                  <Code2 className="h-4 w-4 text-amber-500" />
                  LeetCode
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
