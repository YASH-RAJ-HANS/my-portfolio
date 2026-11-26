import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { scroller } from "react-scroll";
import { PORTFOLIO_CONFIG } from "../data/portfolio";

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleScrollOrRedirect = (section: string) => {
    setIsMobileMenuOpen(false);
    const sectionElement = document.getElementById(section);
    if (sectionElement) {
      scroller.scrollTo(section, {
        smooth: true,
        offset: -50,
        duration: 500,
      });
    } else {
      navigate(`/`);
      setTimeout(() => {
        document.getElementById(section)?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    }
  };

  const { personal } = PORTFOLIO_CONFIG;

  const navItems = [
    { label: "Home", action: () => navigate("/") },
    { label: "DSA", action: () => navigate("/dsa") },
    { label: "Tool", action: () => navigate("/tool") },
    { label: "Experience", action: () => handleScrollOrRedirect("journey") },
    { label: "Projects", action: () => handleScrollOrRedirect("project") },
    { label: "Skills", action: () => handleScrollOrRedirect("skills") },
    { label: "Achievements", action: () => handleScrollOrRedirect("achievements") },
  ];

  return (
    <nav
      className={`w-full h-[12vh] fixed top-0 z-50 transition-all duration-300 border-gray-200 p-4 max-lg:p-2 ${
        isScrolled
          ? "bg-black/50 backdrop-blur-xl shadow-lg border-b border-zinc-800/50"
          : "border-b border-zinc-800/30 bg-black/30 backdrop-blur-md"
      }`}
    >
      <div className="max-w-7xl mx-auto my-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div
            className="flex-shrink-0 text-md flex cursor-pointer items-center gap-3"
            onClick={() => navigate("/")}
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#5046e6] font-mono text-sm font-bold text-white">
              YRH
            </div>
            <div className="hidden sm:flex flex-col">
              <span className="text-white text-sm font-bold leading-tight">
                {personal.fullName}
              </span>
              <span className="text-zinc-400 font-mono text-[11px]">
                MTS @ Octro Inc.
              </span>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-1 items-center">
            {navItems.map((item) => (
              <div
                key={item.label}
                onClick={item.action}
                className="text-gray-300 hover:text-white hover:bg-zinc-800/50 px-3 py-2 rounded-lg text-sm font-medium cursor-pointer transition-all duration-300"
              >
                {item.label}
              </div>
            ))}
            <button
              onClick={() => navigate("/resume")}
              className="bg-[#5046e6] hover:bg-[#4338ca] text-white px-4 py-2 rounded-lg shadow-md text-sm font-semibold ml-2 transition-all duration-300 hover:scale-105"
            >
              Resume
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={toggleMobileMenu}
              className="text-gray-400 hover:text-white focus:outline-none"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                {isMobileMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-zinc-900/95 backdrop-blur-xl rounded-2xl mt-2 p-4 border border-zinc-800">
            <div className="flex flex-col space-y-1">
              {navItems.map((item) => (
                <div
                  key={item.label}
                  onClick={item.action}
                  className="text-gray-300 hover:text-white hover:bg-zinc-800 px-4 py-3 rounded-lg text-sm font-medium cursor-pointer transition-all duration-200"
                >
                  {item.label}
                </div>
              ))}
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  navigate("/resume");
                }}
                className="bg-[#5046e6] text-white px-4 py-3 rounded-lg text-sm font-semibold mt-2"
              >
                📄 View Resume
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
