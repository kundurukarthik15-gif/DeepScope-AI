import React from 'react';
import { Loader2, CheckCircle2, Circle, AlertCircle, FileText, Globe, Key, ShieldCheck, Image, Compass } from 'lucide-react';

export default function ResearchProgress({ stages, error }) {
  const pipeline = [
    { id: 'strategy', label: 'Understanding query', desc: 'Analyzing search intent & creating validation plan', icon: Compass },
    { id: 'sources', label: 'Finding relevant sources', desc: 'Querying Context.dev search indexes for authority domains', icon: Globe },
    { id: 'scrape', label: 'Scraping clean content', desc: 'Extracting boilerplate-free Markdown from web pages', icon: FileText },
    { id: 'extract', label: 'Extracting numbers', desc: 'Isolating dates, facts, statistics, and trends from text', icon: Key },
    { id: 'validate', label: 'Verifying across sources', desc: 'Detecting conflicts, validating dates, and scoring credibility', icon: ShieldCheck },
    { id: 'images', label: 'Collecting images', desc: 'Retrieving brand assets, logos, and related visuals', icon: Image },
    { id: 'generate', label: 'Generating report', desc: 'Synthesizing report sections and generating insights', icon: FileText }
  ];

  return (
    <div className="w-full max-w-xl mx-auto glass-panel p-6 rounded-2xl border border-white/10 shadow-glass-glow space-y-6">
      <div className="flex items-center justify-between border-b border-white/5 pb-4">
        <div>
          <h3 className="font-bold text-slate-100 text-lg">Research Pipeline Active</h3>
          <p className="text-xs text-slate-400 font-mono">Running automated Context.dev crawler</p>
        </div>
        <div className="relative flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accentCyan opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-accentCyan"></span>
        </div>
      </div>

      {error ? (
        <div className="p-4 rounded-xl border border-red-500/20 bg-red-500/5 text-red-400 flex items-start gap-3 text-sm">
          <AlertCircle size={18} className="flex-shrink-0 mt-0.5" />
          <div className="space-y-1">
            <span className="font-bold">Pipeline Error</span>
            <p className="text-xs text-red-500/80 font-mono">{error}</p>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {pipeline.map((step, idx) => {
            const state = stages[step.id] || { status: 'pending' };
            const Icon = step.icon;
            
            let statusIcon = <Circle size={16} className="text-slate-600" />;
            let textColor = 'text-slate-500';
            let bgGlow = '';

            if (state.status === 'processing') {
              statusIcon = <Loader2 size={16} className="text-accentCyan animate-spin" />;
              textColor = 'text-accentCyan';
              bgGlow = 'bg-accentCyan/5 border-accentCyan/20';
            } else if (state.status === 'completed') {
              statusIcon = <CheckCircle2 size={16} className="text-emerald-400 fill-emerald-500/10" />;
              textColor = 'text-slate-200';
            }

            return (
              <div
                key={step.id}
                className={`flex items-start gap-4 p-3 rounded-xl border border-transparent transition-all duration-300 ${bgGlow}`}
              >
                <div className="mt-1 flex-shrink-0">{statusIcon}</div>
                <div className="space-y-1 flex-1">
                  <div className={`text-sm font-bold flex items-center gap-2 ${textColor}`}>
                    <Icon size={14} />
                    {step.label}
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">{step.desc}</p>
                  
                  {/* Active logs inside the current step */}
                  {state.status === 'processing' && state.message && (
                    <div className="text-[10px] text-accentCyan/80 font-mono bg-accentCyan/10 px-2.5 py-1 rounded border border-accentCyan/25 mt-2 animate-pulse">
                      {state.message}
                    </div>
                  )}
                  {state.status === 'completed' && step.id === 'sources' && state.count !== undefined && (
                    <div className="text-[10px] text-emerald-400/80 font-mono bg-emerald-500/5 px-2.5 py-1 rounded border border-emerald-500/10 mt-2">
                      Indexed {state.count} authority sources for research.
                    </div>
                  )}
                  {state.status === 'completed' && step.id === 'scrape' && state.urls && (
                    <div className="text-[10px] text-emerald-400/80 font-mono bg-emerald-500/5 px-2.5 py-1 rounded border border-emerald-500/10 mt-2 truncate">
                      Successfully scraped markdown contexts.
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
