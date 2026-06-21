import React from 'react';
import { Search, Compass, BookOpen, Users, Share2, Star, Clock, ArrowRight } from 'lucide-react';

export default function EmptyState({ onSelectExample }) {
  const examples = [
    {
      query: "How many AirPods were sold this year?",
      icon: "🎧",
      desc: "Market volume estimation & wearables revenue details"
    },
    {
      query: "Latest Tesla robotaxi updates",
      icon: "🚕",
      desc: "Autonomous Cybercab launch timeline & specifications"
    },
    {
      query: "Which AI startup raised the most funding in 2026?",
      icon: "💰",
      desc: "Venture capital trends & massive seed round metrics"
    },
    {
      query: "Compare EV adoption in India vs USA",
      icon: "⚡",
      desc: "Regional comparisons, sales curves, and subsidies"
    }
  ];

  const recentSearches = [
    { query: "Market share of OpenAI vs Anthropic", date: "2 hours ago", score: 88, mode: "Competitive" },
    { query: "Revenue of Tesla in the last 5 years", date: "Yesterday", score: 95, mode: "Market Research" },
    { query: "Humanoid robotics leading companies", date: "3 days ago", score: 82, mode: "Deep Research" }
  ];

  return (
    <div className="space-y-10 max-w-5xl mx-auto px-4 py-8">
      {/* Intro banner */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-accentCyan/20 bg-accentCyan/5 text-xs text-accentCyan font-mono tracking-wider uppercase animate-pulse-slow">
          <Star size={12} className="fill-accentCyan" /> Powered by Context.dev Web Intelligence
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">
          Welcome to <span className="text-neon-gradient">DeepScope AI</span>
        </h1>
        <p className="text-slate-400 text-base md:text-lg max-w-2xl mx-auto">
          Conduct deep web scrapes, cross-validate statistics, and generate structural intelligence reports on any research domain in seconds.
        </p>
      </div>

      {/* Grid: Examples & Logs */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        {/* Quick Start Examples */}
        <div className="md:col-span-7 space-y-4">
          <h2 className="text-sm font-semibold text-slate-300 font-mono uppercase tracking-wider flex items-center gap-2">
            <Compass size={16} className="text-accentCyan" /> Research Templates
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {examples.map((ex, idx) => (
              <button
                key={idx}
                onClick={() => onSelectExample(ex.query)}
                className="glass-card p-5 text-left rounded-xl transition-all duration-300 hover:scale-[1.02] hover:border-accentCyan/30 group"
              >
                <div className="text-3xl mb-2 group-hover:animate-bounce">{ex.icon}</div>
                <div className="font-semibold text-slate-200 text-sm group-hover:text-accentCyan transition-colors">
                  {ex.query}
                </div>
                <div className="text-xs text-slate-400 mt-1 line-clamp-2">{ex.desc}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Recent Searches Log */}
        <div className="md:col-span-5 space-y-4">
          <h2 className="text-sm font-semibold text-slate-300 font-mono uppercase tracking-wider flex items-center gap-2">
            <Clock size={16} className="text-accentViolet" /> Recent Studio Reports
          </h2>
          <div className="space-y-3">
            {recentSearches.map((search, idx) => (
              <div
                key={idx}
                onClick={() => onSelectExample(search.query)}
                className="glass-card p-4 rounded-xl flex items-center justify-between cursor-pointer hover:border-accentViolet/30 group"
              >
                <div className="space-y-1">
                  <div className="text-xs text-accentViolet font-mono font-medium">{search.mode}</div>
                  <div className="text-sm font-medium text-slate-200 group-hover:text-accentViolet transition-colors truncate max-w-[220px]">
                    {search.query}
                  </div>
                  <div className="text-xs text-slate-500">{search.date}</div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-slate-400 font-mono">Confidence</div>
                  <div className="text-sm font-bold text-accentCyan font-mono">{search.score}%</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Features Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4">
        <div className="glass-panel p-5 rounded-2xl border border-white/5 space-y-2">
          <div className="w-10 h-10 rounded-xl bg-accentCyan/10 flex items-center justify-center text-accentCyan">
            <BookOpen size={20} />
          </div>
          <h3 className="font-semibold text-slate-200 text-sm">Deep Intelligence Scraping</h3>
          <p className="text-xs text-slate-400">
            Automated JS rendering, proxy rotation, and boilerplate cleaning converts complex web pages into readable Markdown.
          </p>
        </div>

        <div className="glass-panel p-5 rounded-2xl border border-white/5 space-y-2">
          <div className="w-10 h-10 rounded-xl bg-accentViolet/10 flex items-center justify-center text-accentViolet">
            <Users size={20} />
          </div>
          <h3 className="font-semibold text-slate-200 text-sm">Workspace Collaboration</h3>
          <p className="text-xs text-slate-400">
            Publish research answers to your team, assign review check-offs, and compare estimates across workspaces.
          </p>
        </div>

        <div className="glass-panel p-5 rounded-2xl border border-white/5 space-y-2">
          <div className="w-10 h-10 rounded-xl bg-accentBlue/10 flex items-center justify-center text-accentBlue">
            <Share2 size={20} />
          </div>
          <h3 className="font-semibold text-slate-200 text-sm">Shareable Exports</h3>
          <p className="text-xs text-slate-400">
            Export structured reports to markdown, copy complete citation links, or generate downloadable PDF assets.
          </p>
        </div>
      </div>
    </div>
  );
}
