import React from 'react';
import { CalendarDays, GitCommit } from 'lucide-react';

export default function Timeline({ timeline }) {
  if (!timeline || timeline.length === 0) return null;

  return (
    <div className="space-y-6">
      <h3 className="text-xs uppercase font-mono tracking-widest text-slate-500 font-semibold flex items-center gap-2">
        <CalendarDays size={14} className="text-accentViolet" /> Chronological Timeline & Milestones
      </h3>

      <div className="relative pl-6 border-l border-white/10 space-y-6 ml-3">
        {timeline.map((event, index) => (
          <div key={index} className="relative group">
            {/* Timeline node icon */}
            <div className="absolute -left-[31px] top-1 w-4 h-4 rounded-full bg-darkBg-900 border border-white/20 flex items-center justify-center group-hover:border-accentCyan/50 transition-colors">
              <div className="w-1.5 h-1.5 rounded-full bg-accentCyan group-hover:scale-125 transition-transform"></div>
            </div>

            {/* Content card */}
            <div className="glass-card p-4 rounded-2xl border border-white/5 space-y-2 group-hover:border-accentCyan/15 transition-all">
              <div className="flex items-center gap-2">
                <span className="text-xs font-extrabold font-mono text-accentCyan bg-accentCyan/10 px-2 py-0.5 rounded border border-accentCyan/20">
                  {event.date}
                </span>
              </div>
              <p className="text-xs md:text-sm text-slate-300 font-medium leading-relaxed">
                {event.event}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
