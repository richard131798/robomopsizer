# RoboMopSizer

Size a 2026 robot vacuum and mop to your exact sq ft, carpet ratio, threshold height (mm), and under-sofa clearance in 3 quick steps.

**Live Web App:** [https://robomopsizer.com/](https://robomopsizer.com/)

## Key Highlights
- **Free & Browser-First**: Runs directly in the browser with zero signup required.
- **Fast Edge Delivery**: Built with Astro static generation and Cloudflare Workers.
- **Read-Only MCP Server**: Exposes a public Streamable HTTP Model Context Protocol endpoint at `https://robomopsizer.com/mcp` (server card: `https://robomopsizer.com/mcp/server-card`).

## Local Development
```bash
npm install
npm run dev
npm run build
```

## Configuration
Copy `wrangler.toml` / `wrangler.jsonc` placeholders (`YOUR_CLOUDFLARE_ACCOUNT_ID`, `YOUR_D1_DATABASE_ID`) to your own Cloudflare account before deploying.

---
Website: https://robomopsizer.com/
