import React, { useState } from "react";
import { Lock, ShieldCheck, Unlock } from "lucide-react";

interface ProtectedRouteProps {
  path: string;
  children: React.ReactNode;
}

const STORAGE_KEY = "yrh_protected_unlocked";

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ path, children }) => {
  const configuredPasscode = (
    process.env.REACT_APP_ACCESS_PASSCODE || ""
  ).trim();
  const protectedPaths = (process.env.REACT_APP_PROTECTED_PATHS || "/tool")
    .split(",")
    .map((p) => p.trim())
    .filter(Boolean);

  const isPathProtected =
    configuredPasscode.length > 0 && protectedPaths.includes(path);

  const [unlocked, setUnlocked] = useState<boolean>(() => {
    if (!isPathProtected) return true;
    return window.sessionStorage.getItem(STORAGE_KEY) === "true";
  });
  const [inputCode, setInputCode] = useState("");
  const [error, setError] = useState("");

  if (!isPathProtected || unlocked) {
    return <>{children}</>;
  }

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputCode === configuredPasscode) {
      window.sessionStorage.setItem(STORAGE_KEY, "true");
      setUnlocked(true);
      setError("");
    } else {
      setError("Invalid passcode. Check REACT_APP_ACCESS_PASSCODE in .env.");
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 pt-28 pb-16">
      <div className="w-full max-w-md rounded-2xl border border-zinc-800 bg-zinc-900/90 p-8 shadow-2xl backdrop-blur-md">
        <div className="flex items-center gap-3 mb-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/15 border border-indigo-500/30 text-indigo-400">
            <Lock className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-white">Protected Route</h2>
            <p className="font-mono text-xs text-zinc-400">{path}</p>
          </div>
        </div>

        <p className="text-sm text-zinc-400 mb-5">
          This path is protected via environment configuration (
          <code className="text-indigo-300">REACT_APP_ACCESS_PASSCODE</code>).
          Enter the access passcode to continue.
        </p>

        <form onSubmit={handleUnlock} className="space-y-4">
          <input
            type="password"
            value={inputCode}
            onChange={(e) => setInputCode(e.target.value)}
            placeholder="Enter passcode..."
            className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-indigo-500 focus:outline-none"
            autoFocus
          />
          {error && <p className="text-xs text-rose-400">{error}</p>}
          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#5046e6] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#4338ca] transition-colors"
          >
            <Unlock className="h-4 w-4" />
            Unlock {path}
          </button>
        </form>

        <div className="mt-5 flex items-center gap-2 text-[11px] font-mono text-zinc-500">
          <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
          <span>Session-scoped unlock</span>
        </div>
      </div>
    </div>
  );
};

export default ProtectedRoute;
