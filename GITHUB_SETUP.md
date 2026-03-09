# GitHub API Integration Setup Guide

## Overview
Your portfolio now fetches **real data** from your GitHub profile using the GitHub API instead of dummy/static data.

## What Changed

### ✅ Removed Dummy Data
- Random `activityChart` with `Math.random()` calls
- Hard-coded contribution counts
- Static repository data

### ✅ Added Real Data Fetching
- **Repositories**: Fetches all public repos with real star counts, forks, language, and last update time
- **Contributions**: Uses GitHub GraphQL API for accurate yearly contribution count
- **User Stats**: Public repo count, followers, following
- **Activity Data**: Based on repository update frequency (last 52 weeks)
- **Top Repositories**: Shows top 3 repos by stars

## Setup Instructions

### Step 1: Generate GitHub Token (Optional but Recommended)

1. Go to: https://github.com/settings/tokens
2. Click "Generate new token" → "Generate new token (classic)"
3. **Token settings:**
   - Name: `Portfolio API Token`
   - Scopes: None needed (public data access only)
   - Expiration: 30 days or longer
4. Copy the token

### Step 2: Configure Environment Variables

1. Copy `.env.local.example` to `.env.local`:
   ```bash
   cp .env.local.example .env.local
   ```

2. Edit `.env.local` and add your token:
   ```env
   NEXT_PUBLIC_GITHUB_TOKEN=ghp_xxxxxxxxxxxxxxxxxxxxxxxxxxxx
   ```

**Note**: Without a token, you get 60 requests/hour per IP. With a token, you get 5,000 requests/hour.

### Step 3: Verify Your GitHub Username

In `src/utils/githubApi.ts`, verify the username is correct:
```typescript
const GITHUB_USERNAME = "hprajapati1606-ux"; // Your GitHub username
```

### Step 4: Test the Integration

1. Start your dev server:
   ```bash
   npm run dev
   ```

2. Navigate to Dashboard and check if real GitHub data loads
3. Check browser console for any errors
4. The GitHubStats component will show: Loading → Real Data or Error

## API Endpoints Used

| Endpoint | Purpose | Rate Limit |
|----------|---------|-----------|
| `GET /users/{username}` | User profile info | 60/hour (no token), 5000/hour (with token) |
| `GET /users/{username}/repos` | List repositories | Same as above |
| `POST /graphql` | Contribution stats | Same as above |

## Files Created/Modified

### New Files:
- **`src/utils/githubApi.ts`** - GitHub API utility functions
- **`src/components/GitHubStats.tsx`** - Real-time GitHub stats component
- **`.env.local.example`** - Environment variables template

### Modified Files:
- **`src/components/Dashboard.tsx`** - Replaced dummy GitHub section with GitHubStats component

## Troubleshooting

### GitHub data not loading?
- Check browser console for errors
- Verify GitHub username in `githu bApi.ts`
- Ensure `.env.local` exists with token (optional but helps)
- Check GitHub API status: https://www.githubstatus.com

### Rate limit exceeded?
- Add a GitHub token to your `.env.local` file
- With token: 5000 requests/hour
- Without token: 60 requests/hour per IP

### GraphQL query failing?
- If contributions don't show, it's likely due to missing/invalid token
- The API falls back to a simple estimate if GraphQL fails
- Check that `NEXT_PUBLIC_GITHUB_TOKEN` is valid

## Caching & Performance

To avoid excessive API calls in production, consider adding caching:

```typescript
// Example: Add to-getGitHubStats() in githuApi.ts
const cache = new Map();
const CACHE_TTL = 60 * 60 * 1000; // 1 hour

export async function getGitHubStatsWithCache() {
    const now = Date.now();
    const cached = cache.get('github-stats');
    
    if (cached && now - cached.timestamp < CACHE_TTL) {
        return cached.data;
    }
    
    const data = await getGitHubStats();
    cache.set('github-stats', { data, timestamp: now });
    return data;
}
```

## Security Notes

- Never commit `.env.local` to Git
- The `NEXT_PUBLIC_` prefix makes the token visible in browser (acceptable for public GitHub data)
- For sensitive operations, use a backend token with `process.env.GITHUB_TOKEN`

## Next Steps

Your portfolio will now automatically update whenever:
- You create new repositories
- Repositories gain stars
- You make contributions

No manual updates needed! 🎉
