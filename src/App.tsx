import React, { useEffect } from "react";
import { BrowserRouter as Router, Route, Routes, useLocation } from "react-router-dom";
import "./index.css";

import { ThemeProvider, useTheme } from "./context/ThemeContext";
import { ToastProvider } from "./context/ToastContext";
import Navbar from "./Compo/Navbar";
import Footer from "./Compo/Footer";
import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./Pages/Home/Home";
import Dsa from "./Pages/Dsa/Dsa";
import ScapperTool from "./Pages/ToolPage/ScapperTool";
import ResumePage from "./Pages/Resume/ResumePage";

const RouteThemeSync: React.FC = () => {
  const location = useLocation();
  const { theme } = useTheme();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
  }, [location.pathname]);

  useEffect(() => {
    const root = document.documentElement;
    if (location.pathname === "/resume") {
      if (theme === "dark") {
        root.classList.add("dark");
      } else {
        root.classList.remove("dark");
      }
    } else {
      // Keep Home, DSA, and Tool strictly in dark mode
      root.classList.add("dark");
    }
  }, [location.pathname, theme]);

  return null;
};

const App = () => {
  return (
    <ThemeProvider>
      <ToastProvider>
        <div className="text-white flex flex-col justify-center items-center bg-black min-h-screen">
          <Router>
            <RouteThemeSync />
            <Navbar />
            <div className="flex-grow w-[98vw] custom-scroll">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route
                  path="/dsa"
                  element={
                    <ProtectedRoute path="/dsa">
                      <Dsa />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/tool"
                  element={
                    <ProtectedRoute path="/tool">
                      <ScapperTool />
                    </ProtectedRoute>
                  }
                />
                <Route path="/resume" element={<ResumePage />} />
              </Routes>
            </div>
            <Footer />
          </Router>
        </div>
      </ToastProvider>
    </ThemeProvider>
  );
};

export default App;
