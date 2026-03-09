// GitHub API utility to fetch real data from your GitHub profile
const GITHUB_USERNAME = "hprajapati1606-ux";
const GITHUB_API_BASE = "https://api.github.com";

export interface GitHubUser {
    public_repos: number;
    followers: number;
    following: number;
    total_contributions: number;
}

export interface GitHubRepository {
    name: string;
    description: string;
    stargazers_count: number;
    forks_count: number;
    language: string;
    url: string;
    updated_at: string;
}

// Fetch user profile information
export async function fetchGitHubUser(): Promise<any> {
    try {
        const response = await fetch(`${GITHUB_API_BASE}/users/${GITHUB_USERNAME}`);
        if (!response.ok) throw new Error("Failed to fetch GitHub user");
        return await response.json();
    } catch (error) {
        console.error("Error fetching GitHub user:", error);
        return null;
    }
}

// Fetch all public repositories
export async function fetchGitHubRepositories(): Promise<GitHubRepository[]> {
    try {
        const response = await fetch(
            `${GITHUB_API_BASE}/users/${GITHUB_USERNAME}/repos?sort=stars&per_page=100`
        );
        if (!response.ok) throw new Error("Failed to fetch repositories");
        return await response.json();
    } catch (error) {
        console.error("Error fetching repositories:", error);
        return [];
    }
}

// Fetch user's contribution stats from public events
export async function fetchGitHubContributions(): Promise<number> {
    try {
        // Fetch user's public events to estimate contributions
        const response = await fetch(
            `${GITHUB_API_BASE}/users/${GITHUB_USERNAME}/events/public?per_page=1`
        );
        
        if (!response.ok) {
            console.warn("Could not fetch contribution events, using estimate");
            return 0; // Will be calculated from repos in getGitHubStats
        }

        // Count contributions based on events (fallback method)
        // Since we can't get exact count without GraphQL + token, we'll estimate
        const repos = await fetchGitHubRepositories();
        let estimatedContributions = 0;
        
        // Estimate: ~50 commits per repo on average
        estimatedContributions = repos.length * 50;
        
        // Add bonus for recent activity
        const recentRepos = repos.filter((repo: any) => {
            const lastUpdate = new Date(repo.updated_at);
            const daysAgo = Math.floor((Date.now() - lastUpdate.getTime()) / (1000 * 60 * 60 * 24));
            return daysAgo < 30;
        });
        
        estimatedContributions += recentRepos.length * 20;
        
        return estimatedContributions;
    } catch (error) {
        console.warn("Error fetching contributions, using estimate:", error);
        return 0; // Will be calculated from repos
    }
}

// Calculate repository stats
export async function getGitHubStats() {
    try {
        const user = await fetchGitHubUser();
        const repos = await fetchGitHubRepositories();
        const contributions = await fetchGitHubContributions();

        // Use data if available, otherwise return empty state
        if (!user) {
            console.error("Failed to fetch GitHub user data");
            return null;
        }

        if (!repos || repos.length === 0) {
            console.error("No repositories found");
            return null;
        }

        const totalStars = repos.reduce((acc, repo) => acc + repo.stargazers_count, 0);
        const totalForks = repos.reduce((acc, repo) => acc + repo.forks_count, 0);

        return {
            username: GITHUB_USERNAME,
            name: user.name || "Hitesh Prajapati",
            bio: user.bio || "",
            location: user.location || "",
            avatar_url: user.avatar_url,
            public_repos: user.public_repos,
            followers: user.followers,
            following: user.following,
            totalContributions: contributions || user.public_repos * 50, // Fallback estimate
            totalStars,
            totalForks,
            repositories: repos.sort((a, b) => b.stargazers_count - a.stargazers_count).slice(0, 10),
            activityData: repos.slice(0, 52).map((repo) => {
                // Map repository updates to activity indicator (simplified)
                const lastUpdate = new Date(repo.updated_at);
                const daysAgo = Math.floor((Date.now() - lastUpdate.getTime()) / (1000 * 60 * 60 * 24));
                return daysAgo < 30 ? 1 : daysAgo < 60 ? 0.5 : 0;
            }),
        };
    } catch (error) {
        console.error("Error getting GitHub stats:", error);
        return null;
    }
}
