import React from "react";
import { FaGithub, FaLinkedin, FaCode } from "react-icons/fa";
import { PORTFOLIO_CONFIG } from "../../data/portfolio";

const SocialLinks = () => {
  const { social } = PORTFOLIO_CONFIG;

  const socialIcons = [
    {
      name: "GitHub",
      icon: <FaGithub />,
      url: social.github,
      message: "Check out my GitHub",
    },
    {
      name: "LinkedIn",
      icon: <FaLinkedin />,
      url: social.linkedin,
      message: "Connect on LinkedIn",
    },
    {
      name: "LeetCode",
      icon: <FaCode />,
      url: social.leetcode,
      message: social.leetcodeStats,
    },
  ];

  return (
    <div className="flex flex-wrap mx-2 items-center gap-4">
      {socialIcons.map((s, index) => (
        <a
          key={index}
          href={s.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-zinc-400 hover:text-indigo-400 transition-colors duration-300"
        >
          <div className="text-[1.5rem]">{s.icon}</div>
          <span className="text-sm">{s.message}</span>
        </a>
      ))}
    </div>
  );
};

export default SocialLinks;
