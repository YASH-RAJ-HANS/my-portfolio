import React from "react";
import { FaGithub, FaLinkedin, FaCode } from "react-icons/fa";
import WaveFooter from "../app/FooterWave.svg";
import { PORTFOLIO_CONFIG } from "../data/portfolio";

const Footer = () => {
  const { personal, social } = PORTFOLIO_CONFIG;

  const socialIcons = [
    {
      name: "GitHub",
      icon: <FaGithub />,
      url: social.github,
    },
    {
      name: "LinkedIn",
      icon: <FaLinkedin />,
      url: social.linkedin,
    },
    {
      name: "LeetCode",
      icon: <FaCode />,
      url: social.leetcode,
    },
  ];

  return (
    <div className="w-full relative overflow-hidden">
      <footer className="footer footer-center text-white z-1">
        <img
          src={WaveFooter}
          alt="Wave Footer"
          className="w-full min-h-[300px] relative"
        />
        <aside className="absolute bottom-20">
          <p className="font-bold text-xl">{personal.fullName}</p>
          <p className="text-zinc-400 text-sm font-mono mt-1">
            {personal.shortRole}
          </p>
          <p className="text-zinc-500 text-xs mt-2">
            Copyright © {new Date().getFullYear()} - All rights reserved
          </p>
        </aside>
        <div className="flex items-center space-x-6 absolute bottom-10">
          {socialIcons.map((s, index) => (
            <a
              key={index}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 text-zinc-400 hover:text-indigo-400 transition-colors duration-300"
            >
              <div className="w-5 text-[1.4rem]">{s.icon}</div>
            </a>
          ))}
        </div>
      </footer>
    </div>
  );
};

export default Footer;
