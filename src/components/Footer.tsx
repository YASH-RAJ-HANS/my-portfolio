import React from "react";
import { Link } from "react-router-dom";
import { PORTFOLIO_CONFIG } from "../data/portfolio";

const Footer: React.FC = () => {
  const { personal, social } = PORTFOLIO_CONFIG;

  return (
    <footer className="border-t border-zinc-200 bg-zinc-50 py-8 dark:border-zinc-800/80 dark:bg-zinc-950 no-print">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-xs text-zinc-500 dark:text-zinc-400 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 font-mono">
          <span className="font-semibold text-zinc-800 dark:text-zinc-200">
            {personal.fullName}
          </span>
          <span>·</span>
          <span>© {new Date().getFullYear()}</span>
        </div>

        <div className="flex flex-wrap items-center gap-4 font-mono">
          <a
            href={social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-zinc-900 dark:hover:text-zinc-100"
          >
            LinkedIn
          </a>
          <a
            href={social.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-zinc-900 dark:hover:text-zinc-100"
          >
            GitHub
          </a>
          <a
            href={social.leetcode}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-zinc-900 dark:hover:text-zinc-100"
          >
            LeetCode
          </a>
          <Link
            to="/resume"
            className="hover:text-zinc-900 dark:hover:text-zinc-100"
          >
            Resume
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
