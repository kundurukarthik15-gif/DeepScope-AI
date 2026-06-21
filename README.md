# 🔭 DeepScope AI — Context Research Studio

DeepScope AI is a premium, Perplexity-style autonomous web intelligence dashboard built using the **Context.dev APIs** as its main data extraction layer and styled with a glassmorphic neon-dark theme. It allows users to execute complex queries, crawls the web using Context.dev search endpoints, pulls boilerplate-free Markdown texts, parses statistics and timeline events, and synthesizes complete research reports.

---

## 🚀 Key Features

1. **Autonomous Research Strategy**: Translates any natural language query into entities, keywords, search targets, and verification criteria.
2. **Context.dev Web Scrapes**: Utilizes Context.dev search and clean markdown scraping APIs to access search indexes, bypass headless browser configs, anti-bots, or heavy JavaScript.
3. **Cross-Validation Engine**: Validates data parameters, detects contradictions, calculates a confidence score, and grades domain source reliability.
4. **Interactive Dashboard Visuals**:
   - Dynamic executive summaries.
   - SVG-based confidence dials.
   - Chronological Area Charts (using Recharts).
   - Brand assets and logo retrievals.
   - Vertical timeline milestone steps.
   - Suggested follow-up buttons.
5. **Team Collaboration & History Logs**: Includes search query caching, team workspace logs, list parameters, and report bookmarks saved locally in persistent state.
6. **Export Tools**: Allows clipboard coping or downloading report contents as clean Github-Flavored Markdown (`.md`) files.

---

## 📂 Project Structure

```
├── backend/
│   ├── routes/
│   │   └── research.js         # API endpoints (POST /api/research & SSE stream /api/research/stream)
│   ├── services/
│   │   ├── contextClient.js    # Context.dev API REST client wrapper & mock fallbacks
│   │   └── researchAgent.js    # Strategy planner, scraper loop, and LLM synthesizers
│   ├── utils/
│   │   ├── extractStats.js     # Text pattern extractors (numerical facts, dates, milestones)
│   │   └── sourceRanker.js     # Publisher authority credibility scoring
│   ├── .env                    # Keys config file (Context.dev & optional LLM keys)
│   ├── package.json            # Backend Node packages
│   └── server.js               # Express app entrypoint
│
└── frontend/
    ├── src/
    │   ├── components/         # Premium dashboard cards & views
    │   │   ├── AnswerCard.jsx        # Findings summaries & copy/download utilities
    │   │   ├── EmptyState.jsx        # Start guides & team workspaces
    │   │   ├── FollowupQuestions.jsx # Suggested followups links
    │   │   ├── ImageGallery.jsx      # Extracted screenshot lightboxes
    │   │   ├── ResearchProgress.jsx  # Live pipeline stages tracker
    │   │   ├── SearchHero.jsx        # Glowing neon search inputs
    │   │   ├── SourcePanel.jsx       # Publisher cards & credibility bars
    │   │   ├── StatsGrid.jsx         # Statistics grids & Recharts curves
    │   │   └── Timeline.jsx          # Milestones vertical steppers
    │   ├── App.jsx             # Shell container, SSE state, history lists
    │   ├── index.css           # Radial gradients & tailwind styles
    │   └── main.jsx            # React root mount
    ├── index.html              # Outfit/Inter typography imports
    ├── tailwind.config.js      # Color systems, animation grids
    ├── vite.config.js          # API proxy forwarding rules
    └── package.json            # Frontend Vite/React packages
```

---

## 🛠️ Installation & Setup

We have provided a pre-configured Context.dev API key (`ctxt_secret_c1eb211012404baabc9e6967d54bfe53`) inside the backend `.env` file so the app works out of the box.

### Option A: Automatic Launch (Windows Double-Click)
We have added a `run.bat` script in the root directory. Double-click it to automatically install dependencies and start both frontend and backend servers.

### Option B: Manual Terminal Execution

#### 1. Setup Backend
Open a terminal in the `backend/` folder:
```bash
cd backend
npm install
npm start
```
*The backend server starts on `http://localhost:5000`.*

#### 2. Setup Frontend
Open a new terminal in the `frontend/` folder:
```bash
cd frontend
npm install
npm run dev
```
*The frontend Vite dev server starts on `http://localhost:3000`.*

---

## 🧠 LLM / AI Customization (Optional)
To run live, dynamically synthesized RAG summarizations for any arbitrary query instead of local fallback regex parsing, add your OpenAI or Google Gemini API key to `backend/.env`:

```env
OPENAI_API_KEY=your_openai_key_here
# or
GEMINI_API_KEY=your_gemini_key_here
```
*If no LLM key is configured, the server uses standard pattern-matching text extractions on live Context.dev web scraper outputs, and uses high-fidelity pre-curated data for common queries (AirPods sold, Tesla robotaxis, AI funding rounds) to demonstrate full feature capabilities.*
