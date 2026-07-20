# 🏋️ FitForge AI — Rebrandable Fitness Planner

A single-file HTML fitness planner with AI coaching, powered by **Cloudflare Workers AI** (completely free).

## What Buyers Get

- **Single HTML file** — opens in any browser, works offline
- **AI Fitness Coach** — powered by Llama 3.1 (free via Cloudflare)
- **Workout tracking** — log exercises, sets, reps, weight
- **Meal logging** — macros, calories, daily totals
- **Progress charts** — weight, sleep, goals (Chart.js)
- **Rebrandable** — edit 6 lines of CONFIG, sell as your own

## Quick Start for Buyers

### 1. Use Offline (No AI)
Just open `FitForge-Rebrandable.html` in any browser. All data saves to localStorage.

### 2. Add AI (Free Cloudflare)
1. Fork this repo on GitHub
2. Sign up at [workers.cloudflare.com](https://workers.cloudflare.com) (free)
3. Get your **Account ID** from the Cloudflare dashboard right sidebar
4. Create an **API Token** at `My Profile > API Tokens` with `Cloudflare Workers:Edit` permission
5. In your GitHub repo, go to `Settings > Secrets and variables > Actions`
6. Add two secrets:
   - `CLOUDFLARE_API_TOKEN` — your token
   - `CLOUDFLARE_ACCOUNT_ID` — your account ID
7. Push any change to `main` branch — GitHub Actions deploys automatically
8. Copy your Worker URL (e.g., `https://fitforge-ai.your-subdomain.workers.dev`)
9. Paste it into the HTML file's Settings page → "Cloudflare Worker URL"
10. Done — AI coach is live, completely free forever

## Rebrand & Resell

Open the HTML file in any text editor. Edit the `CONFIG` block at the top:

```javascript
const CONFIG = {
  name: "YourBrand",           // Your brand name
  tagline: "Your Tagline",      // Your tagline
  logo: "💪",                   // Emoji or text logo
  color: "#ff6b35",            // Your brand color
  dark: "#0a0a0a",             // Your dark background
  worker: "",                  // Worker URL (buyer fills this)
  price: "$9.99",              // Your selling price
  author: "Your Name",         // Your copyright
  year: "2026",
  aiPersona: "You are a fitness coach..." // AI personality
};
```

Save. That's it. The entire app rebrands automatically.

## Pricing Suggestion

- **$9-19** — Single HTML file (one-time)
- **$29-49** — HTML file + Cloudflare setup service (you deploy for them)
- **$5-10/mo** — Hosted version with cloud sync (you run the Worker)

## Tech Stack

- **Frontend**: Vanilla HTML/CSS/JS (single file, no build step)
- **Charts**: Chart.js (CDN loaded)
- **AI**: Cloudflare Workers AI (Llama 3.1, free tier)
- **Backend**: Cloudflare Worker (free tier, 100K req/day)
- **Database**: localStorage (offline) or D1 (optional cloud sync)
- **Deploy**: GitHub Actions → Cloudflare Workers

## License

MIT — buyers can rebrand and resell.
