"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Activity } from "lucide-react";
import { getGitHubStats } from "@/utils/githubApi";

// Pinned repositories in preferred order
const PINNED_REPOS = [
    "Data-agnostic-MLOps-pipeline",
    "Inventory-Management-",
    "Fleet-Flow",
];

interface GitHubStats {
    username: string;
    public_repos: number;
    followers: number;
    totalContributions: number;
    totalStars: number;
    activityData: number[];
    repositories: any[];
}

export default function GitHubStatsSection() {
    const [stats, setStats] = useState<GitHubStats | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        async function loadGitHubStats() {
            try {
                setLoading(true);
                const data = await getGitHubStats();
                if (data) {
                    setStats(data);
                } else {
                    setError("Failed to load GitHub stats");
                }
            } catch (err) {
                console.error("Error loading GitHub stats:", err);
                setError("Unable to fetch GitHub data");
            } finally {
                setLoading(false);
            }
        }

        loadGitHubStats();
    }, []);

    if (loading) {
        return (
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 }}
                className="bg-terminal-black/50 border border-terminal-blue/10 p-3 sm:p-4 md:p-6 rounded-lg flex-1"
            >
                <div className="flex items-center gap-2 mb-2 sm:mb-3 md:mb-4">
                    <Activity className="w-4 sm:w-5 h-4 sm:h-5 text-terminal-blue" />
                    <h2 className="text-xs sm:text-sm font-bold uppercase tracking-widest">GitHub Activity</h2>
                </div>
                <p className="text-[9px] sm:text-[10px] text-terminal-blue/50">Loading real GitHub data...</p>
            </motion.div>
        );
    }

    if (error || !stats) {
        return (
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 }}
                className="bg-terminal-black/50 border border-terminal-blue/10 p-3 sm:p-4 md:p-6 rounded-lg flex-1"
            >
                <div className="flex items-center gap-2 mb-2 sm:mb-3 md:mb-4">
                    <Activity className="w-4 sm:w-5 h-4 sm:h-5 text-terminal-blue" />
                    <h2 className="text-xs sm:text-sm font-bold uppercase tracking-widest">GitHub Activity</h2>
                </div>
                <p className="text-[9px] sm:text-[10px] text-terminal-red/50">
                    {error || "Unable to load GitHub stats"}
                </p>
            </motion.div>
        );
    }

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6 }}
            className="bg-terminal-black/50 border border-terminal-blue/10 p-3 sm:p-4 md:p-6 rounded-lg flex-1"
        >
            <div className="flex items-center gap-2 mb-2 sm:mb-3 md:mb-4">
                <Activity className="w-4 sm:w-5 h-4 sm:h-5 text-terminal-blue" />
                <h2 className="text-xs sm:text-sm font-bold uppercase tracking-widest">GitHub Activity</h2>
            </div>

            {/* Activity Calendar */}
            <div className="flex flex-wrap gap-0.5 sm:gap-1 mb-2 sm:mb-3 md:mb-4">
                {stats.activityData.map((activity, i) => (
                    <div
                        key={i}
                        className={`w-2 sm:w-2.5 md:w-3 h-2 sm:h-2.5 md:h-3 rounded-sm ${
                            activity === 1
                                ? "bg-terminal-blue"
                                : activity > 0
                                ? "bg-terminal-blue/50"
                                : "bg-terminal-blue/10"
                        }`}
                        title={`Activity level: ${Math.round(activity * 100)}%`}
                    ></div>
                ))}
            </div>

            {/* Stats */}
            <div className="space-y-1 sm:space-y-1.5 md:space-y-2">
                <p className="text-[8px] sm:text-[9px] md:text-[10px] text-terminal-blue-dim uppercase">
                    Total Contributions (This Year): <span className="text-terminal-blue font-bold">{stats.totalContributions.toLocaleString()}</span>
                </p>
                <p className="text-[8px] sm:text-[9px] md:text-[10px] text-terminal-blue/50">
                    Public Repos: {stats.public_repos} • Stars: {stats.totalStars} • Followers: {stats.followers}
                </p>
            </div>

            {/* Top Repositories */}
            {stats.repositories.length > 0 && (
                <div className="mt-2 sm:mt-3 md:mt-4 pt-2 sm:pt-3 md:pt-4 border-t border-terminal-blue/10">
                    <p className="text-[8px] sm:text-[9px] md:text-[10px] text-terminal-blue font-bold uppercase mb-1.5 sm:mb-2">Top Repositories</p>
                    <div className="space-y-1 sm:space-y-1.5">
                        {stats.repositories
                            .sort((a, b) => {
                                // Find matching pinned repo index
                                const aIndex = PINNED_REPOS.findIndex(pinned => 
                                    a.name.toLowerCase().includes(pinned.toLowerCase())
                                );
                                const bIndex = PINNED_REPOS.findIndex(pinned => 
                                    b.name.toLowerCase().includes(pinned.toLowerCase())
                                );
                                
                                // Pinned repos come first, in their defined order
                                if (aIndex !== -1 && bIndex !== -1) return aIndex - bIndex;
                                if (aIndex !== -1) return -1;
                                if (bIndex !== -1) return 1;
                                
                                // Non-pinned repos sorted by stars
                                return b.stargazers_count - a.stargazers_count;
                            })
                            .slice(0, 3)
                            .map((repo) => (
                                <div key={repo.name} className="text-[8px] sm:text-[9px] text-terminal-blue/70">
                                    <a 
                                        href={repo.html_url} 
                                        target="_blank" 
                                        rel="noopener noreferrer"
                                        className="hover:text-terminal-blue transition-colors truncate inline-block max-w-full"
                                    >
                                        {repo.name}
                                    </a>
                                    {repo.stargazers_count > 0 && (
                                        <span className="ml-1 sm:ml-2 text-terminal-yellow">⭐ {repo.stargazers_count}</span>
                                    )}
                                </div>
                            ))
                        }
                    </div>
                </div>
            )}
        </motion.div>
    );
}
