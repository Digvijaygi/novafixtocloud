# Deploying Nova Chat

## ✅ Option 1 — Vercel (Recommended for beginners)

### Step 1 — Push to GitHub
```bash
git init
git add .
git commit -m "initial commit"
git remote add origin https://github.com/YOUR_USERNAME/nova-chat.git
git push -u origin main
```

### Step 2 — Import on Vercel
1. Go to https://vercel.com/new
2. Click **Import Git Repository** → select your repo
3. Framework Preset: **Other** (leave it, vercel.json handles everything)
4. Click **Environment Variables** and add your keys (see below)
5. Click **Deploy**

### Step 3 — Add Environment Variables on Vercel
In Vercel dashboard → Project → Settings → Environment Variables, add:

| Key | Value | Notes |
|-----|-------|-------|
| `GROQ_API_KEY` | your key | Free at console.groq.com |
| `GOOGLE_API_KEY` | your key | Free at aistudio.google.com |
| `OPENROUTER_API_KEY` | your key | Free credits at openrouter.ai |
| `LOVABLE_API_KEY` | your key | Only if using Lovable gateway |

You only need the keys for providers whose models you want to use.

---

## ✅ Option 2 — Cloudflare Workers

### Prerequisites
```bash
bun install
bunx wrangler login   # opens browser to authenticate
```

### Add Secrets
```bash
# Add at least one AI provider key:
bunx wrangler secret put GROQ_API_KEY
bunx wrangler secret put GOOGLE_API_KEY
bunx wrangler secret put OPENROUTER_API_KEY

# Optional (add only if you use them):
bunx wrangler secret put MISTRAL_API_KEY
bunx wrangler secret put XAI_API_KEY
bunx wrangler secret put DEEPSEEK_API_KEY
bunx wrangler secret put PERPLEXITY_API_KEY
bunx wrangler secret put TOGETHER_API_KEY
bunx wrangler secret put FIREWORKS_API_KEY
bunx wrangler secret put CEREBRAS_API_KEY
bunx wrangler secret put SAMBANOVA_API_KEY
bunx wrangler secret put OPENAI_API_KEY
bunx wrangler secret put NVIDIA_API_KEY
bunx wrangler secret put COHERE_API_KEY
bunx wrangler secret put LOVABLE_API_KEY

# Optional search keys (auto-used in Search mode if present):
bunx wrangler secret put TAVILY_API_KEY
bunx wrangler secret put BRAVE_SEARCH_API_KEY
```

### Build + Deploy
```bash
bun run build:cloudflare
bunx wrangler deploy
```

Cloudflare gives you a `*.workers.dev` URL. Add your own domain in CF dashboard.

---

## 🔑 Getting API Keys (Free tiers available)

| Provider     | URL                                          | Free?            |
|--------------|----------------------------------------------|------------------|
| Groq         | https://console.groq.com/keys               | ✅ Generous       |
| Google       | https://aistudio.google.com/apikey           | ✅ Yes            |
| OpenRouter   | https://openrouter.ai/keys                   | ✅ + free credits |
| Mistral      | https://console.mistral.ai/api-keys/         | ✅ Yes            |
| xAI Grok     | https://console.x.ai/                        | ✅ Trial          |
| Together     | https://api.together.xyz/settings/api-keys   | ✅ Yes            |
| Fireworks    | https://fireworks.ai/account/api-keys        | ✅ Yes            |
| Cerebras     | https://cloud.cerebras.ai/                   | ✅ Free           |
| SambaNova    | https://cloud.sambanova.ai/                  | ✅ Yes            |
| Cohere       | https://dashboard.cohere.com/api-keys        | ✅ Trial          |
| NVIDIA NIM   | https://build.nvidia.com/                    | ✅ Free credits   |
| DeepSeek     | https://platform.deepseek.com/api_keys       | Paid              |
| Perplexity   | https://www.perplexity.ai/settings/api       | Paid              |
| OpenAI       | https://platform.openai.com/api-keys         | Paid              |
| Tavily search| https://app.tavily.com/                      | ✅ 1k/month       |
| Brave search | https://api.search.brave.com/                | ✅ 2k/month       |

---

## ⚠️ Common Issues & Fixes

### "API key missing" error
→ You need to set at least one AI provider key. Start with `GROQ_API_KEY` (free).

### "Build failed" on Vercel
→ Make sure you're using Node.js 20+ and bun is the package manager.
→ In Vercel settings, set Install Command to `bun install`.

### Streaming not working on Vercel
→ Make sure your Vercel plan supports streaming (Hobby plan works).
→ Check that `vercel.json` is present in root directory.

### Cloudflare "compatibility_date must not be in the future"
→ The `wrangler.jsonc` has been fixed to use `2024-12-01`.

### White screen / 404 on page refresh (Vercel)
→ This is handled by vercel.json rewrites. Make sure vercel.json is committed.
