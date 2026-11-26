import React, { useState } from "react";
import { PORTFOLIO_CONFIG } from "../../data/portfolio";

const faqData = [
  {
    question: "What is your current role and what systems do you build?",
    answer: `I'm a ${PORTFOLIO_CONFIG.personal.shortRole}. I engineer low-latency Java/Spring Boot microservices and real-time WebSocket systems for multiplayer gaming platforms supporting 5M+ downloads. My work spans distributed caching (Redis), cloud-native CI/CD pipelines (AWS, Docker, Jenkins), and full-stack product delivery.`,
  },
  {
    question: "What technologies do you specialize in?",
    answer:
      "My core stack includes Java, Spring Boot, Python, TypeScript, and Node.js for backend services. I work extensively with Redis for distributed caching, WebSockets for real-time communication, Docker/AWS for cloud-native deployments, and React/Next.js for frontend delivery.",
  },
  {
    question: "What achievements stand out in your career?",
    answer:
      "Key highlights include: maintaining 99.9% uptime for live-ops at Octro Inc., driving a 40% horizontal scalability improvement through monolith-to-microservice migration, leading engineering at Neugence Technology for 1,000+ active users, solving 850+ LeetCode problems with 1800+ rating, and winning cash prizes at Rajasthan Police Hackathon (₹25K) and HackOverflow 4.0 (₹30K).",
  },
  {
    question: "How did you progress from Associate to MTS at Octro Inc.?",
    answer:
      "I started as Associate Software Engineer in March 2025, rapidly shipped high-throughput backend services, PoC validations cutting iteration cycles by 30%, and enforced 85%+ test coverage via Spring Security/RBAC. This track record earned an internal promotion to Member of Technical Staff (MTS) by August 2025.",
  },
  {
    question: "Can you describe your leadership experience at Neugence Technology?",
    answer:
      "As Full Stack Developer (Lead), I architected and scaled the Acehub.ai upskilling platform supporting 1,000+ active users. I led engineering through complete product lifecycles, built a real-time Feed Management System with Redis Pub/Sub (driving 40% engagement increase), and established CI/CD pipelines via GitHub Actions with Razorpay payment integration.",
  },
  {
    question: "How can I access your resume?",
    answer:
      'You can view or download my resume by clicking the "Resume" button in the navigation bar, or by visiting the /resume path directly. It offers a print-friendly format you can save as PDF.',
  },
  {
    question: "How can I reach out to you?",
    answer: `The best way is via email at ${PORTFOLIO_CONFIG.personal.email}. You can also connect on LinkedIn or check my GitHub and LeetCode profiles linked throughout the site.`,
  },
];

const FAQ: React.FC = () => {
  const [expandedIndices, setExpandedIndices] = useState<number[]>([]);

  const toggleExpand = (index: number) => {
    setExpandedIndices((prev) =>
      prev.includes(index)
        ? prev.filter((i) => i !== index)
        : [...prev, index]
    );
  };

  return (
    <div className="container mx-auto p-4 sm:p-6 md:p-8 w-[80vw] max-md:w-full">
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2 text-center">
        Frequently Asked Questions
      </h2>
      <p className="text-center text-zinc-400 text-sm mb-8">
        Common questions about my engineering background and experience
      </p>
      <div className="space-y-3">
        {faqData.map((faq, index) => (
          <div
            key={index}
            onClick={() => toggleExpand(index)}
            className={`border rounded-2xl p-4 md:p-6 shadow-sm hover:shadow-md cursor-pointer transition-all duration-500 transform hover:scale-[1.01] ${
              expandedIndices.includes(index)
                ? "bg-zinc-800/50 border-indigo-500/30"
                : "border-zinc-800 hover:border-zinc-700"
            }`}
          >
            <div className="flex justify-between items-center gap-4">
              <h3 className="text-base sm:text-lg font-semibold text-zinc-200">
                {faq.question}
              </h3>
              <span className="text-2xl text-zinc-500 shrink-0">
                {expandedIndices.includes(index) ? "−" : "+"}
              </span>
            </div>
            <div
              className={`transition-all duration-500 overflow-hidden ${
                expandedIndices.includes(index) ? "max-h-[1000px]" : "max-h-0"
              }`}
            >
              <p className="mt-3 text-sm sm:text-base text-gray-400 pl-2 leading-relaxed">
                {faq.answer}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FAQ;
