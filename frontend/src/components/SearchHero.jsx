import React, { useState, useEffect } from 'react';
import { Search, Zap, Eye, GraduationCap, BarChart3, TrendingUp, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function SearchHero({ onSearch, isSearching, prefilledQuery }) {
  const [query, setQuery] = useState('');
  const [mode, setMode] = useState('quick');
  const [placeholderIndex, setPlaceholderIndex] = useState(0);

  const placeholders = [
    "How many AirPods got sold this year?",
    "Latest Tesla robotaxi updates",
    "Which company is leading humanoid robots?",
    "Top smartphone sales in India 2026",
    "Top 5 AI coding tools in 2026"
  ];

  const modes = [
    { id: 'quick', label: 'Quick Research', desc: 'Fast web synthesis', icon: Zap, color: 'text-amber-400 border-amber-500/20 bg-amber-500/5' },
    { id: 'deep', label: 'Deep Research', desc: 'Exhaustive scrape & verify', icon: Eye, color: 'text-accentCyan border-accentCyan/20 bg-accentCyan/5' },
    { id: 'academic', label: 'Academic', desc: 'Papers & journals', icon: GraduationCap, color: 'text-emerald-400 border-emerald-500/20 bg-emerald-500/5' },
    { id: 'market', label: 'Market Research', desc: 'Industry & financial stats', icon: BarChart3, color: 'text-accentBlue border-accentBlue/20 bg-accentBlue/5' },
    { id: 'competitive', label: 'Competitive Intel', desc: 'Feature & pricing grids', icon: TrendingUp, color: 'text-accentViolet border-accentViolet/20 bg-accentViolet/5' }
  ];

  useEffect(() => {
    if (prefilledQuery) {
      setQuery(prefilledQuery);
    }
  }, [prefilledQuery]);

  useEffect(() => {
    if (query) return;
    const interval = setInterval(() => {
      setPlaceholderIndex((prev) => (prev + 1) % placeholders.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [query]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim() && !isSearching) {
      onSearch(query.trim(), mode);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6 px-4">
      {/* Search form */}
      <form onSubmit={handleSubmit} className="relative group">
        {/* Animated Background Neon Glow */}
        <div className="absolute -inset-1 bg-gradient-to-r from-accentViolet via-accentCyan to-accentBlue rounded-2xl blur-lg opacity-40 group-hover:opacity-75 transition duration-1000 group-hover:duration-200 animate-gradient-x"></div>
        
        {/* Main Box */}
        <div className="relative flex items-center glass-panel rounded-2xl p-2 md:p-3 border border-white/10 shadow-glass">
          <div className="pl-3 md:pl-4 text-slate-400">
            <Search size={22} className="animate-pulse-slow" />
          </div>
          
          <div className="flex-1 relative mx-3">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              disabled={isSearching}
              className="w-full bg-transparent border-none outline-none text-slate-100 placeholder-slate-500 font-medium text-base md:text-lg pr-4"
              placeholder=""
            />
            {/* Animated placeholder helper */}
            <AnimatePresence mode="wait">
              {!query && (
                <motion.span
                  key={placeholderIndex}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="absolute left-0 top-0 text-slate-500 pointer-events-none font-medium text-base md:text-lg truncate max-w-full"
                >
                  {placeholders[placeholderIndex]}
                </motion.span>
              )}
            </AnimatePresence>
          </div>

          <button
            type="submit"
            disabled={!query.trim() || isSearching}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-accentViolet to-accentCyan text-white font-bold text-sm tracking-wide shadow-lg hover:shadow-cyan-500/20 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none transition-all"
          >
            <Sparkles size={16} />
            <span className="hidden sm:inline">Start Research</span>
          </button>
        </div>
      </form>

      {/* Modes list */}
      <div className="flex flex-wrap justify-center gap-3">
        {modes.map((m) => {
          const Icon = m.icon;
          const isSelected = mode === m.id;
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => setMode(m.id)}
              disabled={isSearching}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-semibold tracking-wide transition-all ${
                isSelected 
                  ? 'border-white/20 bg-white/10 text-white shadow-md' 
                  : 'border-white/5 bg-white/[0.02] text-slate-400 hover:text-slate-200 hover:bg-white/[0.04]'
              }`}
            >
              <Icon size={14} className={isSelected ? 'text-accentCyan' : 'text-slate-500'} />
              <div className="text-left">
                <span className="block font-semibold">{m.label}</span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
