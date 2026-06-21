import React from 'react';
import { ExternalLink, ShieldCheck, Link2 } from 'lucide-react';

export default function SourcePanel({ sources }) {
  if (!sources || sources.length === 0) return null;

  return (
    <div className="space-y-6">
      <h3 className="text-xs uppercase font-mono tracking-widest text-slate-500 font-semibold flex items-center gap-2">
        <Link2 size={14} className="text-accentViolet" /> Crawled Intelligence & Sources
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {sources.map((source, index) => {
          const credibilityPct = Math.round(source.credibility * 100);
          
          // Determine credibility tier colors
          let credColor = 'bg-emerald-400';
          let credText = 'text-emerald-400';
          if (source.credibility < 0.70) {
            credColor = 'bg-red-400';
            credText = 'text-red-400';
          } else if (source.credibility < 0.85) {
            credColor = 'bg-amber-400';
            credText = 'text-amber-400';
          }

          // Domain parsing for clearbit logo
          let domain = 'web';
          try {
            domain = new URL(source.url).hostname;
          } catch (e) {}

          return (
            <div
              key={index}
              className="glass-card p-5 rounded-2xl border border-white/5 space-y-4 hover:border-accentViolet/20 flex flex-col justify-between"
            >
              <div className="space-y-3">
                {/* Publisher Logo & Link */}
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2">
                    <img
                      src={`https://logo.clearbit.com/${domain}`}
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = `https://www.google.com/s2/favicons?sz=64&domain=${domain}`;
                      }}
                      alt={source.publisher}
                      className="w-6 h-6 rounded-md bg-white/5 p-0.5 object-contain"
                    />
                    <div className="text-xs font-bold text-slate-300 font-mono">
                      {source.publisher || domain}
                    </div>
                  </div>

                  <a
                    href={source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1.5 rounded-lg bg-white/5 border border-white/5 hover:border-white/20 text-slate-400 hover:text-white transition-all flex items-center justify-center"
                  >
                    <ExternalLink size={12} />
                  </a>
                </div>

                {/* Title & snippet */}
                <div className="space-y-1">
                  <h4 className="font-bold text-sm text-slate-100 line-clamp-1">
                    {source.title}
                  </h4>
                  <p className="text-xs text-slate-400 leading-relaxed line-clamp-3 italic">
                    "{source.snippet || 'No snippet details extracted. Scraped markdown contains complete raw text data.'}"
                  </p>
                </div>
              </div>

              {/* Credibility & Date */}
              <div className="border-t border-white/5 pt-3 flex items-center justify-between gap-4">
                <div className="flex-1 space-y-1">
                  <div className="flex justify-between items-center text-[10px] font-mono text-slate-500">
                    <span className="flex items-center gap-1"><ShieldCheck size={10} /> Domain Credibility</span>
                    <span className={`font-bold ${credText}`}>{credibilityPct}%</span>
                  </div>
                  {/* Progress bar */}
                  <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${credColor}`}
                      style={{ width: `${credibilityPct}%` }}
                    ></div>
                  </div>
                </div>
                {source.date && (
                  <div className="text-[10px] font-mono text-slate-500 whitespace-nowrap pt-2.5">
                    {source.date}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
