import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Copy,
  ExternalLink,
  FileText,
  Layers,
  Moon,
  Search,
  Sun,
  Terminal,
  X,
} from "lucide-react";
import { PORTFOLIO_CONFIG, ProjectCaseStudy } from "../data/portfolio";
import { useTheme } from "../context/ThemeContext";
import { useToast } from "../context/ToastContext";

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProject: (project: ProjectCaseStudy) => void;
}

interface CommandItem {
  id: string;
  group: string;
  label: string;
  hint?: string;
  icon: React.ReactNode;
  action: () => void;
}

const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  onSelectProject,
}) => {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();
  const { copyToClipboard } = useToast();

  useEffect(() => {
    if (!isOpen) {
      setQuery("");
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  const jumpTo = (sectionId: string) => {
    onClose();
    if (window.location.pathname !== "/") {
      navigate("/");
      window.setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
      }, 80);
      return;
    }
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
  };

  const items: CommandItem[] = useMemo(() => {
    const navItems: CommandItem[] = [
      {
        id: "nav-hero",
        group: "Navigation",
        label: "Overview & Key Metrics",
        hint: "#hero",
        icon: <ArrowRight className="h-4 w-4" />,
        action: () => jumpTo("hero"),
      },
      {
        id: "nav-experience",
        group: "Navigation",
        label: "Career & Experience Timeline",
        hint: "#experience",
        icon: <ArrowRight className="h-4 w-4" />,
        action: () => jumpTo("experience"),
      },
      {
        id: "nav-projects",
        group: "Navigation",
        label: "Featured Engineering Systems",
        hint: "#projects",
        icon: <ArrowRight className="h-4 w-4" />,
        action: () => jumpTo("projects"),
      },
      {
        id: "nav-skills",
        group: "Navigation",
        label: "Technical Skills Matrix",
        hint: "#skills",
        icon: <ArrowRight className="h-4 w-4" />,
        action: () => jumpTo("skills"),
      },
      {
        id: "nav-education",
        group: "Navigation",
        label: "Education & Achievements",
        hint: "#education",
        icon: <ArrowRight className="h-4 w-4" />,
        action: () => jumpTo("education"),
      },
      {
        id: "nav-contact",
        group: "Navigation",
        label: "Contact & Socials",
        hint: "#contact",
        icon: <ArrowRight className="h-4 w-4" />,
        action: () => jumpTo("contact"),
      },
    ];

    const projectItems: CommandItem[] = PORTFOLIO_CONFIG.projects.map(
      (proj) => ({
        id: `proj-${proj.id}`,
        group: "Case Studies",
        label: `Inspect Architecture: ${proj.title}`,
        hint: proj.scaleBadge,
        icon: <Layers className="h-4 w-4 text-emerald-400" />,
        action: () => {
          onClose();
          onSelectProject(proj);
        },
      })
    );

    const actionItems: CommandItem[] = [
      {
        id: "act-resume",
        group: "Actions",
        label: "Open Interactive Resume",
        hint: "/resume",
        icon: <FileText className="h-4 w-4 text-emerald-400" />,
        action: () => {
          onClose();
          navigate("/resume");
        },
      },
      {
        id: "act-copy-email",
        group: "Actions",
        label: `Copy Email (${PORTFOLIO_CONFIG.personal.email})`,
        hint: "Clipboard",
        icon: <Copy className="h-4 w-4" />,
        action: () => {
          copyToClipboard(PORTFOLIO_CONFIG.personal.email, "Email");
          onClose();
        },
      },
      {
        id: "act-theme",
        group: "Actions",
        label: `Switch to ${theme === "dark" ? "Light" : "Dark"} Mode`,
        hint: "Theme",
        icon:
          theme === "dark" ? (
            <Sun className="h-4 w-4" />
          ) : (
            <Moon className="h-4 w-4" />
          ),
        action: () => {
          toggleTheme();
          onClose();
        },
      },
      {
        id: "act-linkedin",
        group: "Profiles",
        label: "Open LinkedIn Profile",
        hint: "External",
        icon: <ExternalLink className="h-4 w-4" />,
        action: () => {
          window.open(
            PORTFOLIO_CONFIG.social.linkedin,
            "_blank",
            "noopener,noreferrer"
          );
          onClose();
        },
      },
      {
        id: "act-github",
        group: "Profiles",
        label: "Open GitHub Profile",
        hint: "External",
        icon: <ExternalLink className="h-4 w-4" />,
        action: () => {
          window.open(
            PORTFOLIO_CONFIG.social.github,
            "_blank",
            "noopener,noreferrer"
          );
          onClose();
        },
      },
      {
        id: "act-leetcode",
        group: "Profiles",
        label: "Open LeetCode Profile",
        hint: PORTFOLIO_CONFIG.social.leetcodeStats,
        icon: <Terminal className="h-4 w-4" />,
        action: () => {
          window.open(
            PORTFOLIO_CONFIG.social.leetcode,
            "_blank",
            "noopener,noreferrer"
          );
          onClose();
        },
      },
      {
        id: "act-dsa",
        group: "Legacy Routes",
        label: "Open DSA Sheet Archive",
        hint: "/dsa",
        icon: <Terminal className="h-4 w-4" />,
        action: () => {
          onClose();
          navigate("/dsa");
        },
      },
    ];

    return [...navItems, ...projectItems, ...actionItems];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [theme, onClose, onSelectProject, navigate, copyToClipboard, toggleTheme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        (item.hint && item.hint.toLowerCase().includes(q))
    );
  }, [items, query]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 px-4 pt-20 backdrop-blur-sm no-print"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Command Palette"
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-2xl dark:border-zinc-800 dark:bg-zinc-950"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-zinc-200 px-4 py-3 dark:border-zinc-800">
          <Search className="h-4 w-4 text-zinc-400" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to section, inspect project, or run action..."
            className="w-full bg-transparent text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none dark:text-zinc-100"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-1 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700 dark:hover:bg-zinc-900 dark:hover:text-zinc-200"
            aria-label="Close command palette"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-96 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <div className="py-10 text-center text-sm text-zinc-500">
              No matching commands found.
            </div>
          ) : (
            <div className="space-y-1">
              {filtered.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={item.action}
                  className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm transition-colors hover:bg-zinc-100 dark:hover:bg-zinc-900"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-zinc-500 dark:text-zinc-400">
                      {item.icon}
                    </span>
                    <div>
                      <div className="font-medium text-zinc-900 dark:text-zinc-100">
                        {item.label}
                      </div>
                      <div className="text-[11px] text-zinc-500 dark:text-zinc-500">
                        {item.group}
                      </div>
                    </div>
                  </div>
                  {item.hint && (
                    <span className="rounded border border-zinc-200 bg-zinc-50 px-2 py-0.5 font-mono text-[11px] text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
                      {item.hint}
                    </span>
                  )}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-zinc-200 bg-zinc-50 px-4 py-2 font-mono text-[11px] text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900/50">
          <span>Tip: Press Esc to close</span>
          <span>Cmd/Ctrl + K</span>
        </div>
      </div>
    </div>
  );
};

export default CommandPalette;
