import React, { useState } from "react";
import axios from "axios";
import {
  Activity,
  ArrowLeftRight,
  Award,
  Calendar,
  ChefHat,
  Code2,
  Compass,
  ExternalLink,
  Flame,
  GitBranch,
  GitFork,
  Github,
  Loader2,
  MapPin,
  Search,
  Sparkles,
  Star,
  Trophy,
  User,
} from "lucide-react";

type Platform = "github" | "leetcode" | "codeforces" | "codechef";
type Mode = "inspect" | "compare";

interface GitHubRepoSummary {
  name: string;
  htmlUrl: string;
  description: string;
  stars: number;
  forks: number;
  language: string | null;
  updatedAt: string;
}

interface GitHubProfileData {
  platform: "github";
  username: string;
  name: string;
  avatarUrl: string;
  bio: string;
  company: string;
  location: string;
  blog: string;
  createdAt: string;
  profileUrl: string;
  publicRepos: number;
  publicGists: number;
  followers: number;
  following: number;
  totalStars: number;
  totalForks: number;
  topLanguages: { name: string; count: number; pct: number }[];
  topRepos: GitHubRepoSummary[];
}

interface LeetCodeSubmission {
  title: string;
  titleSlug: string;
  timestamp: string;
  statusDisplay: string;
  lang: string;
}

interface LeetCodeProfileData {
  platform: "leetcode";
  username: string;
  name: string;
  avatarUrl: string;
  totalSolved: number;
  totalQuestions: number;
  easySolved: number;
  totalEasy: number;
  mediumSolved: number;
  totalMedium: number;
  hardSolved: number;
  totalHard: number;
  acceptanceRate: number;
  totalAcSubmissions: number;
  totalAllSubmissions: number;
  ranking: number;
  contributionPoints: number;
  reputation: number;
  activeDays: number;
  maxStreak: number;
  currentStreak: number;
  calendarEntries: { date: string; count: number }[];
  recentSubmissions: LeetCodeSubmission[];
  profileUrl: string;
}

interface CodeforcesSubmission {
  problemName: string;
  contestId: number;
  index: string;
  verdict: string;
  lang: string;
  rating?: number;
  creationTimeSeconds: number;
}

interface CodeforcesProfileData {
  platform: "codeforces";
  username: string;
  fullName: string;
  avatarUrl: string;
  organization: string;
  location: string;
  rating: number;
  maxRating: number;
  rank: string;
  maxRank: string;
  contribution: number;
  friendOfCount: number;
  solvedCount: number;
  contestsCount: number;
  maxStreak: number;
  activeDays: number;
  topTags: { tag: string; count: number }[];
  recentSubmissions: CodeforcesSubmission[];
  profileUrl: string;
}

interface CodeChefContest {
  name: string;
  rating: number;
  rank: number;
  endDate: string;
}

interface CodeChefProfileData {
  platform: "codechef";
  username: string;
  name: string;
  avatarUrl: string;
  countryName: string;
  countryFlag: string;
  currentRating: number;
  highestRating: number;
  stars: string;
  globalRank: number;
  countryRank: number;
  contestsCount: number;
  activeDays: number;
  maxStreak: number;
  currentStreak: number;
  heatMapEntries: { date: string; count: number }[];
  recentContests: CodeChefContest[];
  profileUrl: string;
}

type ProfileData =
  | GitHubProfileData
  | LeetCodeProfileData
  | CodeforcesProfileData
  | CodeChefProfileData;

const GITHUB_API =
  process.env.REACT_APP_GITHUB_API_BASE || "https://api.github.com";
const CODEFORCES_API =
  process.env.REACT_APP_CODEFORCES_API_BASE || "https://codeforces.com/api";
const CODECHEF_API =
  process.env.REACT_APP_CODECHEF_API_BASE ||
  "https://competeapi.vercel.app/user/codechef";

const DEFAULT_GH = process.env.REACT_APP_DEFAULT_GITHUB_USER || "";
const DEFAULT_LC = process.env.REACT_APP_DEFAULT_LEETCODE_USER || "";
const DEFAULT_CF = process.env.REACT_APP_DEFAULT_CODEFORCES_USER || "";
const DEFAULT_CC = process.env.REACT_APP_DEFAULT_CODECHEF_USER || "";

function computeStreaksFromDayTimestamps(dayTimestampsSec: number[]): {
  activeDays: number;
  maxStreak: number;
  currentStreak: number;
} {
  if (dayTimestampsSec.length === 0) {
    return { activeDays: 0, maxStreak: 0, currentStreak: 0 };
  }
  const uniqueDays = Array.from(
    new Set(dayTimestampsSec.map((ts) => Math.floor(ts / 86400)))
  ).sort((a, b) => a - b);

  let maxStreak = 1;
  let running = 1;
  for (let i = 1; i < uniqueDays.length; i++) {
    if (uniqueDays[i] === uniqueDays[i - 1] + 1) {
      running++;
      if (running > maxStreak) maxStreak = running;
    } else {
      running = 1;
    }
  }

  const todayDay = Math.floor(Date.now() / 86400000);
  const lastDay = uniqueDays[uniqueDays.length - 1];
  let currentStreak = 0;
  if (todayDay - lastDay <= 1) {
    currentStreak = 1;
    for (let i = uniqueDays.length - 2; i >= 0; i--) {
      if (uniqueDays[i + 1] - uniqueDays[i] === 1) {
        currentStreak++;
      } else {
        break;
      }
    }
  }

  return {
    activeDays: uniqueDays.length,
    maxStreak,
    currentStreak,
  };
}

async function fetchGitHubProfile(username: string): Promise<GitHubProfileData> {
  const clean = username.trim();
  const [userRes, reposRes] = await Promise.all([
    axios.get(`${GITHUB_API}/users/${encodeURIComponent(clean)}`),
    axios.get(
      `${GITHUB_API}/users/${encodeURIComponent(clean)}/repos?per_page=100&sort=updated`
    ),
  ]);

  const user = userRes.data;
  const repos: any[] = Array.isArray(reposRes.data) ? reposRes.data : [];
  const totalStars = repos.reduce(
    (sum, r) => sum + (r.stargazers_count || 0),
    0
  );
  const totalForks = repos.reduce((sum, r) => sum + (r.forks_count || 0), 0);

  const langCounts: Record<string, number> = {};
  let langTotal = 0;
  repos.forEach((r) => {
    if (r.language) {
      langCounts[r.language] = (langCounts[r.language] || 0) + 1;
      langTotal++;
    }
  });
  const topLanguages = Object.entries(langCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([name, count]) => ({
      name,
      count,
      pct: langTotal > 0 ? Math.round((count / langTotal) * 100) : 0,
    }));

  const topRepos: GitHubRepoSummary[] = [...repos]
    .sort(
      (a, b) =>
        (b.stargazers_count || 0) - (a.stargazers_count || 0) ||
        new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime()
    )
    .slice(0, 6)
    .map((r) => ({
      name: r.name,
      htmlUrl: r.html_url,
      description: r.description || "No description",
      stars: r.stargazers_count || 0,
      forks: r.forks_count || 0,
      language: r.language || null,
      updatedAt: r.updated_at,
    }));

  return {
    platform: "github",
    username: user.login,
    name: user.name || user.login,
    avatarUrl: user.avatar_url || "",
    bio: user.bio || "No bio provided",
    company: user.company || "",
    location: user.location || "",
    blog: user.blog || "",
    createdAt: user.created_at || "",
    profileUrl: user.html_url,
    publicRepos: user.public_repos ?? 0,
    publicGists: user.public_gists ?? 0,
    followers: user.followers ?? 0,
    following: user.following ?? 0,
    totalStars,
    totalForks,
    topLanguages,
    topRepos,
  };
}

async function fetchLeetCodeProfile(
  username: string
): Promise<LeetCodeProfileData> {
  const clean = username.trim();
  const [profileRes, userMetaRes] = await Promise.all([
    axios.get(
      `https://alfa-leetcode-api.onrender.com/userProfile/${encodeURIComponent(
        clean
      )}`
    ),
    axios
      .get(`https://alfa-leetcode-api.onrender.com/${encodeURIComponent(clean)}`)
      .catch(() => null),
  ]);

  const d = profileRes.data;
  if (!d || typeof d.totalSolved !== "number") {
    throw new Error("LeetCode user not found");
  }

  const meta = userMetaRes?.data || {};
  const acAll =
    d.matchedUserStats?.acSubmissionNum?.find(
      (x: any) => x.difficulty === "All"
    )?.submissions ?? 0;
  const totalAll =
    d.matchedUserStats?.totalSubmissionNum?.find(
      (x: any) => x.difficulty === "All"
    )?.submissions ?? 0;

  const acceptanceRate =
    totalAll > 0
      ? Number(((acAll / totalAll) * 100).toFixed(1))
      : Number(d.acceptanceRate ?? 0);

  const calObj: Record<string, number> = d.submissionCalendar || {};
  const dayTimestamps = Object.keys(calObj)
    .map((k) => Number(k))
    .filter((n) => !Number.isNaN(n) && calObj[String(n)] > 0);

  const streaks = computeStreaksFromDayTimestamps(dayTimestamps);
  const calendarEntries = Object.entries(calObj)
    .map(([ts, count]) => ({
      ts: Number(ts),
      date: new Date(Number(ts) * 1000).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
      }),
      count: Number(count),
    }))
    .sort((a, b) => a.ts - b.ts)
    .slice(-14)
    .map(({ date, count }) => ({ date, count }));

  return {
    platform: "leetcode",
    username: clean,
    name: meta.name || clean,
    avatarUrl: meta.avatar || "",
    totalSolved: d.totalSolved ?? 0,
    totalQuestions: d.totalQuestions ?? 0,
    easySolved: d.easySolved ?? 0,
    totalEasy: d.totalEasy ?? 0,
    mediumSolved: d.mediumSolved ?? 0,
    totalMedium: d.totalMedium ?? 0,
    hardSolved: d.hardSolved ?? 0,
    totalHard: d.totalHard ?? 0,
    acceptanceRate,
    totalAcSubmissions: acAll,
    totalAllSubmissions: totalAll,
    ranking: d.ranking ?? 0,
    contributionPoints: d.contributionPoint ?? 0,
    reputation: d.reputation ?? 0,
    activeDays: streaks.activeDays,
    maxStreak: streaks.maxStreak,
    currentStreak: streaks.currentStreak,
    calendarEntries,
    recentSubmissions: Array.isArray(d.recentSubmissions)
      ? d.recentSubmissions.slice(0, 8)
      : [],
    profileUrl: `https://leetcode.com/u/${encodeURIComponent(clean)}/`,
  };
}

async function fetchCodeforcesProfile(
  username: string
): Promise<CodeforcesProfileData> {
  const clean = username.trim();
  const [infoRes, statusRes, ratingRes] = await Promise.all([
    axios.get(
      `${CODEFORCES_API}/user.info?handles=${encodeURIComponent(clean)}`
    ),
    axios
      .get(
        `${CODEFORCES_API}/user.status?handle=${encodeURIComponent(
          clean
        )}&from=1&count=1000`
      )
      .catch(() => ({ data: { result: [] } })),
    axios
      .get(
        `${CODEFORCES_API}/user.rating?handle=${encodeURIComponent(clean)}`
      )
      .catch(() => ({ data: { result: [] } })),
  ]);

  const user = infoRes.data?.result?.[0];
  if (!user) {
    throw new Error("Codeforces handle not found");
  }

  const submissions: any[] = Array.isArray(statusRes.data?.result)
    ? statusRes.data.result
    : [];
  const contests: any[] = Array.isArray(ratingRes.data?.result)
    ? ratingRes.data.result
    : [];

  const solvedSet = new Set<string>();
  const tagCounts: Record<string, number> = {};
  const acTimestamps: number[] = [];

  submissions.forEach((sub) => {
    if (sub.creationTimeSeconds) {
      acTimestamps.push(sub.creationTimeSeconds);
    }
    if (sub.verdict === "OK" && sub.problem) {
      const key = `${sub.problem.contestId}-${sub.problem.index}`;
      if (!solvedSet.has(key)) {
        solvedSet.add(key);
        (sub.problem.tags || []).forEach((tag: string) => {
          tagCounts[tag] = (tagCounts[tag] || 0) + 1;
        });
      }
    }
  });

  const streaks = computeStreaksFromDayTimestamps(acTimestamps);
  const topTags = Object.entries(tagCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([tag, count]) => ({ tag, count }));

  const recentSubmissions: CodeforcesSubmission[] = submissions
    .slice(0, 8)
    .map((s) => ({
      problemName: s.problem?.name || "Unknown",
      contestId: s.problem?.contestId || 0,
      index: s.problem?.index || "",
      verdict: s.verdict || "UNKNOWN",
      lang: s.programmingLanguage || "",
      rating: s.problem?.rating,
      creationTimeSeconds: s.creationTimeSeconds || 0,
    }));

  const fullName = [user.firstName, user.lastName].filter(Boolean).join(" ");
  const location = [user.city, user.country].filter(Boolean).join(", ");

  return {
    platform: "codeforces",
    username: user.handle,
    fullName: fullName || user.handle,
    avatarUrl: user.titlePhoto || user.avatar || "",
    organization: user.organization || "",
    location,
    rating: user.rating ?? 0,
    maxRating: user.maxRating ?? 0,
    rank: user.rank || "unrated",
    maxRank: user.maxRank || "unrated",
    contribution: user.contribution ?? 0,
    friendOfCount: user.friendOfCount ?? 0,
    solvedCount: solvedSet.size,
    contestsCount: contests.length,
    maxStreak: streaks.maxStreak,
    activeDays: streaks.activeDays,
    topTags,
    recentSubmissions,
    profileUrl: `https://codeforces.com/profile/${encodeURIComponent(
      user.handle
    )}`,
  };
}

async function fetchCodeChefProfile(
  username: string
): Promise<CodeChefProfileData> {
  const clean = username.trim();
  const candidates = [
    `${CODECHEF_API}/${encodeURIComponent(clean)}`,
    `https://competeapi.vercel.app/user/codechef/${encodeURIComponent(clean)}`,
    `https://cp-rating-api.vercel.app/codechef/${encodeURIComponent(clean)}`,
  ];

  let d: any = null;
  let lastError: any = null;

  for (const url of Array.from(new Set(candidates))) {
    try {
      const res = await axios.get(url);
      if (res.data && !res.data.error && res.data.success !== false) {
        d = res.data;
        break;
      }
    } catch (err) {
      lastError = err;
    }
  }

  if (!d) {
    throw new Error(
      lastError?.response?.status === 402
        ? "CodeChef API provider returned 402 Payment Required. Configure a custom REACT_APP_CODECHEF_API_BASE in .env."
        : "CodeChef handle not found or CodeChef API is temporarily unavailable."
    );
  }

  const parsedCurrentRating = Number(
    d.currentRating ?? d.rating_number ?? d.rating ?? 0
  );
  const parsedHighestRating = Number(
    d.highestRating ?? d.max_rating ?? d.maxRating ?? parsedCurrentRating
  );

  const heatMap: any[] = Array.isArray(d.heatMap) ? d.heatMap : [];
  const dayTimestamps = heatMap
    .filter((h) => h.date && Number(h.value) > 0)
    .map((h) => Math.floor(new Date(h.date).getTime() / 1000))
    .filter((n) => !Number.isNaN(n));

  const streaks = computeStreaksFromDayTimestamps(dayTimestamps);
  const heatMapEntries = heatMap
    .filter((h) => Number(h.value) > 0)
    .slice(-14)
    .map((h) => ({
      date: h.date,
      count: Number(h.value),
    }));

  const ratingData: any[] = Array.isArray(d.ratingData) ? d.ratingData : [];
  const recentContests: CodeChefContest[] = ratingData
    .slice(-6)
    .reverse()
    .map((c) => ({
      name: c.name || c.code || "Contest",
      rating: Number(c.rating ?? 0),
      rank: Number(c.rank ?? 0),
      endDate: c.end_date || "",
    }));

  return {
    platform: "codechef",
    username: clean,
    name: d.name || clean,
    avatarUrl: d.profile || d.avatar || "",
    countryName: d.countryName || d.country || "",
    countryFlag: d.countryFlag || "",
    currentRating: Number.isNaN(parsedCurrentRating) ? 0 : parsedCurrentRating,
    highestRating: Number.isNaN(parsedHighestRating) ? 0 : parsedHighestRating,
    stars: d.stars || "1★",
    globalRank: Number(d.globalRank ?? d.global_rank ?? 0),
    countryRank: Number(d.countryRank ?? d.country_rank ?? 0),
    contestsCount: ratingData.length,
    activeDays: streaks.activeDays,
    maxStreak: streaks.maxStreak,
    currentStreak: streaks.currentStreak,
    heatMapEntries,
    recentContests,
    profileUrl: `https://www.codechef.com/users/${encodeURIComponent(clean)}`,
  };
}

async function fetchByPlatform(
  platform: Platform,
  username: string
): Promise<ProfileData> {
  if (!username.trim()) {
    throw new Error("Please enter a valid username");
  }
  if (platform === "github") return fetchGitHubProfile(username);
  if (platform === "leetcode") return fetchLeetCodeProfile(username);
  if (platform === "codeforces") return fetchCodeforcesProfile(username);
  return fetchCodeChefProfile(username);
}

interface RadarAxis {
  label: string;
  valueA: number; // 0..100
  valueB?: number; // 0..100
  rawA: string;
  rawB?: string;
}

function normalize(val: number, maxRef: number): number {
  if (val <= 0) return 8;
  return Math.min(100, Math.max(10, Math.round((val / maxRef) * 100)));
}

function buildCoordinateAxes(
  a: ProfileData,
  b?: ProfileData | null
): RadarAxis[] {
  if (a.platform === "github") {
    const bGh = b && b.platform === "github" ? b : null;
    return [
      {
        label: "Repos",
        valueA: normalize(a.publicRepos, 80),
        valueB: bGh ? normalize(bGh.publicRepos, 80) : undefined,
        rawA: `${a.publicRepos}`,
        rawB: bGh ? `${bGh.publicRepos}` : undefined,
      },
      {
        label: "Stars",
        valueA: normalize(a.totalStars, 200),
        valueB: bGh ? normalize(bGh.totalStars, 200) : undefined,
        rawA: `${a.totalStars}`,
        rawB: bGh ? `${bGh.totalStars}` : undefined,
      },
      {
        label: "Forks",
        valueA: normalize(a.totalForks, 80),
        valueB: bGh ? normalize(bGh.totalForks, 80) : undefined,
        rawA: `${a.totalForks}`,
        rawB: bGh ? `${bGh.totalForks}` : undefined,
      },
      {
        label: "Followers",
        valueA: normalize(a.followers, 150),
        valueB: bGh ? normalize(bGh.followers, 150) : undefined,
        rawA: `${a.followers}`,
        rawB: bGh ? `${bGh.followers}` : undefined,
      },
      {
        label: "Languages",
        valueA: normalize(a.topLanguages.length, 6),
        valueB: bGh ? normalize(bGh.topLanguages.length, 6) : undefined,
        rawA: `${a.topLanguages.length}`,
        rawB: bGh ? `${bGh.topLanguages.length}` : undefined,
      },
    ];
  }

  if (a.platform === "leetcode") {
    const bLc = b && b.platform === "leetcode" ? b : null;
    return [
      {
        label: "Solved",
        valueA: normalize(a.totalSolved, 1000),
        valueB: bLc ? normalize(bLc.totalSolved, 1000) : undefined,
        rawA: `${a.totalSolved}`,
        rawB: bLc ? `${bLc.totalSolved}` : undefined,
      },
      {
        label: "Hard",
        valueA: normalize(a.hardSolved, 150),
        valueB: bLc ? normalize(bLc.hardSolved, 150) : undefined,
        rawA: `${a.hardSolved}`,
        rawB: bLc ? `${bLc.hardSolved}` : undefined,
      },
      {
        label: "Accuracy",
        valueA: normalize(a.acceptanceRate, 100),
        valueB: bLc ? normalize(bLc.acceptanceRate, 100) : undefined,
        rawA: `${a.acceptanceRate}%`,
        rawB: bLc ? `${bLc.acceptanceRate}%` : undefined,
      },
      {
        label: "Streak",
        valueA: normalize(a.maxStreak, 30),
        valueB: bLc ? normalize(bLc.maxStreak, 30) : undefined,
        rawA: `${a.maxStreak}d`,
        rawB: bLc ? `${bLc.maxStreak}d` : undefined,
      },
      {
        label: "Active Days",
        valueA: normalize(a.activeDays, 120),
        valueB: bLc ? normalize(bLc.activeDays, 120) : undefined,
        rawA: `${a.activeDays}`,
        rawB: bLc ? `${bLc.activeDays}` : undefined,
      },
    ];
  }

  if (a.platform === "codeforces") {
    const bCf = b && b.platform === "codeforces" ? b : null;
    return [
      {
        label: "Rating",
        valueA: normalize(a.rating, 2400),
        valueB: bCf ? normalize(bCf.rating, 2400) : undefined,
        rawA: `${a.rating}`,
        rawB: bCf ? `${bCf.rating}` : undefined,
      },
      {
        label: "Max Rating",
        valueA: normalize(a.maxRating, 2400),
        valueB: bCf ? normalize(bCf.maxRating, 2400) : undefined,
        rawA: `${a.maxRating}`,
        rawB: bCf ? `${bCf.maxRating}` : undefined,
      },
      {
        label: "Solved",
        valueA: normalize(a.solvedCount, 500),
        valueB: bCf ? normalize(bCf.solvedCount, 500) : undefined,
        rawA: `${a.solvedCount}`,
        rawB: bCf ? `${bCf.solvedCount}` : undefined,
      },
      {
        label: "Contests",
        valueA: normalize(a.contestsCount, 60),
        valueB: bCf ? normalize(bCf.contestsCount, 60) : undefined,
        rawA: `${a.contestsCount}`,
        rawB: bCf ? `${bCf.contestsCount}` : undefined,
      },
      {
        label: "Streak",
        valueA: normalize(a.maxStreak, 20),
        valueB: bCf ? normalize(bCf.maxStreak, 20) : undefined,
        rawA: `${a.maxStreak}d`,
        rawB: bCf ? `${bCf.maxStreak}d` : undefined,
      },
    ];
  }

  const bCc = b && b.platform === "codechef" ? b : null;
  return [
    {
      label: "Rating",
      valueA: normalize(a.currentRating, 2400),
      valueB: bCc ? normalize(bCc.currentRating, 2400) : undefined,
      rawA: `${a.currentRating}`,
      rawB: bCc ? `${bCc.currentRating}` : undefined,
    },
    {
      label: "Peak Rating",
      valueA: normalize(a.highestRating, 2400),
      valueB: bCc ? normalize(bCc.highestRating, 2400) : undefined,
      rawA: `${a.highestRating}`,
      rawB: bCc ? `${bCc.highestRating}` : undefined,
    },
    {
      label: "Contests",
      valueA: normalize(a.contestsCount, 50),
      valueB: bCc ? normalize(bCc.contestsCount, 50) : undefined,
      rawA: `${a.contestsCount}`,
      rawB: bCc ? `${bCc.contestsCount}` : undefined,
    },
    {
      label: "Streak",
      valueA: normalize(a.maxStreak, 20),
      valueB: bCc ? normalize(bCc.maxStreak, 20) : undefined,
      rawA: `${a.maxStreak}d`,
      rawB: bCc ? `${bCc.maxStreak}d` : undefined,
    },
    {
      label: "Active Days",
      valueA: normalize(a.activeDays, 90),
      valueB: bCc ? normalize(bCc.activeDays, 90) : undefined,
      rawA: `${a.activeDays}`,
      rawB: bCc ? `${bCc.activeDays}` : undefined,
    },
  ];
}

const CoordinateRadarChart: React.FC<{
  a: ProfileData;
  b?: ProfileData | null;
}> = ({ a, b }) => {
  const axes = buildCoordinateAxes(a, b);
  const cx = 160;
  const cy = 150;
  const maxR = 96;
  const count = axes.length;

  const getPoint = (idx: number, pct: number) => {
    const angle = (Math.PI * 2 * idx) / count - Math.PI / 2;
    const r = (pct / 100) * maxR;
    return {
      x: cx + r * Math.cos(angle),
      y: cy + r * Math.sin(angle),
    };
  };

  const polyA = axes
    .map((ax, i) => {
      const p = getPoint(i, ax.valueA);
      return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
    })
    .join(" ");

  const polyB =
    b && axes.every((ax) => typeof ax.valueB === "number")
      ? axes
          .map((ax, i) => {
            const p = getPoint(i, ax.valueB || 0);
            return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
          })
          .join(" ")
      : null;

  return (
    <div className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-6 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div>
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <Compass className="h-4 w-4 text-emerald-400" />
            Profile Coordinate Radar
          </h3>
          <p className="text-xs text-zinc-400">
            Normalized 5-axis capability coordinates (0–100 scale)
          </p>
        </div>
        <div className="flex items-center gap-4 font-mono text-xs">
          <span className="inline-flex items-center gap-1.5 text-emerald-300">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
            {a.username}
          </span>
          {b && (
            <span className="inline-flex items-center gap-1.5 text-indigo-300">
              <span className="h-2.5 w-2.5 rounded-full bg-indigo-400" />
              {b.username}
            </span>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        <div className="md:col-span-6 flex justify-center">
          <svg viewBox="0 0 320 300" className="w-full max-w-[320px]">
            {[25, 50, 75, 100].map((ring) => {
              const pts = axes
                .map((_, i) => {
                  const p = getPoint(i, ring);
                  return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
                })
                .join(" ");
              return (
                <polygon
                  key={ring}
                  points={pts}
                  fill="none"
                  stroke="#27272a"
                  strokeWidth="1"
                />
              );
            })}

            {axes.map((ax, i) => {
              const outer = getPoint(i, 100);
              const labelPos = getPoint(i, 124);
              return (
                <g key={ax.label}>
                  <line
                    x1={cx}
                    y1={cy}
                    x2={outer.x}
                    y2={outer.y}
                    stroke="#27272a"
                    strokeWidth="1"
                  />
                  <text
                    x={labelPos.x}
                    y={labelPos.y}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    fill="#a1a1aa"
                    fontSize="11"
                    fontFamily="monospace"
                  >
                    {ax.label}
                  </text>
                </g>
              );
            })}

            <polygon
              points={polyA}
              fill="rgba(16, 185, 129, 0.22)"
              stroke="#10b981"
              strokeWidth="2"
            />
            {polyB && (
              <polygon
                points={polyB}
                fill="rgba(80, 70, 230, 0.22)"
                stroke="#6366f1"
                strokeWidth="2"
              />
            )}
          </svg>
        </div>

        <div className="md:col-span-6 space-y-2.5">
          {axes.map((ax) => (
            <div
              key={ax.label}
              className="flex items-center justify-between rounded-xl border border-zinc-800 bg-zinc-950/60 px-3.5 py-2.5 font-mono text-xs"
            >
              <span className="text-zinc-300">{ax.label}</span>
              <div className="flex items-center gap-3">
                <span className="text-emerald-400 font-bold">
                  {ax.rawA} ({ax.valueA})
                </span>
                {ax.rawB !== undefined && (
                  <span className="text-indigo-400 font-bold">
                    vs {ax.rawB} ({ax.valueB})
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const StatBox: React.FC<{
  label: string;
  value: string | number;
  sub?: string;
  highlight?: boolean;
}> = ({ label, value, sub, highlight }) => (
  <div className="rounded-xl border border-zinc-800 bg-zinc-950/70 p-3">
    <div className="text-[11px] font-mono text-zinc-500">{label}</div>
    <div
      className={`mt-1 font-mono text-lg font-bold ${
        highlight ? "text-emerald-400" : "text-white"
      }`}
    >
      {value}
    </div>
    {sub && (
      <div className="text-[10px] font-mono text-zinc-500 mt-0.5">{sub}</div>
    )}
  </div>
);

const ProgressBar: React.FC<{
  label: string;
  solved: number;
  total: number;
  colorClass: string;
}> = ({ label, solved, total, colorClass }) => {
  const pct = total > 0 ? Math.min(100, Math.round((solved / total) * 100)) : 0;
  return (
    <div>
      <div className="flex justify-between text-xs font-mono mb-1">
        <span className="text-zinc-300">{label}</span>
        <span className="text-zinc-400">
          <strong className="text-white">{solved}</strong> / {total} ({pct}%)
        </span>
      </div>
      <div className="h-2 w-full rounded-full bg-zinc-800 overflow-hidden">
        <div
          className={`h-full rounded-full ${colorClass}`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
};

const ProfileCard: React.FC<{ data: ProfileData; label?: string }> = ({
  data,
  label,
}) => {
  return (
    <div className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-6 shadow-xl backdrop-blur-md space-y-5">
      {/* Header with Avatar */}
      <div className="flex items-start justify-between gap-3 border-b border-zinc-800 pb-4">
        <div className="flex items-center gap-3.5">
          {data.avatarUrl ? (
            <img
              src={data.avatarUrl}
              alt={data.username}
              className="h-14 w-14 rounded-xl border border-zinc-700 object-cover bg-zinc-800"
            />
          ) : (
            <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-zinc-700 bg-zinc-800 text-indigo-400">
              <Code2 className="h-7 w-7" />
            </div>
          )}
          <div>
            {label && (
              <span className="font-mono text-[11px] uppercase tracking-wider text-emerald-400 block">
                {label}
              </span>
            )}
            <h3 className="text-lg font-bold text-white">
              {"name" in data && data.name ? data.name : data.username}
            </h3>
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-zinc-400">
              <span>@{data.username}</span>
              <span>·</span>
              <span className="uppercase text-indigo-300">{data.platform}</span>
            </div>
          </div>
        </div>
        <a
          href={data.profileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-1.5 font-mono text-xs text-zinc-200 hover:text-white"
        >
          Profile <ExternalLink className="h-3 w-3" />
        </a>
      </div>

      {/* GitHub Details */}
      {data.platform === "github" && (
        <div className="space-y-5">
          <div className="space-y-1.5">
            <p className="text-sm text-zinc-300">{data.bio}</p>
            <div className="flex flex-wrap gap-3 text-xs text-zinc-400 font-mono">
              {data.location && (
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 text-emerald-400" />
                  {data.location}
                </span>
              )}
              {data.company && <span>🏢 {data.company}</span>}
              {data.createdAt && (
                <span className="inline-flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5 text-indigo-400" />
                  Joined {new Date(data.createdAt).getFullYear()}
                </span>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <StatBox label="Public Repos" value={data.publicRepos} highlight />
            <StatBox label="Total Stars" value={data.totalStars} highlight />
            <StatBox label="Total Forks" value={data.totalForks} />
            <StatBox label="Followers" value={data.followers} />
          </div>

          {data.topLanguages.length > 0 && (
            <div>
              <h4 className="font-mono text-xs uppercase text-zinc-400 mb-2">
                Top Languages
              </h4>
              <div className="flex flex-wrap gap-2">
                {data.topLanguages.map((lang) => (
                  <span
                    key={lang.name}
                    className="rounded-lg border border-indigo-500/30 bg-indigo-500/10 px-3 py-1 font-mono text-xs text-indigo-300"
                  >
                    {lang.name} · {lang.pct}%
                  </span>
                ))}
              </div>
            </div>
          )}

          {data.topRepos.length > 0 && (
            <div>
              <h4 className="font-mono text-xs uppercase text-zinc-400 mb-2">
                Top Repositories
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {data.topRepos.map((repo) => (
                  <a
                    key={repo.name}
                    href={repo.htmlUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-xl border border-zinc-800 bg-zinc-950/70 p-3 hover:border-indigo-500/40 transition-colors"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-bold text-white truncate">
                        {repo.name}
                      </span>
                      <div className="flex items-center gap-2 font-mono text-[11px] text-zinc-400 shrink-0">
                        <span className="inline-flex items-center gap-0.5 text-amber-400">
                          <Star className="h-3 w-3" /> {repo.stars}
                        </span>
                        <span className="inline-flex items-center gap-0.5">
                          <GitFork className="h-3 w-3" /> {repo.forks}
                        </span>
                      </div>
                    </div>
                    <p className="mt-1 text-[11px] text-zinc-400 line-clamp-2">
                      {repo.description}
                    </p>
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* LeetCode Details */}
      {data.platform === "leetcode" && (
        <div className="space-y-5">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <StatBox
              label="Total Solved"
              value={data.totalSolved}
              sub={`of ${data.totalQuestions}`}
              highlight
            />
            <StatBox
              label="Acceptance"
              value={`${data.acceptanceRate}%`}
              sub={`${data.totalAcSubmissions}/${data.totalAllSubmissions}`}
            />
            <StatBox
              label="Global Rank"
              value={`#${data.ranking.toLocaleString()}`}
            />
            <StatBox
              label="Max Streak"
              value={`${data.maxStreak}d`}
              sub={`${data.activeDays} active days`}
              highlight
            />
          </div>

          <div className="rounded-xl border border-zinc-800 bg-zinc-950/60 p-4 space-y-3">
            <ProgressBar
              label="Easy"
              solved={data.easySolved}
              total={data.totalEasy}
              colorClass="bg-emerald-500"
            />
            <ProgressBar
              label="Medium"
              solved={data.mediumSolved}
              total={data.totalMedium}
              colorClass="bg-amber-500"
            />
            <ProgressBar
              label="Hard"
              solved={data.hardSolved}
              total={data.totalHard}
              colorClass="bg-rose-500"
            />
          </div>

          <div className="grid grid-cols-3 gap-3">
            <StatBox label="Current Streak" value={`${data.currentStreak}d`} />
            <StatBox label="Contribution" value={data.contributionPoints} />
            <StatBox label="Reputation" value={data.reputation} />
          </div>

          {data.calendarEntries.length > 0 && (
            <div>
              <h4 className="font-mono text-xs uppercase text-zinc-400 mb-2 flex items-center gap-1.5">
                <Flame className="h-3.5 w-3.5 text-amber-400" />
                Recent Active Days
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {data.calendarEntries.map((entry) => (
                  <div
                    key={entry.date}
                    className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 font-mono text-[11px] text-emerald-300"
                  >
                    {entry.date}: <strong>{entry.count}</strong>
                  </div>
                ))}
              </div>
            </div>
          )}

          {data.recentSubmissions.length > 0 && (
            <div>
              <h4 className="font-mono text-xs uppercase text-zinc-400 mb-2 flex items-center gap-1.5">
                <Activity className="h-3.5 w-3.5 text-indigo-400" />
                Recent Submissions
              </h4>
              <div className="space-y-1.5 max-h-56 overflow-y-auto pr-1">
                {data.recentSubmissions.map((sub, i) => {
                  const isAc = sub.statusDisplay === "Accepted";
                  const isTle = sub.statusDisplay === "Time Limit Exceeded";
                  return (
                    <a
                      key={`${sub.timestamp}-${i}`}
                      href={`https://leetcode.com/problems/${sub.titleSlug}/`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-2 rounded-lg border border-zinc-800 bg-zinc-950/60 px-3 py-2 text-xs hover:border-indigo-500/40 transition-colors"
                    >
                      <span className="font-medium text-zinc-200 truncate">
                        {sub.title}
                      </span>
                      <div className="flex items-center gap-2 shrink-0 font-mono text-[11px]">
                        <span className="text-zinc-500 uppercase">
                          {sub.lang}
                        </span>
                        <span
                          className={`rounded px-2 py-0.5 font-semibold ${
                            isAc
                              ? "bg-emerald-500/15 text-emerald-300"
                              : isTle
                              ? "bg-amber-500/15 text-amber-300"
                              : "bg-rose-500/15 text-rose-300"
                          }`}
                        >
                          {sub.statusDisplay}
                        </span>
                      </div>
                    </a>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Codeforces Details */}
      {data.platform === "codeforces" && (
        <div className="space-y-5">
          {(data.organization || data.location) && (
            <div className="flex flex-wrap gap-3 text-xs text-zinc-400 font-mono">
              {data.organization && <span>🏛 {data.organization}</span>}
              {data.location && <span>📍 {data.location}</span>}
            </div>
          )}

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <StatBox
              label="Rating"
              value={data.rating}
              sub={data.rank}
              highlight
            />
            <StatBox
              label="Max Rating"
              value={data.maxRating}
              sub={data.maxRank}
            />
            <StatBox
              label="Solved (Recent)"
              value={data.solvedCount}
              highlight
            />
            <StatBox
              label="Contests"
              value={data.contestsCount}
              sub={`Max streak ${data.maxStreak}d`}
            />
          </div>

          {data.topTags.length > 0 && (
            <div>
              <h4 className="font-mono text-xs uppercase text-zinc-400 mb-2">
                Top Solved Tags
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {data.topTags.map((t) => (
                  <span
                    key={t.tag}
                    className="rounded-lg border border-indigo-500/30 bg-indigo-500/10 px-2.5 py-1 font-mono text-xs text-indigo-300"
                  >
                    {t.tag} ({t.count})
                  </span>
                ))}
              </div>
            </div>
          )}

          {data.recentSubmissions.length > 0 && (
            <div>
              <h4 className="font-mono text-xs uppercase text-zinc-400 mb-2">
                Recent Submissions
              </h4>
              <div className="space-y-1.5 max-h-52 overflow-y-auto pr-1">
                {data.recentSubmissions.map((sub, i) => (
                  <a
                    key={`${sub.creationTimeSeconds}-${i}`}
                    href={`https://codeforces.com/contest/${sub.contestId}/problem/${sub.index}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-2 rounded-lg border border-zinc-800 bg-zinc-950/60 px-3 py-2 text-xs hover:border-indigo-500/40 transition-colors"
                  >
                    <span className="font-medium text-zinc-200 truncate">
                      {sub.contestId}
                      {sub.index} · {sub.problemName}
                    </span>
                    <span
                      className={`shrink-0 rounded px-2 py-0.5 font-mono text-[11px] font-semibold ${
                        sub.verdict === "OK"
                          ? "bg-emerald-500/15 text-emerald-300"
                          : "bg-rose-500/15 text-rose-300"
                      }`}
                    >
                      {sub.verdict}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* CodeChef Details */}
      {data.platform === "codechef" && (
        <div className="space-y-5">
          {data.countryName && (
            <div className="flex items-center gap-2 text-xs font-mono text-zinc-400">
              {data.countryFlag && (
                <img
                  src={data.countryFlag}
                  alt={data.countryName}
                  className="h-4 w-6 rounded-sm object-cover"
                />
              )}
              <span>{data.countryName}</span>
              <span>·</span>
              <span className="text-amber-400 font-bold">{data.stars}</span>
            </div>
          )}

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <StatBox
              label="Current Rating"
              value={data.currentRating}
              sub={data.stars}
              highlight
            />
            <StatBox label="Highest Rating" value={data.highestRating} />
            <StatBox
              label="Global Rank"
              value={`#${data.globalRank.toLocaleString()}`}
              sub={`Country #${data.countryRank.toLocaleString()}`}
            />
            <StatBox
              label="Max Streak"
              value={`${data.maxStreak}d`}
              sub={`${data.activeDays} active days`}
              highlight
            />
          </div>

          {data.heatMapEntries.length > 0 && (
            <div>
              <h4 className="font-mono text-xs uppercase text-zinc-400 mb-2 flex items-center gap-1.5">
                <Flame className="h-3.5 w-3.5 text-amber-400" />
                Recent Activity Heatmap
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {data.heatMapEntries.map((entry) => (
                  <div
                    key={entry.date}
                    className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 font-mono text-[11px] text-emerald-300"
                  >
                    {entry.date}: <strong>{entry.count}</strong>
                  </div>
                ))}
              </div>
            </div>
          )}

          {data.recentContests.length > 0 && (
            <div>
              <h4 className="font-mono text-xs uppercase text-zinc-400 mb-2">
                Recent Contests ({data.contestsCount} total)
              </h4>
              <div className="space-y-1.5">
                {data.recentContests.map((c, i) => (
                  <div
                    key={`${c.name}-${i}`}
                    className="flex items-center justify-between gap-2 rounded-lg border border-zinc-800 bg-zinc-950/60 px-3 py-2 text-xs"
                  >
                    <span className="font-medium text-zinc-200 truncate">
                      {c.name}
                    </span>
                    <div className="flex items-center gap-3 font-mono text-[11px] shrink-0">
                      <span className="text-zinc-400">Rank #{c.rank}</span>
                      <span className="text-emerald-400 font-bold">
                        {c.rating}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

interface DiffRow {
  label: string;
  a: number;
  b: number;
  lowerIsBetter?: boolean;
  suffix?: string;
}

const ComparisonTable: React.FC<{ a: ProfileData; b: ProfileData }> = ({
  a,
  b,
}) => {
  if (a.platform !== b.platform) return null;

  let rows: DiffRow[] = [];
  if (a.platform === "github" && b.platform === "github") {
    rows = [
      { label: "Public Repositories", a: a.publicRepos, b: b.publicRepos },
      { label: "Total Repo Stars", a: a.totalStars, b: b.totalStars },
      { label: "Total Forks", a: a.totalForks, b: b.totalForks },
      { label: "Followers", a: a.followers, b: b.followers },
      { label: "Following", a: a.following, b: b.following },
    ];
  } else if (a.platform === "leetcode" && b.platform === "leetcode") {
    rows = [
      { label: "Total Solved", a: a.totalSolved, b: b.totalSolved },
      { label: "Easy Solved", a: a.easySolved, b: b.easySolved },
      { label: "Medium Solved", a: a.mediumSolved, b: b.mediumSolved },
      { label: "Hard Solved", a: a.hardSolved, b: b.hardSolved },
      {
        label: "Acceptance Rate",
        a: a.acceptanceRate,
        b: b.acceptanceRate,
        suffix: "%",
      },
      { label: "Max Streak (Days)", a: a.maxStreak, b: b.maxStreak },
      { label: "Active Days", a: a.activeDays, b: b.activeDays },
      {
        label: "Global Ranking",
        a: a.ranking,
        b: b.ranking,
        lowerIsBetter: true,
      },
    ];
  } else if (a.platform === "codeforces" && b.platform === "codeforces") {
    rows = [
      { label: "Current Rating", a: a.rating, b: b.rating },
      { label: "Max Rating", a: a.maxRating, b: b.maxRating },
      { label: "Contests Participated", a: a.contestsCount, b: b.contestsCount },
      { label: "Solved (Recent 1k)", a: a.solvedCount, b: b.solvedCount },
      { label: "Max Streak (Days)", a: a.maxStreak, b: b.maxStreak },
      { label: "Contribution", a: a.contribution, b: b.contribution },
    ];
  } else if (a.platform === "codechef" && b.platform === "codechef") {
    rows = [
      { label: "Current Rating", a: a.currentRating, b: b.currentRating },
      { label: "Highest Rating", a: a.highestRating, b: b.highestRating },
      { label: "Contests Participated", a: a.contestsCount, b: b.contestsCount },
      { label: "Max Streak (Days)", a: a.maxStreak, b: b.maxStreak },
      { label: "Active Days", a: a.activeDays, b: b.activeDays },
      {
        label: "Global Rank",
        a: a.globalRank,
        b: b.globalRank,
        lowerIsBetter: true,
      },
    ];
  }

  return (
    <div className="rounded-2xl border border-zinc-800 bg-zinc-900/70 overflow-hidden shadow-xl">
      <div className="border-b border-zinc-800 bg-zinc-950/60 px-6 py-4 flex items-center justify-between">
        <h3 className="text-base font-bold text-white flex items-center gap-2">
          <ArrowLeftRight className="h-4 w-4 text-emerald-400" />
          Metric Difference ({a.username} vs {b.username})
        </h3>
        <span className="font-mono text-xs text-zinc-400">Delta = A − B</span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-zinc-800 font-mono text-xs text-zinc-400">
              <th className="px-6 py-3">Metric</th>
              <th className="px-6 py-3">{a.username} (A)</th>
              <th className="px-6 py-3">{b.username} (B)</th>
              <th className="px-6 py-3">Difference (A − B)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800/70">
            {rows.map((row) => {
              const rawDiff = Number((row.a - row.b).toFixed(2));
              const aIsBetter = row.lowerIsBetter
                ? row.a < row.b
                : row.a > row.b;
              const isTie = rawDiff === 0;
              const sign = rawDiff > 0 ? "+" : "";
              return (
                <tr key={row.label} className="hover:bg-zinc-800/30">
                  <td className="px-6 py-3.5 font-medium text-zinc-200">
                    {row.label}
                  </td>
                  <td className="px-6 py-3.5 font-mono text-zinc-100">
                    {row.a.toLocaleString()}
                    {row.suffix || ""}
                  </td>
                  <td className="px-6 py-3.5 font-mono text-zinc-100">
                    {row.b.toLocaleString()}
                    {row.suffix || ""}
                  </td>
                  <td className="px-6 py-3.5 font-mono">
                    {isTie ? (
                      <span className="rounded-full bg-zinc-800 px-2.5 py-0.5 text-xs text-zinc-400">
                        Equal (0)
                      </span>
                    ) : (
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                          aIsBetter
                            ? "bg-emerald-500/15 text-emerald-300 border border-emerald-500/30"
                            : "bg-rose-500/15 text-rose-300 border border-rose-500/30"
                        }`}
                      >
                        {sign}
                        {rawDiff.toLocaleString()}
                        {row.suffix || ""}
                      </span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const UserDataScraper: React.FC = () => {
  const [mode, setMode] = useState<Mode>("inspect");
  const [platform, setPlatform] = useState<Platform>("github");
  const [usernameA, setUsernameA] = useState(DEFAULT_GH);
  const [usernameB, setUsernameB] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [singleResult, setSingleResult] = useState<ProfileData | null>(null);
  const [compareResults, setCompareResults] = useState<{
    a: ProfileData;
    b: ProfileData;
  } | null>(null);

  const handlePlatformChange = (next: Platform) => {
    setPlatform(next);
    setError("");
    setSingleResult(null);
    setCompareResults(null);
    if (next === "github") setUsernameA(DEFAULT_GH);
    else if (next === "leetcode") setUsernameA(DEFAULT_LC);
    else if (next === "codeforces") setUsernameA(DEFAULT_CF);
    else setUsernameA(DEFAULT_CC);
  };

  const handleFetch = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      if (mode === "inspect") {
        const res = await fetchByPlatform(platform, usernameA);
        setSingleResult(res);
        setCompareResults(null);
      } else {
        if (!usernameA.trim() || !usernameB.trim()) {
          throw new Error("Enter both Profile A and Profile B usernames.");
        }
        const [resA, resB] = await Promise.all([
          fetchByPlatform(platform, usernameA),
          fetchByPlatform(platform, usernameB),
        ]);
        setCompareResults({ a: resA, b: resB });
        setSingleResult(null);
      }
    } catch (err: any) {
      setError(
        err?.message ||
          "Failed to fetch profile data. Verify username and try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 pt-28 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3 py-1 font-mono text-xs text-indigo-300 mb-3">
              <Sparkles className="h-3.5 w-3.5" />
              Developer Profile Analytics &amp; Coordinate Diff Tool
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              GitHub, LeetCode, Codeforces &amp; CodeChef
            </h1>
            <p className="mt-2 text-sm text-zinc-400 max-w-2xl">
              Fetch live stats, streaks, submissions, and coordinate radar maps
              across GitHub, LeetCode, Codeforces, and CodeChef, or compare two
              profiles side-by-side.
            </p>
          </div>

          {/* Mode Switcher */}
          <div className="inline-flex rounded-xl border border-zinc-800 bg-zinc-900 p-1 self-start">
            <button
              type="button"
              onClick={() => {
                setMode("inspect");
                setError("");
              }}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-all ${
                mode === "inspect"
                  ? "bg-[#5046e6] text-white"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              <User className="h-3.5 w-3.5" />
              Inspect Profile
            </button>
            <button
              type="button"
              onClick={() => {
                setMode("compare");
                setError("");
              }}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-all ${
                mode === "compare"
                  ? "bg-[#5046e6] text-white"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              <ArrowLeftRight className="h-3.5 w-3.5" />
              Compare &amp; Diff
            </button>
          </div>
        </div>

        {/* Platform Selector + Form */}
        <form
          onSubmit={handleFetch}
          className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-6 space-y-5 shadow-xl"
        >
          <div className="flex flex-wrap gap-2">
            {(
              [
                {
                  id: "github",
                  label: "GitHub",
                  icon: <Github className="h-4 w-4" />,
                },
                {
                  id: "leetcode",
                  label: "LeetCode",
                  icon: <Code2 className="h-4 w-4" />,
                },
                {
                  id: "codeforces",
                  label: "Codeforces",
                  icon: <Trophy className="h-4 w-4" />,
                },
                {
                  id: "codechef",
                  label: "CodeChef",
                  icon: <ChefHat className="h-4 w-4" />,
                },
              ] as { id: Platform; label: string; icon: React.ReactNode }[]
            ).map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => handlePlatformChange(p.id)}
                className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-sm font-semibold transition-all ${
                  platform === p.id
                    ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-300"
                    : "border-zinc-800 bg-zinc-950/60 text-zinc-400 hover:text-white"
                }`}
              >
                {p.icon}
                {p.label}
              </button>
            ))}
          </div>

          <div
            className={`grid grid-cols-1 gap-4 ${
              mode === "compare" ? "md:grid-cols-2" : ""
            }`}
          >
            <div>
              <label className="block font-mono text-xs text-zinc-400 mb-1.5">
                {mode === "compare" ? "Profile A Handle" : "Username / Handle"}
              </label>
              <input
                type="text"
                value={usernameA}
                onChange={(e) => setUsernameA(e.target.value)}
                placeholder={`Enter ${platform} handle...`}
                className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-indigo-500 focus:outline-none"
              />
            </div>

            {mode === "compare" && (
              <div>
                <label className="block font-mono text-xs text-zinc-400 mb-1.5">
                  Profile B Handle
                </label>
                <input
                  type="text"
                  value={usernameB}
                  onChange={(e) => setUsernameB(e.target.value)}
                  placeholder={`Enter second ${platform} handle...`}
                  className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-indigo-500 focus:outline-none"
                />
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center gap-2 rounded-xl bg-[#5046e6] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#4338ca] disabled:opacity-60 transition-all"
            >
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : mode === "compare" ? (
                <GitBranch className="h-4 w-4" />
              ) : (
                <Search className="h-4 w-4" />
              )}
              {loading
                ? "Fetching Live Data..."
                : mode === "compare"
                ? "Compare & Map Coordinates"
                : "Fetch Live Profile"}
            </button>

            <span className="font-mono text-xs text-zinc-500 inline-flex items-center gap-1.5">
              <Award className="h-3.5 w-3.5 text-emerald-400" />
              Live APIs + Coordinate Radar + Streak Mapping
            </span>
          </div>

          {error && (
            <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-300">
              {error}
            </div>
          )}
        </form>

        {/* Results */}
        {singleResult && (
          <div className="space-y-6">
            <CoordinateRadarChart a={singleResult} />
            <ProfileCard data={singleResult} />
          </div>
        )}

        {compareResults && (
          <div className="space-y-6">
            <CoordinateRadarChart
              a={compareResults.a}
              b={compareResults.b}
            />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <ProfileCard data={compareResults.a} label="Profile A" />
              <ProfileCard data={compareResults.b} label="Profile B" />
            </div>
            <ComparisonTable a={compareResults.a} b={compareResults.b} />
          </div>
        )}
      </div>
    </div>
  );
};

export default UserDataScraper;
