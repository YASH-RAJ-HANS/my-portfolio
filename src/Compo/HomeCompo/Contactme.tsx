import React from "react";
import { FaGithub, FaLinkedin, FaCode } from "react-icons/fa";
import { PORTFOLIO_CONFIG } from "../../data/portfolio";

const ContactMe: React.FC = () => {
  const { personal, social } = PORTFOLIO_CONFIG;

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text).then(() => {
      // Simple alert, since toast context may not be available in original tree
      const el = document.getElementById("copy-toast");
      if (el) {
        el.textContent = `✓ ${label} copied!`;
        el.classList.remove("opacity-0");
        el.classList.add("opacity-100");
        setTimeout(() => {
          el.classList.remove("opacity-100");
          el.classList.add("opacity-0");
        }, 2000);
      }
    });
  };

  return (
    <>
      {/* Toast notification */}
      <div
        id="copy-toast"
        className="fixed bottom-6 right-6 z-50 bg-emerald-600 text-white px-4 py-2 rounded-lg shadow-lg font-mono text-sm opacity-0 transition-opacity duration-300 pointer-events-none"
      ></div>

      <div className="container mx-auto flex flex-col p-6 gap-8 w-[80vw] max-md:w-full justify-center items-center">
        <h2 className="text-3xl font-bold text-center">Get In Touch</h2>
        <p className="text-zinc-400 text-sm text-center max-w-xl -mt-4">
          Open to discussing backend architecture, distributed systems, and
          engineering opportunities.
        </p>

        {/* Bento contact grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4 w-full max-w-4xl">
          {/* Email */}
          <div
            onClick={() => copyToClipboard(personal.email, "Email")}
            className="group bg-zinc-900/50 border border-zinc-800 rounded-2xl p-5 hover:border-indigo-500/40 transition-all duration-500 cursor-pointer hover:scale-[1.02]"
          >
            <div className="text-xs text-zinc-500 font-mono mb-1">Email</div>
            <div className="text-white font-medium text-sm truncate">
              {personal.email}
            </div>
            <div className="text-xs text-indigo-400 mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
              Click to copy ↗
            </div>
          </div>

          {/* Location */}
          <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-5 hover:border-emerald-500/30 transition-all duration-500 hover:scale-[1.02]">
            <div className="text-xs text-zinc-500 font-mono mb-1">
              Location
            </div>
            <div className="text-white font-medium text-sm">
              {personal.location}
            </div>
          </div>

          {/* LinkedIn */}
          <a
            href={social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-5 hover:border-blue-500/40 transition-all duration-500 cursor-pointer hover:scale-[1.02] flex items-center gap-3"
          >
            <FaLinkedin className="text-2xl text-blue-400" />
            <div>
              <div className="text-xs text-zinc-500 font-mono">LinkedIn</div>
              <div className="text-white text-sm font-medium">
                Connect with me
              </div>
            </div>
          </a>

          {/* GitHub */}
          <a
            href={social.github}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-5 hover:border-zinc-500/40 transition-all duration-500 cursor-pointer hover:scale-[1.02] flex items-center gap-3"
          >
            <FaGithub className="text-2xl text-zinc-300" />
            <div>
              <div className="text-xs text-zinc-500 font-mono">GitHub</div>
              <div className="text-white text-sm font-medium">
                View my repos
              </div>
            </div>
          </a>

          {/* LeetCode */}
          <a
            href={social.leetcode}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-5 hover:border-amber-500/40 transition-all duration-500 cursor-pointer hover:scale-[1.02] flex items-center gap-3"
          >
            <FaCode className="text-2xl text-amber-400" />
            <div>
              <div className="text-xs text-zinc-500 font-mono">LeetCode</div>
              <div className="text-white text-sm font-medium">
                {social.leetcodeStats}
              </div>
            </div>
          </a>
        </div>

        {/* CTA */}
        <a
          href={`mailto:${personal.email}`}
          className="inline-flex items-center gap-2 bg-[#5046e6] hover:bg-[#4338ca] text-white px-8 py-3 rounded-xl font-semibold transition-all duration-300 hover:scale-105 shadow-lg shadow-indigo-500/20"
        >
          ✉ Send Email
        </a>
      </div>
    </>
  );
};

export default ContactMe;
